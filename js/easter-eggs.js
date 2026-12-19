/**
 * easter-eggs.js
 * The Konami code reward (secret sound, a tour of every city theme, and
 * falling emojis) and the "Rate this Website" stars with the meme reward.
 * Author: JeQa Powe · License: MIT
 */

import { applyTheme, getSavedTheme, THEMES } from "./themes.js";
import { prefersReducedMotion } from "./dom.js";

const KONAMI_SEQUENCE = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];
const THEME_TOUR_STEP_MS = 600;
const FALLING_EMOJIS = ["🐇", "⚡", "🔩", "🚘", "🚀", "🌐", "❄️", "🏀"];

function playSecretSound() {
  const sound = document.getElementById("secret-sound");
  sound.currentTime = 0;
  sound.play().catch(() => {
    /* Browsers may block audio until the visitor interacts; the visual reward still runs. */
  });
}

function tourThemes() {
  const original = getSavedTheme();
  const tour = THEMES.filter((theme) => theme !== original).concat(original);
  tour.forEach((theme, step) => setTimeout(() => applyTheme(theme), step * THEME_TOUR_STEP_MS));
}

function dropEmojis() {
  for (let i = 0; i < 30; i++) {
    const drop = document.createElement("span");
    drop.className = "konami-drop";
    drop.textContent = FALLING_EMOJIS[i % FALLING_EMOJIS.length];
    drop.style.setProperty("--drop-left", `${Math.random() * 100}vw`);
    drop.style.setProperty("--drop-duration", `${2 + Math.random() * 2}s`);
    drop.style.setProperty("--drop-delay", `${Math.random() * 1.5}s`);
    document.body.append(drop);
    setTimeout(() => drop.remove(), 6000);
  }
}

function celebrateKonami() {
  playSecretSound();
  const toast = document.getElementById("konami-toast");
  toast.classList.add("is-visible");
  setTimeout(() => toast.classList.remove("is-visible"), 4000);
  if (!prefersReducedMotion()) {
    tourThemes();
    dropEmojis();
  }
}

function listenForKonamiCode() {
  let position = 0;
  document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key === KONAMI_SEQUENCE[position]) {
      position++;
      if (position === KONAMI_SEQUENCE.length) {
        position = 0;
        celebrateKonami();
      }
    } else {
      position = key === KONAMI_SEQUENCE[0] ? 1 : 0;
    }
  });
}

function setUpStarRating() {
  const stars = document.querySelectorAll("#star-rating .star");
  stars.forEach((star) =>
    star.addEventListener("click", () => {
      const rating = Number(star.dataset.rating);
      stars.forEach((other) => {
        const selected = Number(other.dataset.rating) <= rating;
        other.classList.toggle("is-selected", selected);
        other.setAttribute("aria-pressed", String(selected));
      });
    }),
  );

  const submit = document.getElementById("submit-rating");
  submit.addEventListener("click", () => {
    document.getElementById("rating-reward").hidden = false;
    submit.textContent = "Rating Submitted!";
    submit.disabled = true;
  });
}

export function setUpEasterEggs() {
  listenForKonamiCode();
  setUpStarRating();
}
