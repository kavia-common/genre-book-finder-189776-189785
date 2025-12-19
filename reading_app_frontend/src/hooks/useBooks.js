import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const API_BASE = process.env.REACT_APP_API_BASE || "https://openlibrary.org";

/**
 * PUBLIC_INTERFACE
 * useBooks - React hook to fetch Open Library books by subject/genre with pagination support.
 */

// PUBLIC_INTERFACE
export const SUBJECT_SLUGS = {
  fiction: "fiction",
  mystery: "mystery",
  fantasy: "fantasy",
  science: "science",
  history: "history",
  romance: "romance",
  thriller: "thriller",
  "young adult": "young_adult",
  nonfiction: "nonfiction",
};

const PAGE_SIZE = 20;

/**
 * Fetches subject page from Open Library.
 */
async function fetchSubjectPage(subjectSlug, offset = 0, limit = PAGE_SIZE) {
  const url = `${API_BASE}/subjects/${encodeURIComponent(subjectSlug)}.json?limit=${limit}&offset=${offset}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Open Library error (${res.status})`);
  }
  return res.json();
}

/**
 * Attempts to fetch additional work details from Open Library Works API.
 * Safe to fail silently; returns {} on error.
 */
export async function fetchWorkDetails(workKey) {
  if (!workKey) return {};
  const trimmed = workKey.replace(/^\/works\//, "");
  try {
    const res = await fetch(`${API_BASE}/works/${trimmed}.json`);
    if (!res.ok) return {};
    const data = await res.json();
    return data || {};
  } catch {
    return {};
  }
}

/**
 * Utility to build cover URL for a given cover id.
 */
// PUBLIC_INTERFACE
export function coverUrl(coverId, size = "M") {
  if (!coverId) return null;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

/**
 * PUBLIC_INTERFACE
 * Hook to manage fetching and paging through subject books.
 */
export function useBooks(initialGenre = "fiction") {
  const [genre, setGenre] = useState(initialGenre);
  const [items, setItems] = useState([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);

  const controllerRef = useRef(null);

  const subjectSlug = useMemo(() => {
    const key = (genre || "").toLowerCase();
    return SUBJECT_SLUGS[key] || key || "fiction";
  }, [genre]);

  const load = useCallback(
    async (reset = true) => {
      if (!subjectSlug) return;
      if (controllerRef.current) controllerRef.current.abort();
      controllerRef.current = new AbortController();

      setLoading(true);
      setError("");
      try {
        const nextOffset = reset ? 0 : offset;
        const data = await fetchSubjectPage(subjectSlug, nextOffset, PAGE_SIZE);
        const works = Array.isArray(data?.works) ? data.works : [];
        const totalWorks = Number.isFinite(data?.work_count) ? data.work_count : works.length;

        if (reset) {
          setItems(works);
          setOffset(PAGE_SIZE);
        } else {
          setItems((prev) => [...prev, ...works]);
          setOffset((prev) => prev + PAGE_SIZE);
        }
        setTotal(totalWorks);
        setHasMore(nextOffset + PAGE_SIZE < totalWorks);
      } catch (e) {
        setError("We couldn't load books right now. Please try a different genre or retry.");
      } finally {
        setLoading(false);
      }
    },
    [subjectSlug, offset]
  );

  useEffect(() => {
    // Auto-fetch on genre change for a smoother UX
    load(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectSlug]);

  const loadMore = useCallback(() => load(false), [load]);

  return {
    genre,
    setGenre,
    subjectSlug,
    items,
    loading,
    error,
    load,
    loadMore,
    hasMore,
    total,
  };
}
