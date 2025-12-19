import React, { useMemo, useState } from "react";
import "./styles.css";
import Header from "./components/Header";
import GenreSelect from "./components/GenreSelect";
import BookGrid from "./components/BookGrid";
import BookModal from "./components/BookModal";
import { useBooks } from "./hooks/useBooks";

/**
 * PUBLIC_INTERFACE
 * App - Main Reading App component with Rainbow Burst theme.
 * Allows selecting a genre, fetching from Open Library and viewing details.
 */
function App() {
  const { genre, setGenre, items, loading, error, loadMore, hasMore, total, subjectSlug } =
    useBooks("Fiction");
  const [active, setActive] = useState(null);

  const infoText = useMemo(() => {
    if (loading) return "Loading books...";
    if (error) return error;
    if (!items.length) return "No books found.";
    return `${items.length} of ${total || items.length} books for “${subjectSlug}”`;
  }, [loading, error, items.length, total, subjectSlug]);

  return (
    <div>
      <Header />
      <div className="header" aria-hidden="true" style={{ borderBottom: "none", background: "transparent" }}>
        <div className="header-inner" style={{ paddingTop: 8 }}>
          <GenreSelect value={genre} onChange={setGenre} />
          <div className="subtitle" aria-live="polite">{infoText}</div>
        </div>
      </div>

      <main className="container">
        {error ? (
          <div className="status error" role="alert">
            ⚠ {error}
          </div>
        ) : loading && !items.length ? (
          <div className="status" role="status" aria-live="polite">
            ⏳ Loading books...
          </div>
        ) : null}

        <BookGrid items={items} onOpen={setActive} />

        <div className="pagination">
          <button
            className="button link"
            onClick={loadMore}
            disabled={!hasMore || loading}
            aria-disabled={!hasMore || loading}
            aria-label="Load more books"
            title="Load more"
          >
            {loading ? "Loading..." : hasMore ? "Load more" : "No more"}
          </button>
        </div>
      </main>

      {active && <BookModal book={active} onClose={() => setActive(null)} />}
    </div>
  );
}

export default App;
