/**
 * Home Page - Movie rows: Trending, Action, Drama, Search Results
 * Fetches from OMDb API; search updates grid dynamically
 */

import { useState, useEffect, useCallback } from 'react'
import { Navbar } from '../components/Navbar'
import { MovieRow } from '../components/MovieRow'
import { searchMovies } from '../services/api'

// Default search terms for each row (OMDb search by title/keyword)
const ROW_CONFIG = [
  { id: 'trending', title: 'Trending', term: 'batman' },
  { id: 'action', title: 'Action', term: 'action' },
  { id: 'drama', title: 'Drama', term: 'drama' },
]

export function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState(null)
  const [rows, setRows] = useState(
    ROW_CONFIG.map((r) => ({ ...r, movies: [], loading: true, error: null }))
  )

  // Fetch a single row's movies
  const fetchRow = useCallback(async (term) => {
    try {
      const data = await searchMovies(term)
      return data.Search || []
    } catch (e) {
      return { error: e.message || 'Failed to load movies.' }
    }
  }, [])

  // Load all category rows on mount
  useEffect(() => {
    let cancelled = false
    const run = async () => {
      const results = await Promise.all(
        ROW_CONFIG.map(async (config) => {
          const result = await fetchRow(config.term)
          if (cancelled) return { ...config, movies: [], loading: false, error: null }
          if (result.error) return { ...config, movies: [], loading: false, error: result.error }
          return { ...config, movies: result, loading: false, error: null }
        })
      )
      if (!cancelled) setRows(results)
    }
    run()
    return () => { cancelled = true }
  }, [fetchRow])

  // When user submits search (or types and we debounce), fetch search results
  const handleSearchSubmit = useCallback(async () => {
    const term = searchTerm.trim()
    if (!term) {
      setSearchResults([])
      setSearchError(null)
      return
    }
    setSearchLoading(true)
    setSearchError(null)
    try {
      const data = await searchMovies(term)
      setSearchResults(data.Search || [])
      if (data.Response === 'False' && data.Error) setSearchError(data.Error)
      else setSearchError(null)
    } catch (e) {
      setSearchError(e.message || 'Search failed.')
      setSearchResults([])
    } finally {
      setSearchLoading(false)
    }
  }, [searchTerm])

  // Debounced search on type (optional: update as user types after delay)
  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults([])
      setSearchError(null)
      return
    }
    const t = setTimeout(handleSearchSubmit, 400)
    return () => clearTimeout(t)
  }, [searchTerm, handleSearchSubmit])

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSearchSubmit={handleSearchSubmit}
      />

      <main className="pt-20 pb-12">
        {/* Search results row - only show when there is a search term */}
        {searchTerm.trim() && (
          <MovieRow
            title="Search Results"
            movies={searchResults}
            isLoading={searchLoading}
            error={searchError}
          />
        )}

        {/* Category rows */}
        {!searchTerm.trim() && rows.map((row) => (
          <MovieRow
            key={row.id}
            title={row.title}
            movies={row.movies}
            isLoading={row.loading}
            error={row.error}
          />
        ))}
      </main>
    </div>
  )
}
