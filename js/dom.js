/**
 * dom.js
 * Small helpers for building elements without string-concatenated HTML,
 * so resume text is always inserted as text and never parsed as markup.
 * Author: JeQa Powe · License: MIT
 */

export function createElement(tag, options = {}, children = []) {
  const element = document.createElement(tag);
  const { className, text, attributes = {}, dataset = {} } = options;
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  Object.entries(dataset).forEach(([name, value]) => (element.dataset[name] = value));
  children.filter(Boolean).forEach((child) => element.append(child));
  return element;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Initials badge shown when an organization has no logo file yet. */
export function createInitialsBadge(name, className = "logo-badge") {
  const acronym = name.match(/\(([A-Z]{2,5})\)/);
  const initials = acronym
    ? acronym[1]
    : name
        .replace(/\(.*?\)/g, "")
        .split(/\s+/)
        .filter((word) => /^[A-Z]/.test(word))
        .slice(0, 3)
        .map((word) => word[0])
        .join("");
  return createElement("span", { className, text: initials, attributes: { "aria-hidden": "true" } });
}

/** Logo image that swaps itself for an initials badge if the file is missing. */
export function createLogo(entry, className = "logo-badge") {
  if (!entry.logo) return createInitialsBadge(entry.organization, className);
  const image = createElement("img", {
    className: `${className} ${className}--image`,
    attributes: { src: entry.logo, alt: "", loading: "lazy", width: "48", height: "48" },
  });
  image.addEventListener("error", () => image.replaceWith(createInitialsBadge(entry.organization, className)), {
    once: true,
  });
  return image;
}

/** Images marked with data-fallback show a short caption instead of a broken icon. */
export function enableImageFallbacks(root = document) {
  root.querySelectorAll("img[data-fallback]").forEach((image) => {
    const showFallback = () => {
      const caption = createElement("span", { className: "image-fallback", text: image.dataset.fallback });
      image.replaceWith(caption);
    };
    if (image.complete && image.naturalWidth === 0 && image.getAttribute("src")) showFallback();
    else image.addEventListener("error", showFallback, { once: true });
  });
}
