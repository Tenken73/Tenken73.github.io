/**
 * data.js
 * Loads the site's JSON content files once and shares them with every module.
 * Author: JeQa Powe · License: MIT
 */

const cache = new Map();

export async function loadJson(path) {
  if (!cache.has(path)) {
    cache.set(
      path,
      fetch(path).then((response) => {
        if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
        return response.json();
      }),
    );
  }
  return cache.get(path);
}

export const loadResume = () => loadJson("data/resume.json");
export const loadProjects = () => loadJson("data/projects.json");
export const loadSiteInfo = () => loadJson("data/site.json");
