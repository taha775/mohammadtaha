export type ReviewLinkSource = "place-id" | "google-review-url" | "short-review-url";

export type ReviewDestination = {
  url: string;
  placeId: string | null;
  source: ReviewLinkSource;
};

const placeIdPattern = /^ChI[A-Za-z0-9_-]+$/;
const shortReviewPathPattern = /^\/r\/([A-Za-z0-9_-]+)\/review\/?$/;

function isPlaceId(value: string) {
  return value.length <= 255 && placeIdPattern.test(value);
}

function directReviewUrl(placeId: string) {
  return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
}

export function parseReviewDestination(value: string): ReviewDestination {
  const input = value.trim();
  if (!input) throw new Error("Enter an official Google review URL or a full Place ID.");
  if (input.length > 2048) throw new Error("The review URL or Place ID is too long.");

  if (isPlaceId(input)) {
    return { url: directReviewUrl(input), placeId: input, source: "place-id" };
  }
  if (/^chi/i.test(input)) {
    throw new Error("That does not look like a full Place ID. It should start with ChI and contain only letters, numbers, underscores or hyphens.");
  }

  let url: URL;
  try {
    url = new URL(input);
  } catch {
    throw new Error("Enter a complete official Google review URL, starting with https://, or a full Place ID.");
  }

  if (url.protocol !== "https:" || url.username || url.password || url.port) {
    throw new Error("Use an HTTPS Google review URL without embedded credentials or a custom port.");
  }

  if (url.hostname === "g.page") {
    const match = shortReviewPathPattern.exec(url.pathname);
    if (!match || match[1].length > 200) {
      throw new Error("Use Google's short review link in the form https://g.page/r/CODE/review.");
    }
    return {
      url: `https://g.page/r/${match[1]}/review`,
      placeId: null,
      source: "short-review-url",
    };
  }

  if (url.hostname === "search.google.com") {
    if (url.pathname !== "/local/writereview") {
      throw new Error("This Google search URL is not the supported /local/writereview review-link format.");
    }
    const placeIds = url.searchParams.getAll("placeid");
    if (placeIds.length !== 1 || !isPlaceId(placeIds[0])) {
      throw new Error("The official review URL must contain exactly one full Place ID in its placeid parameter.");
    }
    return { url: directReviewUrl(placeIds[0]), placeId: placeIds[0], source: "google-review-url" };
  }

  throw new Error("Ordinary Maps and share links are not accepted. Copy the official review link from Google Business Profile → Get more reviews, or use a full Place ID.");
}
