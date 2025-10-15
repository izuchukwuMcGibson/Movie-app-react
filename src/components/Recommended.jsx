import { Bookmark, Film } from "lucide-react";

export default function Recommended({ movies = [] }) {
  // Handle no movie results (especially during search)
  if (!movies.length) {
    return (
      <div className="text-center text-white/60 mt-10">
        <p>No movies found 🔍</p>
      </div>
    );
  }

  return (
    <section>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="relative group cursor-pointer rounded-lg overflow-hidden bg-[#1A1F2E]"
          >
            {/* Movie Poster */}
            <div className="relative aspect-[2/3]">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={movie.title || "Untitled"}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* Bookmark Button */}
              <button
                className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors duration-200 z-10"
                aria-label="Bookmark"
              >
                <Bookmark className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
              </button>
            </div>

            {/* Movie Info */}
            <div className="p-2 sm:p-3">
              {/* Metadata */}
              <div className="flex items-center gap-1.5 text-white/60 text-xs mb-1">
                <span>{movie.release_date?.split("-")[0] || "N/A"}</span>
                <span className="w-0.5 h-0.5 rounded-full bg-white/50"></span>
                <div className="flex items-center gap-1">
                  <Film className="w-2.5 h-2.5" />
                  <span>Movie</span>
                </div>
                <span className="w-0.5 h-0.5 rounded-full bg-white/50"></span>
                <span>{movie.adult ? "18+" : "PG"}</span>
              </div>

              {/* Title */}
              <h3 className="text-white text-sm sm:text-base font-medium line-clamp-2">
                {movie.title || "Untitled Movie"}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
