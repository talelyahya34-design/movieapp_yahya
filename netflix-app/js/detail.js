// detail.js — Logica pagina dettaglio (detail.html)

const init = async () => {
  const container = document.getElementById("detail-container");

  // Legge i parametri dall'URL: ?id=123&type=movie
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const type = params.get("type"); // "movie" | "tv"

  if (!id || !type) {
    showError(container, "Parametri non validi.");
    return;
  }

  showLoading(container);

  try {
    const item = type === "movie" ? await getMovieDetail(id) : await getSeriesDetail(id);

    const title = item.title || item.name || "Sconosciuto";
    const date = item.release_date || item.first_air_date || null;
    const year = getYear(date);
    const poster = getPosterUrl(item.poster_path);
    const overview = item.overview || "Nessuna descrizione disponibile.";
    const rating = item.vote_average ? item.vote_average.toFixed(1) : "N/D";
    const genres = item.genres ? item.genres.map((g) => g.name).join(", ") : "N/D";

    // Aggiorna il <title> della pagina
    document.title = `${title} — CineStream`;

    container.innerHTML = `
      <div class="detail">
        <img
          class="detail__poster"
          src="${poster}"
          alt="Poster di ${title}"
        />
        <div class="detail__info">
          <h1 class="detail__title">${title}</h1>
          <p class="detail__meta">
            <span>${year}</span>
            <span>⭐ ${rating}</span>
            <span>${type === "movie" ? "Film" : "Serie TV"}</span>
          </p>
          <p class="detail__genres">${genres}</p>
          <p class="detail__overview">${overview}</p>
          <a class="btn-back" href="javascript:history.back()">← Torna indietro</a>
        </div>
      </div>
    `;
  } catch (error) {
    showError(container, "Impossibile caricare i dettagli. Riprova più tardi.");
  }
};

document.addEventListener("DOMContentLoaded", init);
