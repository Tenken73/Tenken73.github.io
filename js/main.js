/**
 * main.js
 * Entry point: wires up navigation and themes right away, then fills the
 * pages from data/*.json. A failed data file only affects its own section.
 * Author: JeQa Powe · License: MIT
 */

import { loadProjects, loadResume, loadSiteInfo } from "./data.js";
import { enableImageFallbacks } from "./dom.js";
import { setUpContactForm } from "./contact.js";
import { setUpEasterEggs } from "./easter-eggs.js";
import { setUpNavigation } from "./navigation.js";
import { NetworkBackground } from "./network-background.js";
import { renderProjects } from "./projects.js";
import { renderResumeSections } from "./resume-sections.js";
import { startRouter } from "./router.js";
import { renderSiteInfo } from "./site-info.js";
import { setUpThemePicker } from "./themes.js";
import { renderTimeline } from "./timeline.js";

function reportLoadError(error) {
  console.error(error);
}

setUpThemePicker();
setUpNavigation();
setUpEasterEggs();
enableImageFallbacks();
new NetworkBackground(document.getElementById("network-canvas"));
startRouter();

loadSiteInfo()
  .then((site) => {
    renderSiteInfo(site);
    setUpContactForm(site);
  })
  .catch(reportLoadError);

loadResume()
  .then((resume) => {
    renderResumeSections(resume);
    renderTimeline(resume);
  })
  .catch(reportLoadError);

loadProjects().then(renderProjects).catch(reportLoadError);
