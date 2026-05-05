import { useState, useEffect } from "react";
import { fetchGameBySlug, fetchGameScreenshots, normalizeGame } from "../services/rawgApi";

const useGameDetail = (slug) => {
  const [game, setGame] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const [raw, shots] = await Promise.all([
          fetchGameBySlug(slug),
          fetchGameScreenshots(slug),
        ]);

        if (!cancelled) {
          setGame(normalizeGame(raw));
          setScreenshots(shots);
        }
      } catch (err) {
        if (!cancelled) setError(err.message || "Gagal memuat detail game.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [slug]);

  return { game, screenshots, loading, error };
};

export default useGameDetail;
