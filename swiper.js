import Swiper from "https://cdn.jsdelivr.net/npm/swiper@14.0.1/swiper-bundle.min.mjs";
import { openModal } from "./modal.js";

const wrapper = document.getElementById("swiperWrapper");

let featuredMovieData = [];

export async function swiperCore(movies) {
  featuredMovieData = movies;

  try {
    const response = await fetch("./banner.json");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const banners = await response.json();

    wrapper.innerHTML = "";

    banners.forEach((banner) => {
      const index = movies.findIndex((m) => m.title === banner.title);

      if (index === -1) return;

      const movie = movies[index];

      const slide = document.createElement("div");
      slide.className = "swiper-slide";

      slide.innerHTML = `
        <img
          src="${banner.banner}"
          alt="${movie.title}"
          class="hero-img"
        />

        <div class="hero-overlay"></div>

        <div class="hero-content">

          <span class="hero-label">
            Featured Movie
          </span>

          <h1 class="hero-title">
            ${movie.title}
          </h1>

          <button
            class="hero-btn"
            data-index="${index}"
          >
            <i class="bx bx-info-circle"></i>
            More Info
          </button>

        </div>
      `;

      wrapper.appendChild(slide);
    });

    if (wrapper.children.length === 0) {
      throw new Error("No matching featured movies found");
    }

    const swiper = new Swiper(".mySwiper", {
      loop: wrapper.children.length > 1,
      speed: 800,

      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },

      pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
        clickable: true,
      },
    });

    const autoplayBtn = document.getElementById("autoplayBtn");

    autoplayBtn.addEventListener("click", () => {
      if (swiper.autoplay.running) {
        swiper.autoplay.stop();

        autoplayBtn.innerHTML = '<i class="bx bx-play"></i>';
        autoplayBtn.setAttribute("aria-label", "Start autoplay");
      } else {
        swiper.autoplay.start();

        autoplayBtn.innerHTML = '<i class="bx bx-pause"></i>';
        autoplayBtn.setAttribute("aria-label", "Pause autoplay");
      }
    });

    return swiper;
  } catch (error) {
    console.error("Could not load hero banners:", error);
  }
}

// More Info button
wrapper.addEventListener("click", (event) => {
  const button = event.target.closest(".hero-btn");

  if (!button) return;

  // Movie data will be provided below
  openModal(Number(button.dataset.index), featuredMovieData);
});
