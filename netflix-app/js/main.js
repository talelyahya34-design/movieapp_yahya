// main.js — Logica homepage (index.html)

const init = async () => {
  const trendingMoviesGrid = document.getElementById("trending-movies-grid");
  const trendingSeriesGrid = document.getElementById("trending-series-grid");

  // ── Film trending ──────────────────────────────────────────────
  showLoading(trendingMoviesGrid);
  try {
    const moviesData = await getTrendingMovies("day");
    renderCards(trendingMoviesGrid, moviesData.results, "movie");
  } catch (error) {
    showError(trendingMoviesGrid, "Impossibile caricare i film. Verifica la tua API key.");
  }

  // ── Serie trending ─────────────────────────────────────────────
  showLoading(trendingSeriesGrid);
  try {
    const seriesData = await getTrendingSeries("day");
    renderCards(trendingSeriesGrid, seriesData.results, "tv");
  } catch (error) {
    showError(trendingSeriesGrid, "Impossibile caricare le serie. Verifica la tua API key.");
  }
};

document.addEventListener("DOMContentLoaded", init);
