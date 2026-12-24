/**
 * resume-sections.js
 * Renders the Experience list (Professional page) and the Education grid
 * (Academic page) from data/resume.json, newest first.
 * Author: JeQa Powe · License: MIT
 */

import { createElement, createLogo } from "./dom.js";

const newestFirst = (a, b) => b.start - a.start;

function createExperienceCard(entry) {
  const card = createElement("article", { className: "card card--with-logo" }, [
    createLogo(entry, "card__logo"),
    createElement("div", {}, [
      createElement("h4", { className: "card__title", text: entry.title }),
      createElement("p", {
        className: "card__meta",
        text: [entry.organization, entry.location, entry.dates].filter(Boolean).join(" · "),
      }),
    ]),
  ]);
  const body = card.lastElementChild;

  if (entry.highlights.length) {
    const list = createElement("ul", { className: "card__highlights" });
    entry.highlights.forEach((highlight) => list.append(createElement("li", { text: highlight })));
    body.append(list);
  }
  if (entry.tools.length) {
    const tools = createElement("p", { className: "tag-list" });
    entry.tools.forEach((tool) => tools.append(createElement("span", { className: "tag", text: tool })));
    body.append(tools);
  }
  if (entry.link) {
    body.append(createElement("a", { className: "text-link", text: "More →", attributes: { href: entry.link } }));
  }
  return card;
}

function createSchoolCard(entry) {
  return createElement("article", { className: "school" }, [
    createLogo(entry, "school__logo"),
    createElement("h4", { className: "school__name", text: entry.organization }),
    createElement("p", { className: "school__degree", text: entry.title }),
    createElement("p", { className: "school__dates", text: entry.dates }),
  ]);
}

export function renderResumeSections(resume) {
  const experienceList = document.getElementById("experience-list");
  resume.entries
    .filter((entry) => ["job", "service", "business"].includes(entry.kind))
    .sort(newestFirst)
    .forEach((entry) => experienceList.append(createExperienceCard(entry)));

  const schoolList = document.getElementById("school-list");
  resume.entries
    .filter((entry) => entry.kind === "school")
    .sort(newestFirst)
    .forEach((entry) => schoolList.append(createSchoolCard(entry)));

  document.getElementById("hero-summary").textContent = resume.person.summary;
}
