// utils.js — Helper DOM, formattazione, utility varie

/**
 * Restituisce l'URL del poster, o un placeholder se mancante.
 * @param {string|null} posterPath
 */
const getPosterUrl = (posterPath) =>
  posterPath ? `${IMG_BASE_URL}${posterPath}` : IMG_PLACEHOLDER;

/**
 * Formatta una data ISO ("2024-03-15") in anno ("2024").
 * @param {string} dateStr
 */
const getYear = (dateStr) => {
  if (!dateStr) return "N/D";
  return dateStr.split("-")[0];
};

/**
 * Crea la card HTML per un film o una serie.
 * @param {object} item  - singolo risultato TMDB
 * @param {string} type  - "movie" | "tv"
 * @returns {HTMLElement}
 */
const createCard = (item, type = "movie") => {
  const title = item.title || item.name || "Titolo sconosciuto";
  const date = item.release_date || item.first_air_date || null;
  const year = getYear(date);
  const poster = getPosterUrl(item.poster_path);
  const rating = item.vote_average ? item.vote_average.toFixed(1) : "N/D";

  const card = document.createElement("article");
  card.classList.add("card");
  card.dataset.id = item.id;
  card.dataset.type = type;

  card.innerHTML = `
    <div class="card__poster-wrap">
      <img
        class="card__poster"
        src="${poster}"
        alt="Poster di ${title}"
        loading="lazy"
      />
      <span class="card__rating">⭐ ${rating}</span>
    </div>
    <div class="card__info">
      <h3 class="card__title">${title}</h3>
      <span class="card__year">${year}</span>
    </div>
  `;

  // Click → dettaglio
  card.addEventListener("click", () => {
    window.location.href = `detail.html?id=${item.id}&type=${type}`;
  });

  return card;
};

/**
 * Renderizza una lista di item dentro un container, dopo averlo svuotato.
 * @param {HTMLElement} container
 * @param {Array}       items
 * @param {string}      type  - "movie" | "tv"
 */
const renderCards = (container, items, type) => {
  container.innerHTML = "";
  items.map((item) => createCard(item, type)).forEach((card) => {
    container.appendChild(card);
  });
};

/**
 * Mostra un messaggio di errore dentro un container.
 * @param {HTMLElement} container
 * @param {string}      message
 */
const showError = (container, message = "Errore nel caricamento dei contenuti.") => {
  container.innerHTML = `<p class="error-message">${message}</p>`;
};

/**
 * Mostra un indicatore di caricamento dentro un container.
 * @param {HTMLElement} container
 */
const showLoading = (container) => {
  container.innerHTML = `<p class="loading-message">Caricamento...</p>`;
};
