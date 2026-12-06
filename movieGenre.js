import { createMoviePoster } from "./movieCard.js";

export function groupMoviesByGenre(array) {
  const categories = {};

  array.forEach((item) => {
    const genre = item.genre;

    if (!categories[genre]) {
      categories[genre] = [];
    }

    categories[genre].push(item);
  });

  return categories;
}

export function createGenreCategory(genre, array, movie) {
  const section = document.createElement("section");
  section.className = "genre-section";

  // Genre heading
  const heading = document.createElement("h2");
  heading.className = "genre-heading";
  heading.textContent = genre;

  // Container for movie cards
  const row = document.createElement("div");
  row.className = "genre-row";

  // Create each movie card
  array.forEach((item) => {
    const index = movie.indexOf(item);
    const card = createMoviePoster(item, index);

    row.appendChild(card);
  });

  section.append(heading, row);

  return section;
}
