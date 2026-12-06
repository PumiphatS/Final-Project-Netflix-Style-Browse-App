import { closeModal, openModal } from "./modal.js";
import { createGenreCategory, groupMoviesByGenre } from "./movieGenre.js";
import { navigation } from "./navigation.js";
import { getSaveIds, toggleSaved } from "./playlist.js";
import { renderPlaylist } from "./playlistView.js";
import { renderSearchResult } from "./renderSearchResult.js";
import { swiperCore } from "./swiper.js";

const wrapper = document.getElementById("wrapper");
const searchInput = document.getElementById("search");
const clearBtn = document.getElementById("clear");
const popUp = document.getElementById("popUp");
const closeBtn = document.getElementById("close");
const hero = document.querySelector(".hero");
const genreFilter = document.getElementById("genreFilter");

let movie = [];
let currentView = "home";
let selectedMovieIndex = null;

async function loadMovies() {
  try {
    const response = await fetch("movies1.json");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    movie = data.movies;

    await swiperCore(movie);

    renderCurrentView();
  } catch (error) {
    console.error("Could not load movies", error);
    wrapper.textContent = "Sorry, movies could not be loaded";
  }
}

function renderMovie(m) {
  wrapper.innerHTML = "";

  if (!m || m.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "No movie found";
    wrapper.appendChild(message);
    return;
  }
  // My List row
  const savedMovies = getSaveIds()
    .map((index) => movie[index])
    .filter((item) => item && m.includes(item));

  if (savedMovies.length > 0) {
    const myListSection = createGenreCategory("My List", savedMovies, movie);

    wrapper.appendChild(myListSection);
  }

  const categories = groupMoviesByGenre(m);

  Object.entries(categories).forEach(([genre, movies]) => {
    const section = createGenreCategory(genre, movies, movie);

    wrapper.appendChild(section);
  });
}

const sortMethods = {
  "alpha-ascend": (a, b) => a.title.localeCompare(b.title),
  "alpha-decend": (a, b) => b.title.localeCompare(a.title),
};

function normalize(str) {
  return String(str ?? "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

function runSearch() {
  const query = normalize(searchInput.value);
  const selectedGenre = genreFilter.value;

  const results = movie
    .filter((m) => {
      const matchesSearch =
        normalize(m.title).includes(query) ||
        normalize(m.description).includes(query) ||
        normalize(m.genre).includes(query);

      const matchesGenre = selectedGenre === "all" || m.genre === selectedGenre;

      return matchesSearch && matchesGenre;
    })
    .sort(sortMethods["alpha-ascend"]);

  hero.hidden = query !== "" || selectedGenre !== "all";

  if (query === "") {
    renderMovie(results);
  } else {
    renderSearchResult(results, query, movie);
  }
}

export function setCurrentView(view) {
  currentView = view;

  searchInput.value = "";
  genreFilter.value = "all";

  renderCurrentView();
}

function renderCurrentView() {
  clearBtn.hidden = searchInput.value === "";

  if (currentView === "home") {
    genreFilter.hidden = false;
    searchInput.disabled = false;

    runSearch();
  } else {
    hero.hidden = true;
    genreFilter.hidden = true;
    searchInput.disabled = true;

    renderPlaylist(movie);
  }
}

searchInput.addEventListener("input", renderCurrentView);
genreFilter.addEventListener("change", () => {
  console.log("Selected genre:", genreFilter.value);
  renderCurrentView();
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderCurrentView();
  searchInput.focus();
});

wrapper.addEventListener("click", (event) => {
  const removeBtn = event.target.closest(".removeBtn");

  if (removeBtn) {
    toggleSaved(Number(removeBtn.dataset.index));
    renderCurrentView();
    return;
  }

  const card = event.target.closest(".movieCard");

  if (!card) return;

  selectedMovieIndex = Number(card.dataset.index);

  openModal(selectedMovieIndex, movie);
});

popUp.addEventListener("click", (event) => {
  const saveBtn = event.target.closest(".saveBtn");

  if (saveBtn) {
    const index = Number(saveBtn.dataset.index);

    toggleSaved(index);

    const isSaved = getSaveIds().includes(index);

    saveBtn.textContent = isSaved ? "✓ Added to My List" : "+ My List";

    saveBtn.classList.toggle("saved", isSaved);

    renderCurrentView();
  }

  if (event.target === popUp) {
    closeModal();
  }
});

closeBtn.addEventListener("click", closeModal);

navigation();
loadMovies();
