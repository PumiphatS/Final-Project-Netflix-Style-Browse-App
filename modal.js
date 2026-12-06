import { createMoviePoster } from "./moviecard.js";
import { getSaveIds } from "./playlist.js";

const popUp = document.getElementById("popUp");
const modalContent = document.getElementById("modalContent");

export function openModal(i, movie) {
  const item = movie[i];

  if (!item) return;

  modalContent.innerHTML = "";

  const card = createMoviePoster(item, i);

  const description = document.createElement("p");
  description.textContent = item.description;

  const cast = document.createElement("p");
  cast.className = "cast";
  cast.textContent = `Cast: ${item.cast.join(", ")}`;

  const saveBtn = document.createElement("button");
  saveBtn.className = "saveBtn";
  saveBtn.dataset.index = i;

  // Check whether the movie is already saved
  const isSaved = getSaveIds().includes(i);

  saveBtn.textContent = isSaved ? "− Remove from My List" : "+ Add to My List";
  saveBtn.classList.toggle("saved", isSaved);

  const info = card.querySelector(".movie-info");
  info.appendChild(saveBtn);

  modalContent.append(card, description, cast);

  popUp.style.display = "flex";
}

export function closeModal() {
  popUp.style.display = "none";
}
