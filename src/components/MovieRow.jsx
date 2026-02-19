/**
 * MovieRow - Horizontal scrolling row of MovieCards (Netflix-style)
 */

import { MovieCard } from './MovieCard'
import { LoadingSpinner } from './LoadingSpinner'

export function MovieRow({ title, movies, isLoading, error }) {
  if (error) {
    return (
      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4 px-4 md:px-8">{title}</h2>
        <div className="px-4 md:px-8 py-8 bg-netflix-black-light/50 rounded text-red-400 text-center">
          {error}
        </div>
      </section>
    )
  }

  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-white mb-4 px-4 md:px-8">{title}</h2>
      {isLoading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto overflow-y-hidden pb-4 px-4 md:px-8 scrollbar-hide scroll-smooth">
          {movies?.length
            ? movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)
            : (
                <p className="text-gray-500 py-8">No movies found.</p>
              )}
        </div>
      )}
    </section>
  )
}
