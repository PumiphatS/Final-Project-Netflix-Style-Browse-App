import { createMoviePoster } from "./moviecard.js";

const wrapper = document.getElementById("wrapper");

export function renderSearchResult(results, query, movies) {
  wrapper.innerHTML = "";

  const heading = document.createElement("p");
  heading.textContent = `Search result for "${query}"`;

  const count = document.createElement("p");
  count.textContent = `${results.length} movies found`;

  wrapper.append(heading, count);

  if (results.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No movies found";

    wrapper.appendChild(message);
    return;
  }

  const container = document.createElement("div");
  container.className = "search-grid";

  results.forEach((item) => {
    const index = movies.indexOf(item);

    const card = createMoviePoster(item, index);

    container.appendChild(card);
  });

  wrapper.appendChild(container);
}
