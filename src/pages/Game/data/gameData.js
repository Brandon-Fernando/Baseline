import { useEffect, useState } from "react";

export async function fetchBoxScore(gameId, signal) {
  const response = await fetch(
    `/nba-live/static/json/liveData/boxscore/boxscore_${gameId}.json`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Box score request failed: ${response.status}`);
  }

  const { game } = await response.json();

  if (game?.homeTeam?.score == null || game?.awayTeam?.score == null) {
    throw new Error("Box score is missing team scores.");
  }

  return game;
}

export function useGameBoxScore(gameId, enabled = true) {
  const [game, setGame] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled || !gameId) return;

    const controller = new AbortController();
    let timeoutId;

    async function refresh() {
      let isFinal = false;

      try {
        const nextGame = await fetchBoxScore(gameId, controller.signal);

        if (controller.signal.aborted) return;

        isFinal = Number(nextGame.gameStatus) === 3;
        setGame(nextGame);
        setError(null);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message || "Could not load this game.");
        }
      } finally {
        if (!controller.signal.aborted && !isFinal) {
          timeoutId = setTimeout(refresh, 15_000);
        }
      }
    }

    refresh();

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [gameId, enabled]);

  return { game, error };
}