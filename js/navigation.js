/**
 * navigation.js
 * Phone menu toggle, scroll progress bar, and the back-to-top button.
 * Author: JeQa Powe · License: MIT
 */

export function setUpNavigation() {
  const menuButton = document.querySelector(".menu-button");
  const nav = document.getElementById("site-nav");

  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.querySelector(".back-to-top");
  const updateScrollState = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.setProperty("--progress", `${progress}%`);
    backToTop.classList.toggle("is-visible", window.scrollY > 400);
  };
  window.addEventListener("scroll", updateScrollState, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  updateScrollState();
}
