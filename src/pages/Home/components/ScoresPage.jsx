import { useEffect, useState } from "react";
import CalendarWeek from "./CalendarWeek";
import FavoriteGames from "./FavoriteGames";
import GameCard from "./GameCard";
import { getGameByDate } from "../../testGames";
import { fetchBoxScore } from "../../Game/data/gameData";

const scoreboardDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York",
});

const statusOrder = {
  2: 0, // Live
  1: 1, // Upcoming
  3: 2, // Final
};

const ScoresPage = () => {
  const [chosenDate, setChosenDate] = useState(() =>
    scoreboardDateFormatter.format(new Date())
  );
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const lastBoxScores = new Map();
    let timeoutId;

    setGames([]);
    setLoading(true);
    setError(null);

    async function refreshLiveGame(game) {
      if (Number(game.gameStatus) !== 2) {
        lastBoxScores.delete(game.gameId);
        return game;
      }

      try {
        const boxScore = await fetchBoxScore(game.gameId, signal);
        if (signal.aborted) return game;

        lastBoxScores.set(game.gameId, boxScore);
      } catch (error) {
        if (signal.aborted) return game;

        console.warn(`Could not refresh game ${game.gameId}`, error);
      }

      const boxScore = lastBoxScores.get(game.gameId);
      if (!boxScore) return game;

      return {
        ...game,
        gameStatus: boxScore.gameStatus ?? game.gameStatus,
        gameStatusText: boxScore.gameStatusText ?? game.gameStatusText,
        gameClock: boxScore.gameClock ?? game.gameClock,
        homeTeam: {
          ...game.homeTeam,
          score: boxScore.homeTeam.score,
        },
        awayTeam: {
          ...game.awayTeam,
          score: boxScore.awayTeam.score,
        },
      };
    }

    async function refreshGames() {
      try {
        const scoreboardGames = await getGameByDate(chosenDate);
        if (signal.aborted) return;

        const today = scoreboardDateFormatter.format(new Date());
        const updatedGames =
          chosenDate === today
            ? await Promise.all(scoreboardGames.map(refreshLiveGame))
            : scoreboardGames;

        if (signal.aborted) return;

        setGames(updatedGames);
        setError(null);
      } catch (error) {
        if (!signal.aborted) {
          setError(error instanceof Error ? error.message : "Could not load games.");
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);

          if (chosenDate === scoreboardDateFormatter.format(new Date())) {
            timeoutId = setTimeout(refreshGames, 15_000);
          }
        }
      }
    }

    refreshGames();

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [chosenDate]);

  const sortedGames = [...games].sort(
    (a, b) =>
      (statusOrder[a.gameStatus] ?? 3) - (statusOrder[b.gameStatus] ?? 3)
  );

  return (
    <div className="scores-page-container">
      <FavoriteGames />

      <CalendarWeek
        chosenDate={chosenDate}
        onDateChange={setChosenDate}
      />

      {loading && <p role="status">Loading games…</p>}
      {error && <p role="alert">{error}</p>}

      {sortedGames.length > 0 && (
        <div className="games-card-container">
          {sortedGames.map((game) => (
            <GameCard
              key={game.gameId}
              game={game}
              home={game.homeTeam}
              away={game.awayTeam}
              chosenDate={chosenDate}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ScoresPage;