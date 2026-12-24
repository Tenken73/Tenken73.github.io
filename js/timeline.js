/**
 * timeline.js
 * Three-lane career timeline built from data/resume.json.
 *
 * Desktop: Academic, Professional, and Business columns, one row per year.
 *          Hovering or focusing a stop shows its detail card beside it.
 * Phones:  a single vertical line with colored dots; tapping a stop opens
 *          its card directly underneath it.
 * Author: JeQa Powe · License: MIT
 */

import { createElement, createLogo } from "./dom.js";

const LANE_ORDER = ["academic", "professional", "business"];

function groupByYear(entries) {
  const years = new Map();
  entries
    .slice()
    .sort((a, b) => a.start - b.start)
    .forEach((entry) => {
      const year = Math.floor(entry.start);
      if (!years.has(year)) years.set(year, []);
      years.get(year).push(entry);
    });
  return years;
}

function createDetailCard(entry) {
  const card = createElement("div", { className: "timeline__card", attributes: { id: `stop-${entry.id}` } }, [
    createElement("div", { className: "timeline__card-header" }, [
      createLogo(entry, "timeline__card-logo"),
      createElement("div", {}, [
        createElement("p", { className: "timeline__card-title", text: entry.title }),
        createElement("p", { className: "timeline__card-org", text: entry.organization }),
      ]),
    ]),
    createElement("p", {
      className: "timeline__card-meta",
      text: [entry.location, entry.dates].filter(Boolean).join(" · "),
    }),
  ]);

  if (entry.highlights.length) {
    const list = createElement("ul", { className: "timeline__card-highlights" });
    entry.highlights.slice(0, 3).forEach((highlight) => list.append(createElement("li", { text: highlight })));
    card.append(list);
  }
  if (entry.tools.length) {
    const tools = createElement("p", { className: "tag-list" });
    entry.tools.forEach((tool) => tools.append(createElement("span", { className: "tag", text: tool })));
    card.append(tools);
  }
  if (entry.link) {
    card.append(createElement("a", { className: "text-link", text: "More →", attributes: { href: entry.link } }));
  }
  return card;
}

function createStop(entry) {
  const marker = createElement(
    "button",
    {
      className: "timeline__marker",
      attributes: { type: "button", "aria-expanded": "false", "aria-controls": `stop-${entry.id}` },
    },
    [
      createLogo(entry, "timeline__logo"),
      createElement("span", { className: "timeline__marker-text" }, [
        createElement("span", { className: "timeline__marker-name", text: entry.organization }),
        createElement("span", { className: "timeline__marker-dates", text: entry.dates }),
      ]),
    ],
  );

  const stop = createElement(
    "div",
    { className: `timeline__stop timeline__stop--${entry.lane}`, dataset: { lane: entry.lane } },
    [marker, createDetailCard(entry)],
  );

  marker.addEventListener("click", () => {
    const isOpen = stop.classList.toggle("is-open");
    marker.setAttribute("aria-expanded", String(isOpen));
  });
  return stop;
}

function createLaneHeader(laneNames) {
  const header = createElement("div", { className: "timeline__row timeline__row--header" }, [
    createElement("span", { className: "timeline__year" }),
  ]);
  LANE_ORDER.forEach((lane) =>
    header.append(
      createElement("span", {
        className: `timeline__lane-title timeline__lane-title--${lane}`,
        dataset: { lane },
        text: laneNames[lane],
      }),
    ),
  );
  return header;
}

function applyLaneFilter(timeline, lane) {
  timeline.dataset.filter = lane;
  timeline.querySelectorAll(".timeline__stop").forEach((stop) => {
    stop.hidden = lane !== "all" && stop.dataset.lane !== lane;
  });
  timeline.querySelectorAll(".timeline__row:not(.timeline__row--header)").forEach((row) => {
    row.hidden = !row.querySelector(".timeline__stop:not([hidden])");
  });
}

export function renderTimeline(resume) {
  const timeline = document.getElementById("career-timeline");
  timeline.replaceChildren(createLaneHeader(resume.lanes));

  groupByYear(resume.entries).forEach((entries, year) => {
    const row = createElement("div", { className: "timeline__row" }, [
      createElement("span", { className: "timeline__year", text: String(year) }),
    ]);
    LANE_ORDER.forEach((lane) => {
      const cell = createElement("div", { className: `timeline__cell timeline__cell--${lane}`, dataset: { lane } });
      entries.filter((entry) => entry.lane === lane).forEach((entry) => cell.append(createStop(entry)));
      row.append(cell);
    });
    timeline.append(row);
  });

  const filterButtons = document.querySelectorAll("#timeline-filters .filter");
  filterButtons.forEach((button) =>
    button.addEventListener("click", () => {
      filterButtons.forEach((other) => other.classList.toggle("is-active", other === button));
      applyLaneFilter(timeline, button.dataset.lane);
    }),
  );
  applyLaneFilter(timeline, "all");
}
