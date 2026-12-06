import { createMoviePoster } from "./moviecard.js";
import { getSaveIds } from "./playlist.js";

const wrapper = document.getElementById("wrapper");

export function renderPlaylist(movies) {
  wrapper.innerHTML = "";

  const savedIds = getSaveIds();

  const savedMovies = savedIds.filter((index) => movies[index]);

  const heading = document.createElement("h2");
  heading.textContent = "My List";

  const count = document.createElement("p");
  count.textContent = `Saved: ${savedMovies.length}`;

  wrapper.append(heading, count);

  if (savedMovies.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No saved movies yet";
    wrapper.appendChild(message);
    return;
  }

  const container = document.createElement("div");
  container.className = "playlist-grid";

  savedMovies.forEach((index) => {
    const item = movies[index];

    const card = createMoviePoster(item, index);
    card.dataset.index = index;

    const button = document.createElement("button");
    button.className = "removeBtn";
    button.textContent = "Remove";
    button.dataset.index = index;

    card.querySelector(".movie-info").appendChild(button);

    container.appendChild(card);
  });

  wrapper.appendChild(container);
}
