// movies.js — Logica pagina film (movies.html)

const init = async () => {
  const grid = document.getElementById("movies-grid");

  showLoading(grid);
  try {
    // Endpoint: /movie/popular
    const data = await getPopularMovies();
    renderCards(grid, data.results, "movie");
  } catch (error) {
    showError(grid, "Impossibile caricare i film. Verifica la tua API key.");
  }
};

document.addEventListener("DOMContentLoaded", init);
