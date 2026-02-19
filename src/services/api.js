/**
 * OMDb API service - handles all movie data fetching
 * Base URL: https://www.omdbapi.com/
 */

const API_BASE = 'https://www.omdbapi.com'
const API_KEY = '147470b'

/**
 * Build query string from params object
 */
function buildQuery(params) {
  const searchParams = new URLSearchParams({ apikey: API_KEY, ...params })
  return `${API_BASE}/?${searchParams.toString()}`
}

/**
 * Search movies by term
 * @param {string} searchTerm - Search query
 * @returns {Promise<{ Search: Array, totalResults: string, Response: string }>}
 */
export async function searchMovies(searchTerm) {
  if (!searchTerm?.trim()) {
    return { Search: [], totalResults: '0', Response: 'True' }
  }
  const url = buildQuery({ s: searchTerm.trim() })
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch movies')
  const data = await res.json()
  if (data.Response === 'False') {
    return { Search: [], totalResults: '0', Response: 'False', Error: data.Error }
  }
  return data
}

/**
 * Get movie details by IMDB ID (optional, for future use)
 * @param {string} imdbId - IMDB ID (e.g. tt0372784)
 */
export async function getMovieById(imdbId) {
  const url = buildQuery({ i: imdbId })
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch movie details')
  return res.json()
}
