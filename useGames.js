import { useState, useCallback, useEffect } from "react";
import { searchGames, fetchRecommended } from "../services/rawgApi";

const useGames = () => {
  const [games,        setGames]        = useState([]);
  const [recommended,  setRecommended]  = useState([]);
  const [loadingRec,   setLoadingRec]   = useState(true);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState(null);
  const [query,        setQuery]        = useState("");
  const [activeGenre,  setActiveGenre]  = useState("");
  const [page,         setPage]         = useState(1);
  const [hasNext,      setHasNext]      = useState(false);
  const [totalCount,   setTotalCount]   = useState(0);
  const [mode,         setMode]         = useState("recommend"); // "recommend" | "search" | "genre"

  // Load rekomendasi awal
  const loadRecommended = useCallback(async (genre = "") => {
    try {
      setLoadingRec(true);
      const data = await fetchRecommended(genre);
      setRecommended(data);
    } catch {
      setRecommended([]);
    } finally {
      setLoadingRec(false);
    }
  }, []);

  useEffect(() => { loadRecommended(""); }, [loadRecommended]);

  // Browse by genre (tanpa keyword)
  const browseGenre = useCallback(async (genre, p = 1) => {
    try {
      setLoading(true);
      setError(null);
      if (p === 1) setGames([]);
      const data = await searchGames("", genre, p);
      setGames((prev) => p === 1 ? data.results : [...prev, ...data.results]);
      setHasNext(data.hasNext);
      setTotalCount(data.count);
      setPage(p);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Search by keyword
  const search = useCallback(async (q, genre, p = 1) => {
    if (!q.trim()) return;
    try {
      setLoading(true);
      setError(null);
      if (p === 1) setGames([]);
      const data = await searchGames(q.trim(), genre, p);
      setGames((prev) => p === 1 ? data.results : [...prev, ...data.results]);
      setHasNext(data.hasNext);
      setTotalCount(data.count);
      setPage(p);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = useCallback((q) => {
    setQuery(q);
    setMode("search");
    search(q, activeGenre, 1);
  }, [search, activeGenre]);

  const handleGenreChange = useCallback((genre) => {
    setActiveGenre(genre);
    setQuery("");
    setError(null);
    if (genre === "") {
      setMode("recommend");
      setGames([]);
      loadRecommended("");
    } else {
      setMode("genre");
      loadRecommended(genre);
      browseGenre(genre, 1);
    }
  }, [browseGenre, loadRecommended]);

  const loadMore = useCallback(() => {
    if (mode === "search") search(query, activeGenre, page + 1);
    else if (mode === "genre") browseGenre(activeGenre, page + 1);
  }, [mode, search, browseGenre, query, activeGenre, page]);

  const clearSearch = useCallback(() => {
    setQuery("");
    setGames([]);
    setError(null);
    setHasNext(false);
    setTotalCount(0);
    setPage(1);
    setMode(activeGenre ? "genre" : "recommend");
    if (activeGenre) browseGenre(activeGenre, 1);
  }, [activeGenre, browseGenre]);

  return {
    games, recommended, loading, loadingRec, error,
    query, activeGenre, hasNext, totalCount, mode,
    handleSearch, handleGenreChange, loadMore, clearSearch,
  };
};

export default useGames;
