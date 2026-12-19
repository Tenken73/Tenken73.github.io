/**
 * router.js
 * Shows one page section at a time based on the URL hash (#academic, #projects, ...).
 * A hash that points inside a page (for example #zur-blueprint) opens that page
 * and scrolls to the element.
 * Author: JeQa Powe · License: MIT
 */

const DEFAULT_PAGE = "home";
/** Hashes used by older versions of the site, kept so shared links still work. */
const LEGACY_HASHES = { apps: "projects", "content-area": "home" };

function findPageFor(hash) {
  const target = hash ? document.getElementById(hash) : null;
  if (!target) return { page: document.getElementById(DEFAULT_PAGE), target: null };
  const page = target.matches("[data-page]") ? target : target.closest("[data-page]");
  return { page: page || document.getElementById(DEFAULT_PAGE), target: page === target ? null : target };
}

function showPage() {
  const rawHash = decodeURIComponent(window.location.hash.slice(1));
  const hash = LEGACY_HASHES[rawHash] || rawHash;
  const { page, target } = findPageFor(hash);

  document.querySelectorAll("[data-page]").forEach((section) => {
    section.hidden = section !== page;
  });
  document.querySelectorAll(".site-nav a").forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${page.id}`;
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (target) target.scrollIntoView({ block: "start" });
  else window.scrollTo({ top: 0 });

  document.dispatchEvent(new CustomEvent("page:shown", { detail: { pageId: page.id } }));
}

export function startRouter() {
  window.addEventListener("hashchange", showPage);
  showPage();
}
