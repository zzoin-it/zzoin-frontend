import { useEffect } from "react";

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "https://zzoin.me").replace(/\/$/, "");
const DEFAULT_IMAGE_PATH = "/og-image.png";
const DEFAULT_IMAGE_ALT = "학교의 경계를 넘어, 함께 만드는 프로젝트 - Zzoin";

type JsonLd = Record<string, unknown> | Record<string, unknown>[];

interface SeoProps {
  title: string;
  description: string;
  canonicalPath?: string;
  noIndex?: boolean;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  jsonLd?: JsonLd;
}

function absoluteUrl(value: string) {
  return new URL(value, `${SITE_URL}/`).toString();
}

function cleanDescription(value: string) {
  const normalized = value.replace(/\s+/g, " ").trim();
  return normalized.length > 160 ? `${normalized.slice(0, 157).trimEnd()}...` : normalized;
}

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function upsertCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }
  element.href = href;
}

export function Seo({
  title,
  description,
  canonicalPath,
  noIndex = false,
  image = DEFAULT_IMAGE_PATH,
  imageAlt = DEFAULT_IMAGE_ALT,
  type = "website",
  jsonLd,
}: SeoProps) {
  const jsonLdValue = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const pathname = canonicalPath ?? window.location.pathname;
    const canonicalUrl = absoluteUrl(pathname);
    const imageUrl = absoluteUrl(image);
    const normalizedDescription = cleanDescription(description);

    document.title = title;
    document.documentElement.lang = "ko";

    upsertMeta("name", "description", normalizedDescription);
    upsertMeta(
      "name",
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    );
    upsertCanonical(canonicalUrl);

    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", "Zzoin");
    upsertMeta("property", "og:locale", "ko_KR");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", normalizedDescription);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("property", "og:image:alt", imageAlt);
    upsertMeta("property", "og:image:width", "1200");
    upsertMeta("property", "og:image:height", "630");
    upsertMeta("property", "og:image:type", "image/png");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", normalizedDescription);
    upsertMeta("name", "twitter:image", imageUrl);
    upsertMeta("name", "twitter:image:alt", imageAlt);

    const existingJsonLd = document.head.querySelector<HTMLScriptElement>("#zzoin-seo-jsonld");

    if (!jsonLdValue) {
      existingJsonLd?.remove();
      return;
    }

    const script = existingJsonLd ?? document.createElement("script");
    script.id = "zzoin-seo-jsonld";
    script.type = "application/ld+json";
    script.textContent = jsonLdValue;
    if (!existingJsonLd) document.head.appendChild(script);
  }, [canonicalPath, description, image, imageAlt, jsonLdValue, noIndex, title, type]);

  return null;
}

export { SITE_URL };
