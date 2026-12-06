import { setCurrentView } from "./app.js";

const viewHome = document.getElementById("viewHome");
const viewPlaylist = document.getElementById("viewPlaylist");
const navLinks = document.querySelectorAll(".nav-link");

export function navigation() {
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      if (link !== viewHome && link !== viewPlaylist) return;

      navLinks.forEach((nav) => {
        nav.classList.remove("nav-active");
      });

      link.classList.add("nav-active");

      if (link === viewHome) {
        setCurrentView("home");
      } else if (link === viewPlaylist) {
        setCurrentView("playlist");
      }
    });
  });
}
