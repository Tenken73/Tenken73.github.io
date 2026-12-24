/**
 * projects.js
 * The Projects page: one grid for every app and research project,
 * with category filters and status badges, built from data/projects.json.
 * Author: JeQa Powe · License: MIT
 */

import { createElement, enableImageFallbacks } from "./dom.js";

function isExternal(url) {
  return /^https?:\/\//.test(url);
}

function createProjectCard(project) {
  const card = createElement("article", {
    className: "project",
    dataset: { categories: project.categories.join(" ") },
  });

  if (project.image) {
    card.append(
      createElement("img", {
        className: "project__image",
        attributes: { src: project.image, alt: project.imageAlt || "", loading: "lazy" },
        dataset: { fallback: project.icon },
      }),
    );
  } else {
    card.append(
      createElement("div", { className: "project__banner", text: project.icon, attributes: { "aria-hidden": "true" } }),
    );
  }

  const tags = createElement("p", { className: "tag-list" });
  project.tools.forEach((tool) => tags.append(createElement("span", { className: "tag", text: tool })));

  const links = createElement("p", { className: "project__links" });
  project.links.forEach((link) => {
    const attributes = { href: link.url };
    if (isExternal(link.url)) Object.assign(attributes, { target: "_blank", rel: "noopener" });
    links.append(createElement("a", { className: "text-link", text: `${link.label} →`, attributes }));
  });

  card.append(
    createElement("div", { className: "project__body" }, [
      createElement("span", { className: `status status--${project.status}`, text: project.statusLabel }),
      createElement("h3", { className: "project__name", text: project.name }),
      createElement("p", { text: project.description }),
      tags,
      project.links.length ? links : null,
    ]),
  );
  return card;
}

export function showProjectCategory(category) {
  document.querySelectorAll("#project-filters .filter").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.category === category);
  });
  document.querySelectorAll("#project-grid .project").forEach((card) => {
    card.hidden = category !== "all" && !card.dataset.categories.split(" ").includes(category);
  });
}

export function renderProjects(catalog) {
  const filterBar = document.getElementById("project-filters");
  catalog.filters.forEach((filter) => {
    const button = createElement("button", {
      className: "filter",
      text: filter.label,
      attributes: { type: "button" },
      dataset: { category: filter.id },
    });
    button.addEventListener("click", () => showProjectCategory(filter.id));
    filterBar.append(button);
  });

  const grid = document.getElementById("project-grid");
  catalog.projects.forEach((project) => grid.append(createProjectCard(project)));
  enableImageFallbacks(grid);

  document
    .querySelectorAll("[data-filter-link]")
    .forEach((link) => link.addEventListener("click", () => showProjectCategory(link.dataset.filterLink)));
  showProjectCategory("all");
}
