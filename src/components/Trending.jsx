import { Bookmark, Film } from "lucide-react";

export default function Trending({ movies = [] }) {
  return (
    <div className="bg-[#10141E] px-4 sm:px-6 lg:px-8 py-8">
      {/* Trending Section */}
      <section className="max-w-7xl mx-auto">
        <h2 className="text-white text-2xl sm:text-3xl font-light mb-6">
          Trending
        </h2>

        {/* Trending Grid - Larger Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {movies.slice(0, 3).map((movie) => (
            <div
              key={movie.id}
              className="relative group cursor-pointer rounded-lg overflow-hidden aspect-video bg-[#1A1F2E]"
            >
              {/* Movie Backdrop Image */}
              <img
                src={`https://image.tmdb.org/t/p/w500${
                  movie.backdrop_path || movie.poster_path
                }`}
                alt={movie.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
                }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Bookmark Button */}
              <button
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors duration-200 z-10"
                aria-label="Bookmark"
              >
                <Bookmark className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              </button>

              {/* Movie Info */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                {/* Metadata */}
                <div className="flex items-center gap-2 text-white/70 text-xs sm:text-sm mb-1.5 sm:mb-2">
                  <span>{movie.release_date?.split("-")[0]}</span>
                  <span className="w-1 h-1 rounded-full bg-white/50"></span>
                  <div className="flex items-center gap-1.5">
                    <Film className="w-3 h-3" />
                    <span>Movie</span>
                  </div>
                  <span className="w-1 h-1 rounded-full bg-white/50"></span>
                  <span>{movie.adult ? "18+" : "PG"}</span>
                </div>

                {/* Title */}
                <h3 className="text-white text-base sm:text-lg font-medium line-clamp-1">
                  {movie.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
