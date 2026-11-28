import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title")?.slice(0, 90) || site.name;
  const displayDomain = new URL(site.url).host;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", color: "white", background: "radial-gradient(circle at 15% 0%, #1A4A46 0%, transparent 48%), linear-gradient(135deg, #123F3C, #0B2E2C)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24, letterSpacing: 4, color: "#A7F3D0", textTransform: "uppercase" }}>
          <span>Muhammad Taha</span><span>PK · Remote</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div style={{ fontSize: title.length > 48 ? 62 : 78, lineHeight: 1.08, fontWeight: 700, letterSpacing: -3 }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#B8CFC8" }}>Apps · Backend · AI · Web</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.18)", paddingTop: 28, fontSize: 24, color: "#B8CFC8" }}>
          <span>Clear scope. Working product. Honest limits.</span><span style={{ color: "#A7F3D0" }}>{displayDomain}</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
