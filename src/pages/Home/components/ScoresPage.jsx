import { useEffect, useState } from "react";
import CalendarWeek from "./CalendarWeek";
import FavoriteGames from "./FavoriteGames";
import GameCard from "./GameCard";
import { getGameByDate } from "../../testGames";
import { fetchBoxScore } from "../../Game/data/gameData";

function GameCardSkeleton() {
  return (
    <div className="game-card-container" aria-hidden="true">
      <div className="team-info">
        <span className="game-skeleton game-skeleton-logo" />
        <span className="game-skeleton game-skeleton-name" />
      </div>

      <div className="game-card-status">
        <span className="game-skeleton game-skeleton-time" />
        <span className="game-skeleton game-skeleton-label" />
      </div>

      <div className="team-info">
        <span className="game-skeleton game-skeleton-logo" />
        <span className="game-skeleton game-skeleton-name" />
      </div>
    </div>
  );
}

function ScoresPageSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="favorite-team-card scores-favorite-skeleton">
        <div className="team-sides">
          <span className="game-skeleton fav-team-logo" />
          <span className="game-skeleton game-skeleton-name fav-team-names" />
        </div>

        <div className="fav-card-time scheduled">
          <span className="game-skeleton game-skeleton-time" />
          <span className="game-skeleton game-skeleton-label" />
        </div>

        <div className="team-sides">
          <span className="game-skeleton fav-team-logo" />
          <span className="game-skeleton game-skeleton-name fav-team-names" />
        </div>
      </div>

      <div className="week-container">
        <div className="toggle-week-wrapper">
          <span className="game-skeleton toggle-week-btn" />
          <span className="game-skeleton game-skeleton-time" />
          <span className="game-skeleton toggle-week-btn" />
        </div>

        <div className="calendar-week-wrapper scores-calendar-skeleton">
          {Array.from({ length: 7 }, (_, day) => (
            <span key={day} className="game-skeleton scores-day-skeleton" />
          ))}
        </div>
      </div>

      <div className="games-card-container">
        {[0, 1, 2].map((slot) => (
          <GameCardSkeleton key={slot} />
        ))}
      </div>
    </div>
  );
}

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

  const [favoritesLoading, setFavoritesLoading] = useState(true);
  const [hasLoadedScores, setHasLoadedScores] = useState(false);

  const pageLoading = favoritesLoading || (!hasLoadedScores && loading);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const lastBoxScores = new Map();
    let timeoutId;

    setGames([]);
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
          setHasLoadedScores(true)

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

  function handleDateChange(nextDate) {
    if (nextDate === chosenDate) return;

    setLoading(true);
    setError(null);
    setChosenDate(nextDate);
  }

  return (
    <div className="scores-page-container" aria-busy={pageLoading}>
      {pageLoading && <ScoresPageSkeleton />}

      <div hidden={pageLoading}>
        <FavoriteGames onLoadingChange={setFavoritesLoading} />

        <CalendarWeek
          chosenDate={chosenDate}
          onDateChange={handleDateChange}
        />

        {error && <p role="alert">{error}</p>}

        {(loading || sortedGames.length > 0) && (
          <div className="games-card-container" aria-busy={loading}>
            {loading
              ? [0, 1, 2].map((slot) => <GameCardSkeleton key={slot} />)
              : sortedGames.map((game) => (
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
    </div>
  );
};

export default ScoresPage;