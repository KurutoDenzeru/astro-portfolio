import type { CollectionEntry } from "astro:content";

type ProjectEntry = CollectionEntry<"projects">;

export type ProjectEntryWithPreview = Omit<ProjectEntry, "data"> & {
  data: ProjectEntry["data"] & {
    previewImage?: string;
  };
};

type ProjectCardData = Pick<
  ProjectEntry["data"],
  "title" | "summary" | "date" | "dateEnd" | "tags" | "draft" | "coverAlt"
> & {
  previewImage: string;
};

export type ProjectCardEntry = {
  id: string;
  data: ProjectCardData;
};

const REQUEST_HEADERS = {
  "user-agent": "Mozilla/5.0 (compatible; AstroPortfolioBot/1.0; +https://kurtcalacday.vercel.app)",
  accept: "text/html,application/xhtml+xml,image/avif,image/webp,image/*,*/*;q=0.8",
};

const previewCache = new Map<string, Promise<string | undefined>>();

function isGitHubUrl(url: string) {
  try {
    const { hostname } = new URL(url);
    return hostname === "github.com" || hostname === "www.github.com";
  } catch {
    return false;
  }
}

function normalizeImageUrl(imageUrl: string, sourceUrl: string) {
  try {
    return new URL(imageUrl, sourceUrl).toString();
  } catch {
    return undefined;
  }
}

function decodeHtmlAttribute(value: string) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function extractMetaImage(html: string, sourceUrl: string) {
  const metaTagPattern = /<meta\s+[^>]*?>/gi;
  const contentPattern = /content\s*=\s*(['"])(.*?)\1/i;
  const attributePatterns = [
    /\bproperty\s*=\s*(['"])og:image(?::secure_url|:url)?\1/i,
    /\bname\s*=\s*(['"])twitter:image(?::src)?\1/i,
    /\bitemprop\s*=\s*(['"])image\1/i,
  ];

  for (const tag of html.match(metaTagPattern) ?? []) {
    if (!attributePatterns.some((pattern) => pattern.test(tag))) continue;

    const contentMatch = tag.match(contentPattern);
    const content = contentMatch?.[2]?.trim();
    if (!content) continue;

    const normalized = normalizeImageUrl(decodeHtmlAttribute(content), sourceUrl);
    if (normalized) return normalized;
  }

  return undefined;
}

async function validateImageUrl(url: string) {
  try {
    const response = await fetch(url, {
      headers: REQUEST_HEADERS,
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) return undefined;

    const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
    return contentType.startsWith("image/") ? response.url : undefined;
  } catch {
    return undefined;
  }
}

async function fetchPreviewImage(url: string) {
  const cached = previewCache.get(url);
  if (cached) return cached;

  const request = (async () => {
    try {
      const response = await fetch(url, {
        headers: REQUEST_HEADERS,
        redirect: "follow",
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) return undefined;

      const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
      if (contentType.startsWith("image/")) return response.url;
      if (!contentType.includes("text/html")) return undefined;

      const html = await response.text();
      const metaImage = extractMetaImage(html, response.url);
      if (!metaImage) return undefined;

      return validateImageUrl(metaImage);
    } catch {
      return undefined;
    }
  })();

  previewCache.set(url, request);
  return request;
}

export async function resolveProjectPreview(entry: ProjectEntry) {
  const localPreview = entry.data.coverImage?.src;
  if (localPreview) return localPreview;

  const remotePreview = entry.data.coverImageUrl;
  if (remotePreview) return remotePreview;

  const candidates = [entry.data.demoUrl, entry.data.repoUrl]
    .filter((url): url is string => typeof url === "string")
    .filter((url) => !isGitHubUrl(url));

  for (const candidate of candidates) {
    const image = await fetchPreviewImage(candidate);
    if (image) return image;
  }

  return entry.data.coverImage?.src ?? "/placeholder.webp";
}

export async function withProjectPreview(entry: ProjectEntry): Promise<ProjectEntryWithPreview> {
  return {
    ...entry,
    data: {
      ...entry.data,
      previewImage: await resolveProjectPreview(entry),
    },
  };
}

async function toProjectCardEntry(entry: ProjectEntry): Promise<ProjectCardEntry> {
  const previewImage = await resolveProjectPreview(entry);
  return {
    id: entry.id,
    data: {
      title: entry.data.title,
      summary: entry.data.summary,
      date: entry.data.date,
      dateEnd: entry.data.dateEnd,
      tags: entry.data.tags,
      draft: entry.data.draft,
      coverAlt: entry.data.coverAlt,
      previewImage,
    },
  };
}

export function withProjectPreviews(entries: ProjectEntry[]) {
  return Promise.all(entries.map((entry) => toProjectCardEntry(entry)));
}
