/**
 * themes.js
 * City themes. Colors live in css/site.css under body[data-theme="..."];
 * this file only switches the attribute and remembers the visitor's choice.
 * Author: JeQa Powe · License: MIT
 */

export const THEMES = ["network", "okc-thunder", "pittsburgh-dark", "detroit-light", "anime-space"];
const STORAGE_KEY = "selectedTheme";

export function getSavedTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return THEMES.includes(saved) ? saved : "network";
}

export function applyTheme(theme) {
  document.body.dataset.theme = theme;
  document.dispatchEvent(new CustomEvent("theme:changed", { detail: { theme } }));
}

export function setUpThemePicker() {
  const picker = document.getElementById("theme-picker");
  const theme = getSavedTheme();
  picker.value = theme;
  applyTheme(theme);
  picker.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEY, picker.value);
    applyTheme(picker.value);
  });
}
