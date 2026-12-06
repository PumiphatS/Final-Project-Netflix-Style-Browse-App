export function createMoviePoster(item, index) {
  const card = document.createElement("div");
  card.className = "movieCard";
  card.dataset.index = index;

  const poster = document.createElement("img");
  poster.className = "movie-poster";
  poster.src = item.poster;
  poster.alt = `${item.title} poster`;

  const info = document.createElement("div");
  info.className = "movie-info";

  const title = document.createElement("h2");
  title.className = "title";
  title.textContent = item.title;

  const genre = document.createElement("p");
  genre.className = "genre";
  genre.textContent = item.genre;

  const year = document.createElement("p");
  year.className = "year";
  year.textContent = item.year;

  const cast = document.createElement("p");
  cookieStore.className = "cast";
  cast.textContent = item.cast.join(", ");

  info.append(title, genre, year);

  card.append(poster, info);

  return card;
}
