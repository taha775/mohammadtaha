import { writeFile } from "node:fs/promises";

const debuggingUrl = "http://127.0.0.1:9222";

class Devtools {
  constructor(socket) {
    this.socket = socket;
    this.nextId = 1;
    this.pending = new Map();
    this.exceptions = [];
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const pending = this.pending.get(message.id);
        if (!pending) return;
        this.pending.delete(message.id);
        if (message.error) pending.reject(new Error(message.error.message));
        else pending.resolve(message.result);
      }
      if (message.method === "Runtime.exceptionThrown") this.exceptions.push(message.params.exceptionDetails.text);
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.socket.close();
  }
}

async function connect(url) {
  const response = await fetch(`${debuggingUrl}/json/new?${encodeURIComponent(url)}`, { method: "PUT" });
  if (!response.ok) throw new Error(`Could not create browser target: ${response.status}`);
  const target = await response.json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  return { target, devtools: new Devtools(socket) };
}

export async function checkPage(url, { width = 390, height = 844, output, fullPage = false } = {}) {
  const { target, devtools } = await connect(url);
  try {
    await devtools.send("Page.enable");
    await devtools.send("Runtime.enable");
    await devtools.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 768 });
    const loaded = new Promise((resolve) => {
      const timeout = setTimeout(resolve, 30000);
      const listener = (event) => {
        const message = JSON.parse(event.data);
        if (message.method === "Page.loadEventFired") {
          clearTimeout(timeout);
          devtools.socket.removeEventListener("message", listener);
          resolve();
        }
      };
      devtools.socket.addEventListener("message", listener);
    });
    await devtools.send("Page.navigate", { url });
    await loaded;
    await devtools.send("Runtime.evaluate", { expression: "document.fonts.ready", awaitPromise: true });
    await new Promise((resolve) => setTimeout(resolve, 350));

    const expression = `(() => {
      const visible = (element) => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
      };
      const overflow = [...document.querySelectorAll('body *')].filter(visible).filter((element) => {
        const style = getComputedStyle(element);
        if (style.position === 'absolute' || style.position === 'fixed') return false;
        if (element.closest('.overflow-x-auto, [data-horizontal-scroll]')) return false;
        return true;
      }).map((element) => {
        const rect = element.getBoundingClientRect();
        return { tag: element.tagName, className: String(element.className).slice(0, 140), text: (element.textContent || '').trim().slice(0, 70), left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width) };
      }).filter((item) => item.right > window.innerWidth + 1 || item.left < -1).slice(0, 12);
      return {
        url: location.href,
        title: document.title,
        viewport: { width: window.innerWidth, height: window.innerHeight },
        document: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
        h1Count: document.querySelectorAll('h1').length,
        h1: document.querySelector('h1')?.textContent?.trim() || '',
        missingAlt: [...document.images].filter((image) => !image.hasAttribute('alt')).length,
        emptyLinks: [...document.querySelectorAll('a')].filter((link) => !link.getAttribute('href')).length,
        unnamedButtons: [...document.querySelectorAll('button')].filter((button) => !(button.textContent || '').trim() && !button.getAttribute('aria-label') && !button.getAttribute('aria-labelledby')).length,
        unlabelledInputs: [...document.querySelectorAll('input, textarea, select')].filter((input) => !input.labels?.length && !input.getAttribute('aria-label') && !input.getAttribute('aria-labelledby')).length,
        overflow,
        mainCount: document.querySelectorAll('main').length,
        rightEdgeElements: document.elementsFromPoint(window.innerWidth - 20, 200).slice(0, 6).map((element) => ({ tag: element.tagName, className: String(element.className).slice(0, 120), background: getComputedStyle(element).backgroundColor, position: getComputedStyle(element).position, width: Math.round(element.getBoundingClientRect().width) })),
        visualViewport: { width: window.visualViewport?.width, scale: window.visualViewport?.scale, offsetLeft: window.visualViewport?.offsetLeft },
        seo: {
          canonical: document.querySelector('link[rel="canonical"]')?.href || '',
          description: document.querySelector('meta[name="description"]')?.content || '',
          ogTitle: document.querySelector('meta[property="og:title"]')?.content || '',
          ogImage: document.querySelector('meta[property="og:image"]')?.content || '',
          robots: document.querySelector('meta[name="robots"]')?.content || '',
          jsonLdTypes: [...document.querySelectorAll('script[type="application/ld+json"]')].map((script) => { try { const data = JSON.parse(script.textContent || '{}'); return data['@type'] || 'unknown'; } catch { return 'invalid'; } }),
          externalScripts: [...document.scripts].filter((script) => script.src && new URL(script.src).origin !== location.origin).length,
        },
      };
    })()`;
    const result = await devtools.send("Runtime.evaluate", { expression, returnByValue: true });
    const metrics = result.result.value;

    if (output) {
      let clip;
      if (fullPage) {
        const layout = await devtools.send("Page.getLayoutMetrics");
        const size = layout.cssContentSize || layout.contentSize;
        clip = { x: 0, y: 0, width: Math.ceil(size.width), height: Math.ceil(size.height), scale: 1 };
      }
      const screenshot = await devtools.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: fullPage, ...(clip ? { clip } : {}) });
      await writeFile(output, Buffer.from(screenshot.data, "base64"));
    }
    return { ...metrics, targetId: target.id, exceptions: devtools.exceptions };
  } finally {
    devtools.close();
    await fetch(`${debuggingUrl}/json/close/${target.id}`).catch(() => undefined);
  }
}

if (import.meta.url === `file:///${process.argv[1].replaceAll("\\", "/")}`) {
  const options = {};
  for (let index = 2; index < process.argv.length; index += 1) {
    const argument = process.argv[index];
    if (argument === "--full") options.fullPage = true;
    else if (argument.startsWith("--")) options[argument.slice(2)] = process.argv[++index];
  }
  if (!options.url) throw new Error("Usage: node review/browser-check.mjs --url <url> [--width 390] [--height 844] [--output path] [--full]");
  const result = await checkPage(options.url, {
    width: Number(options.width || 390),
    height: Number(options.height || 844),
    output: options.output,
    fullPage: Boolean(options.full),
  });
  console.log(JSON.stringify(result, null, 2));
}
