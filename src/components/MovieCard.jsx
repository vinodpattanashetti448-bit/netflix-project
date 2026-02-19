/**
 * MovieCard - Single movie poster with title, year, hover effect
 * Responsive; scale + shadow on hover for Netflix-like feel
 */

export function MovieCard({ movie }) {
  const { Title, Year, Poster, imdbID } = movie
  const posterUrl = Poster && Poster !== 'N/A' ? Poster : 'https://via.placeholder.com/300x450/1f1f1f/666?text=No+Poster'

  return (
    <div
      className="group relative rounded overflow-hidden bg-netflix-black-light flex-shrink-0 w-[clamp(140px,20vw,200px)] transition-all duration-300 ease-out hover:scale-110 hover:z-10 hover:shadow-2xl hover:shadow-black/80"
      title={Title}
    >
      <div className="aspect-[2/3] relative">
        <img
          src={posterUrl}
          alt={Title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:brightness-110"
        />
      </div>
      <div className="p-2 bg-gradient-to-t from-black/90 to-transparent -mt-12 relative">
        <p className="text-white font-medium text-sm truncate" title={Title}>
          {Title}
        </p>
        <p className="text-gray-400 text-xs">{Year}</p>
      </div>
    </div>
  )
}
