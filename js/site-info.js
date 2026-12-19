/**
 * site-info.js
 * Home page rotating stats, the rotating footer quote, and the footer
 * version line, all read from data/site.json.
 * Author: JeQa Powe · License: MIT
 */

import { createElement, prefersReducedMotion } from "./dom.js";

const STAT_INTERVAL_MS = 3000;
const QUOTE_INTERVAL_MS = 5000;

function rotate(items, intervalMs, show) {
  let index = 0;
  show(items[index]);
  if (prefersReducedMotion() || items.length < 2) return;
  setInterval(() => {
    index = (index + 1) % items.length;
    show(items[index]);
  }, intervalMs);
}

function formatReleaseDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function renderSiteInfo(site) {
  const statLine = document.getElementById("hero-stats");
  rotate(site.heroStats, STAT_INTERVAL_MS, (stat) => {
    statLine.replaceChildren(
      createElement("strong", { className: "hero__stat-value", text: stat.value }),
      ` ${stat.label}`,
    );
  });

  const quote = document.getElementById("rotating-quote");
  rotate(site.quotes, QUOTE_INTERVAL_MS, (text) => {
    quote.classList.add("is-fading");
    setTimeout(() => {
      quote.textContent = text;
      quote.classList.remove("is-fading");
    }, 400);
  });

  document.getElementById("site-version").textContent = site.version;
  const releaseDate = document.getElementById("site-release-date");
  releaseDate.dateTime = site.releaseDate;
  releaseDate.textContent = formatReleaseDate(site.releaseDate);
}
