const STORAGE_KEY = "saveMovieIds";

// allows website to store data in the browser, even after the user refreshes or closes the page
let savedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

export function getSaveIds() {
  return savedIds;
}

export function toggleSaved(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((savedId) => savedId !== id);
  } else {
    savedIds.push(id);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
}

// document.getElementById("modalContent").addEventListener("click", (event) => {
//   const button = event.target.closest(".saveBtn");

//   if (!button) return;

//   const card = button.closest("[data-index]");
//   if (!card) return;

//   const id = Number(card.dataset.index);

//   toggleSaved(id);

//   const isSaved = savedIds.includes(id);

//   button.textContent = isSaved ? "✓ Added to My List" : "+ My List";
//   button.classList.toggle("saved", isSaved);
// });
