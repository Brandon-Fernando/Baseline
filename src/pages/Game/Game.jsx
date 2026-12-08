// // import { useEffect, useState } from "react";
// // import { useParams } from "react-router-dom";
// // import Score from "./components/Score";
// // import ToggleBar from "./components/ToggleBar";
// // import TeamBoxScore from "./components/TeamBoxScore";
// // import "./Game.css";

// import { useParams } from "react-router-dom";
// import Pregame from "./Pregame";
// import GameContent from "./GameContent";
// import { useLocation } from "react-router-dom";

// // function Game() {
// //   const { gameId } = useParams();

// //   return <GameContent key={gameId} gameId={gameId} />;
// // }

// // function GameContent({ gameId }) {
// //   const [game, setGame] = useState(null);
// //   const [selectedOption, setOption] = useState(null);
// //   const [error, setError] = useState(null);

// //   // const activeOption = selectedOption ?? game.homeTeam.teamName;

// //   useEffect(() => {
// //     const controller = new AbortController();

// //     async function loadGame() {
// //       try {
// //         const response = await fetch(
// //           `/nba-live/static/json/liveData/boxscore/boxscore_${gameId}.json`,
// //           { signal: controller.signal }
// //         );

// //         if (!response.ok) {
// //           throw new Error(`HTTP error: ${response.status}`);
// //         }

// //         const data = await response.json();

// //         if (!data.game?.homeTeam || !data.game?.awayTeam) {
// //           throw new Error("The response is missing game data.");
// //         }

// //         setGame(data.game);
// //       } catch (error) {
// //         if (!controller.signal.aborted) {
// //           console.error(error);
// //           setError("Could not load this game.");
// //         }
// //       }
// //     }

// //     loadGame();

// //     return () => controller.abort();
// //   }, [gameId]);

// //   if (error) return <p role="alert">{error}</p>;
// //   if (!game) return null;

// //   const homeTeam = game.homeTeam.teamName;
// //   const awayTeam = game.awayTeam.teamName;
  
// //   const options = [homeTeam, awayTeam, "Play By Play", "Team Comparison"];
// //   const activeOption = selectedOption ?? homeTeam;

// //   return (
// //     <div className="game-container">
// //       <Score />

// //       <ToggleBar
// //         option={selectedOption ?? options[0]}
// //         options={options}
// //         setOption={setOption}
// //       />

// //       {activeOption === homeTeam && (
// //         <TeamBoxScore game={game} team={game.homeTeam}/>
// //       )}

// //       {activeOption === awayTeam && (
// //         <TeamBoxScore game={game} team={game.awayTeam}/>
// //       )}


// //     </div>
// //   );
// // }

// // export default Game;

// // const Game = () => {
// //   const { matchup, gameStatus } = useParams();
// //   const match = /^([a-z]{3})-vs-([a-z]{3})-(\d+)$/i.exec(matchup ?? "");

// //   if (!match) return <p>Invalid game URL.</p>;

// //   const [, awayCode, homeCode, gameId] = match;

// //   if(gameStatus === "1"){
// //     return <Pregame 
// //       awayAbv={awayCode}
// //       homeAbv={homeCode}
// //     />
// //   }

// //   return <GameContent 
// //     gameId={gameId}
// //   />
// // }

// // export default Game;

// const Game = () => {
//   const { matchup } = useParams();
//   const match = /^([a-z]{3})-vs-([a-z]{3})-(\d+)$/i.exec(matchup ?? "");

//   if (!match) return <p>Invalid game URL.</p>;

//   const [, awayCode, homeCode, gameId] = match;

//   return (
//     <GameDetails
//       key={gameId}
//       gameId={gameId}
//       awayCode={awayCode}
//       homeCode={homeCode}
//     />
//   );
// };

// const GameDetails = ({ gameId, awayCode, homeCode }) => {
//   const { state } = useLocation();
//   const { game, error } = usePollingGame(gameId, state?.game);

//   if (!game) {
//     return <p>{error || "Loading game…"}</p>;
//   }

//   if (game.gameStatus === 1) {
//     return <Pregame awayAbv={awayCode} homeAbv={homeCode} />;
//   }

//   return <GameContent gameId={gameId} game={game} />;
// };

// export default Game;









// import { useEffect, useState } from "react";
// import { useLocation, useParams } from "react-router-dom";
// import Pregame from "./Pregame";
// import GameContent from "./GameContent";
// import { getGameByDate } from "../testGames";
// // import { getGameById } from "../../testGames";

// function usePollingGame(gameId, initialGame, date) {
//   const [game, setGame] = useState(() =>
//     String(initialGame?.gameId) === gameId ? initialGame : null
//   );
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     let ignore = false;
//     let timeoutId;

//     async function refreshGame() {
//       try {
//         const games = await getGameByDate(date);
//         const nextGame = games.find((game) => String(game.gameId) === gameId);

//         if (!nextGame) {
//           throw new Error("Game not found.");
//         }

//         if (!ignore) {
//           setGame(nextGame);
//           setError(null);
//         }
//       } catch (err) {
//         if (!ignore) {
//           setError(err instanceof Error ? err.message : "Could not load game.");
//         }
//       } finally {
//         if (!ignore) {
//           timeoutId = setTimeout(refreshGame, 15_000);
//         }
//       }
//     }

//     refreshGame();

//     return () => {
//       ignore = true;
//       clearTimeout(timeoutId);
//     };
//   }, [gameId]);


//   return { game, error };
// }

// function GameDetails({ gameId, awayCode, homeCode, initialGame, date }) {
//   const { game, error } = usePollingGame(gameId, initialGame, date);

//   if (!game) {
//     return <p>{error ?? "Loading game…"}</p>;
//   }

//   if (Number(game.gameStatus) === 1) {
//     return <Pregame awayAbv={awayCode} homeAbv={homeCode} game={game}/>;
//   }

//   return <GameContent gameId={gameId} game={game} />;
// }

// export default function Game() {
//   const { matchup } = useParams();
//   const { state, search } = useLocation();
//   const date = new URLSearchParams(search).get("date");

  

//   const match = /^([a-z]{3})-vs-([a-z]{3})-(\d+)$/i.exec(matchup ?? "");

//   if (!match) {
//     return <p>Invalid game URL.</p>;
//   }

//   const [, awayCode, homeCode, gameId] = match;

//   return (
//     <GameDetails
//       key={gameId}
//       gameId={gameId}
//       awayCode={awayCode}
//       homeCode={homeCode}
//       initialGame={state?.game}
//       date={date}
//     />
//   );
// }



import { useEffect, useState } from "react";
import {
  Outlet,
  useLocation,
  useOutletContext,
  useParams,
} from "react-router-dom";
import { getGameByDate } from "../testGames";
import { useGameBoxScore } from "./data/gameData";

export function useCurrentGame() {
  return useOutletContext();
}

function GameData({ gameId, awayCode, homeCode, initialGame, date, status }) {
  const [summary, setSummary] = useState(initialGame);
  const [summaryError, setSummaryError] = useState(null);

  const currentStatus = Number(summary?.gameStatus ?? status);
  const needsScoreboard = Boolean(date) && currentStatus === 1;

  useEffect(() => {
    if (!needsScoreboard) return;

    let ignore = false;
    let timeoutId;

    async function refreshPregame() {
      let gameStarted = false;

      try {
        const games = await getGameByDate(date);
        if (ignore) return;

        const nextGame = games.find((game) => String(game.gameId) === gameId);
        if (!nextGame) throw new Error("Game not found.");

        gameStarted = Number(nextGame.gameStatus) !== 1;
        setSummary(nextGame);
        setSummaryError(null);
      } catch (error) {
        if (!ignore) {
          setSummaryError(error.message || "Could not load this game.");
        }
      } finally {
        if (!ignore && !gameStarted) {
          timeoutId = setTimeout(refreshPregame, 15_000);
        }
      }
    }

    refreshPregame();

    return () => {
      ignore = true;
      clearTimeout(timeoutId);
    };
  }, [date, gameId, needsScoreboard]);

  const { game, error } = useGameBoxScore(gameId, !needsScoreboard);

  return (
    <Outlet
      context={{
        gameId,
        awayCode,
        homeCode,
        date,
        game,
        summary,
        isPregame: needsScoreboard,
        error: needsScoreboard ? summaryError : error,
      }}
    />
  );
}

export default function Game() {
  const { matchup, status } = useParams();
  const { state, search } = useLocation();
  const date = new URLSearchParams(search).get("date");
  const match = /^([a-z]{3})-vs-([a-z]{3})-(\d+)$/i.exec(matchup ?? "");

  if (!match) return <p>Invalid game URL.</p>;

  const [, awayCode, homeCode, gameId] = match;
  const initialGame =
    String(state?.game?.gameId) === gameId ? state.game : null;

  return (
    <GameData
      key={`${gameId}:${date ?? ""}`}
      gameId={gameId}
      awayCode={awayCode}
      homeCode={homeCode}
      initialGame={initialGame}
      date={date}
      status={status}
    />
  );
}