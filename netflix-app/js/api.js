// api.js — Funzioni condivise per le chiamate TMDB

/**
 * Esegue una GET verso TMDB e restituisce i dati JSON.
 * @param {string} endpoint - es. "/trending/movie/day"
 * @param {object} params   - parametri extra (opzionali)
 * @returns {Promise<object>} dati JSON della risposta
 */
const fetchFromTMDB = async (endpoint, params = {}) => {
  const queryParams = new URLSearchParams({
    api_key: API_KEY,
    language: "it-IT",
    ...params,
  });

  const url = `${BASE_URL}${endpoint}?${queryParams}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Fetch fallita per ${endpoint}:`, error);
    throw error;
  }
};

// ── Endpoint specifici ────────────────────────────────────────────

const getTrendingMovies = (timeWindow = "day") =>
  fetchFromTMDB(`/trending/movie/${timeWindow}`);

const getTrendingSeries = (timeWindow = "day") =>
  fetchFromTMDB(`/trending/tv/${timeWindow}`);

const getPopularMovies = () => fetchFromTMDB("/movie/popular");

const getNowPlayingMovies = () => fetchFromTMDB("/movie/now_playing");

const getPopularSeries = () => fetchFromTMDB("/tv/popular");

const getOnAirSeries = () => fetchFromTMDB("/tv/on_the_air");

const getMovieDetail = (movieId) => fetchFromTMDB(`/movie/${movieId}`);

const getSeriesDetail = (tvId) => fetchFromTMDB(`/tv/${tvId}`);
