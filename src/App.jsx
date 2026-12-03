import { useState } from "react";
import SearchBar from "./components/SearchBar";
import StatusMessage from "./components/StatusMessage";
import MovieList from "./components/MovieList";
import useMovies from "./hooks/useMovies";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const { movies, loading, error } = useMovies(searchTerm);

  return (
    <div className="page">
      <header className="header">
        <a href="./" className="brand" aria-label="NOTFLIX home">
          NOTFLIX
        </a>
        <span>Movie Explorer</span>
      </header>
      <main>
        <section className="intro" aria-labelledby="page-title">
          <div className="intro-content">
            <p className="label">
              Questionable movies. Unquestionably good snacks.
            </p>
            <h1 id="page-title">Seriously unserious cinema.</h1>
            <p>Search for a movie and find something to watch next.</p>
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>
        </section>
        <section
          className="results"
          aria-labelledby="results-title"
          aria-busy={loading}
        >
          <div className="section-heading">
            <h2 id="results-title">
              {searchTerm.trim() ? (
                <>
                  Results for <span>“{searchTerm.trim()}”</span>
                </>
              ) : (
                "Featured picks"
              )}
            </h2>
            <span className="result-count" aria-live="polite">
              {!loading &&
                !error &&
                `${movies.length} ${movies.length === 1 ? "movie" : "movies"} shown`}
            </span>
          </div>
          <StatusMessage
            loading={loading}
            error={error}
            movieCount={movies.length}
          />
          {!loading && !error && <MovieList movies={movies} />}
        </section>
      </main>
      <footer>
        <span>NOTFLIX · Movie Explorer · Class project</span>
        <a href="https://www.omdbapi.com/" target="_blank" rel="noreferrer">
          Powered by OMDb
        </a>
      </footer>
    </div>
  );
}
