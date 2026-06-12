// series.js — Logica pagina serie TV (series.html)

const init = async () => {
  const grid = document.getElementById("series-grid");

  showLoading(grid);
  try {
    // Endpoint: /tv/popular
    const data = await getPopularSeries();
    renderCards(grid, data.results, "tv");
  } catch (error) {
    showError(grid, "Impossibile caricare le serie. Verifica la tua API key.");
  }
};

document.addEventListener("DOMContentLoaded", init);
