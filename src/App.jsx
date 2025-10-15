import { useEffect, useState } from "react";
import Trending from "./components/Trending";
import Recommended from "./components/Recommended";
import SearchBar from "./components/SearchBar";

export default function Movie() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;
  const [query, setQuery] = useState("");

  // Fetch movies or search results
  useEffect(() => {
    let url;

    if (query.trim()) {
      // When searching
      url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(
        query
      )}&page=1`;
    } else {
      // When not searching (infinite scroll)
      url = `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&page=${page}`;
    }

    setLoading(true);
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.results) {
          if (query.trim()) {
            setMovies(data.results); // Replace results when searching
          } else {
            setMovies((prev) => [...prev, ...data.results]); // Append when scrolling
            setHasMore(data.page < data.total_pages);
          }
        }
      })
      .catch((err) => console.error("Error fetching data:", err))
      .finally(() => setLoading(false));
  }, [apiKey, page, query]);

  // Infinite scroll logic (only when not searching)
  useEffect(() => {
    if (query.trim()) return;

    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
          document.documentElement.offsetHeight - 100 &&
        !loading &&
        hasMore
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore, query]);

  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8 pt-6">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {/* Trending Section */}
      {!query.trim() && <Trending movies={movies.slice(0, 5)} />}

      {/* Recommended / Search Results Section */}
      <div className="bg-[#10141E] px-4 sm:px-6 lg:px-8 py-8">
        <section className="max-w-7xl mx-auto mt-6 sm:mt-8">
          <h2 className="text-white text-2xl sm:text-3xl font-light mb-6">
            {query.trim() ? "Search Results" : "Recommended for you"}
          </h2>

          <Recommended movies={query.trim() ? movies : movies.slice(5)} />

          {loading && (
            <p className="text-white text-center mt-6">
              Loading more movies...
            </p>
          )}
        </section>
      </div>
    </>
  );
}
