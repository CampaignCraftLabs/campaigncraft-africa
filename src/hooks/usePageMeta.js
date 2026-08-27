import { useEffect } from "react";

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  const created = !element;
  const previousAttributes = {};

  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([name, value]) => {
    previousAttributes[name] = element.getAttribute(name);

    if (value) element.setAttribute(name, value);
  });

  return { element, created, previousAttributes };
}

export default function usePageMeta({
  title,
  description,
  canonicalPath,
  type = "website",
}) {
  useEffect(() => {
    const previousTitle = document.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.getAttribute("content") ?? "";
    const canonicalUrl = canonicalPath
      ? new URL(canonicalPath, window.location.origin).toString()
      : window.location.href;

    document.title = title;

    if (descriptionTag && description) {
      descriptionTag.setAttribute("content", description);
    }

    const managedElements = [
      upsertMeta('meta[property="og:title"]', {
        property: "og:title",
        content: title,
      }),
      upsertMeta('meta[property="og:description"]', {
        property: "og:description",
        content: description,
      }),
      upsertMeta('meta[property="og:type"]', {
        property: "og:type",
        content: type,
      }),
      upsertMeta('meta[property="og:url"]', {
        property: "og:url",
        content: canonicalUrl,
      }),
      upsertMeta('meta[name="twitter:card"]', {
        name: "twitter:card",
        content: "summary_large_image",
      }),
      upsertMeta('meta[name="twitter:title"]', {
        name: "twitter:title",
        content: title,
      }),
      upsertMeta('meta[name="twitter:description"]', {
        name: "twitter:description",
        content: description,
      }),
    ];

    let canonicalTag = document.head.querySelector('link[rel="canonical"]');
    const canonicalCreated = !canonicalTag;

    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalTag);
    }

    const previousCanonical = canonicalTag.getAttribute("href");
    canonicalTag.setAttribute("href", canonicalUrl);

    return () => {
      document.title = previousTitle;

      if (descriptionTag) {
        descriptionTag.setAttribute("content", previousDescription);
      }

      managedElements.forEach(({ element, created, previousAttributes }) => {
        if (created) {
          element.remove();
          return;
        }

        Object.entries(previousAttributes).forEach(([name, value]) => {
          if (value === null) element.removeAttribute(name);
          else element.setAttribute(name, value);
        });
      });

      if (canonicalCreated) {
        canonicalTag.remove();
      } else if (previousCanonical === null) {
        canonicalTag.removeAttribute("href");
      } else {
        canonicalTag.setAttribute("href", previousCanonical);
      }
    };
  }, [canonicalPath, description, title, type]);
}
