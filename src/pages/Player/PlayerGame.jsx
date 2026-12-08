// import { useLocation, useParams } from "react-router-dom";
// import BioHeadshot from "./components/BioHeadshot";
// import "./Player.css";
// import ScoreStats from "./components/ScoreStats";


// const PlayerGame = () => {
//   const { playerId } = useParams();
//   const { state } = useLocation();
//   const game = state?.game;

//   console.log("asdfasdf", game)

//   return(
//     <div className="player-game-container">
//       {/* PLAYER HEADSHOT BIO  */}
//       <div className="player-headshot-bio">
//         <BioHeadshot playerId={playerId}/>
//       </div>

//       {/* GAME SCORE / PLAYER STATS  */}
//       <div className="player-score-stats">
//         <ScoreStats game={game} playerId={playerId}/>
//       </div>

//       {/* SHOT CHART  */}
//     </div>
//   )
// }

// export default PlayerGame;






// import { useEffect, useState } from "react";
// import { useLocation, useParams } from "react-router-dom";
// import BioHeadshot from "./components/BioHeadshot";
// import ScoreStats from "./components/ScoreStats";
// import ShotChart, { getGameActions } from "./components/ShotChart";
// import "./Player.css";

// export default function PlayerGame() {
//   const { playerId } = useParams();
//   const { state } = useLocation();
//   const game = state?.game;
//   const gameId = game?.gameId;

//   const [playByPlay, setPlayByPlay] = useState(null);

//   useEffect(() => {
//     if (!gameId) return;

//     const controller = new AbortController();

//     async function loadPlayByPlay() {
//       try {
//         const actions = await getGameActions(gameId, controller.signal);
//         if (!controller.signal.aborted) {
//           setPlayByPlay({ gameId, actions });
//         }
//       } catch (error) {
//         if (!controller.signal.aborted) {
//           setPlayByPlay({ gameId, error: error.message });
//         }
//       }
//     }

//     loadPlayByPlay();
//     return () => controller.abort();
//   }, [gameId]);

//   const current = playByPlay?.gameId === gameId ? playByPlay : null;

//   return (
//     <div className="player-game-container">
//       <div className="player-headshot-bio">
//         <BioHeadshot playerId={playerId} type="Game"/>
//       </div>

//       <div className="player-score-stats">
//         {game && <ScoreStats game={game} playerId={playerId} />}
//       </div>

//       <div className="player-shot-chart">
//         {current?.actions ? (
//           <ShotChart
//             key={`${gameId}-${playerId}`}
//             actions={current.actions}
//             playerId={playerId}
//           />
//         ) : (
//           <p role="status">
//             {current?.error ??
//               (gameId ? "Loading shots…" : "Select a game to view its shots.")}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCurrentGame } from "../Game/Game"; // Adjust to your Game.jsx location.
import BioHeadshot from "./components/BioHeadshot";
import ScoreStats from "./components/ScoreStats";
import ShotChart, { getGameActions } from "./components/ShotChart";
import "./Player.css";
import { motion } from "framer-motion";
import { staggerContainer, staggerChildren } from "../../animations/animations";
import PlayerPBP from "./components/PlayerPBP";

export default function PlayerGame() {
  const { playerId } = useParams();
  const { gameId, game, isPregame, error } = useCurrentGame();
  const [playByPlay, setPlayByPlay] = useState(null);

  useEffect(() => {
    if (isPregame) return;

    const controller = new AbortController();

    async function loadPlayByPlay() {
      try {
        const actions = await getGameActions(gameId, controller.signal);

        if (!controller.signal.aborted) {
          setPlayByPlay({ gameId, actions });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setPlayByPlay({
            gameId,
            error: error.message || "Could not load shots.",
          });
        }
      }
    }

    loadPlayByPlay();

    return () => controller.abort();
  }, [gameId, isPregame]);

  const current = playByPlay?.gameId === gameId ? playByPlay : null;

  console.log(game)

  return (
    <motion.div 
      className="player-game-container"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={staggerChildren} className="player-headshot-bio">
        <BioHeadshot playerId={playerId} type="Game" />
      </motion.div>

      <motion.div variants={staggerChildren} className="player-score-stats">
        {game && <ScoreStats game={game} playerId={playerId} />}
        {game && error && <p role="status">Couldn’t refresh stats. Retrying…</p>}
        {!game && error && <p role="alert">{error}</p>}
        {!game && !error && (
          <p role="status">
            {isPregame ? "Player stats will appear at tipoff." : "Loading stats…"}
          </p>
        )}
      </motion.div>

      <motion.div variants={staggerChildren} className="player-shot-chart">
        {current?.actions ? (
          <ShotChart
            key={`${gameId}-${playerId}`}
            actions={current.actions}
            playerId={playerId}
          />
        ) : (
          <p role="status">
            {current?.error ??
              (isPregame ? "Shots will appear after tipoff." : "Loading shots…")}
          </p>
        )}
      </motion.div>

      <motion.div variants={staggerChildren} className="player-game-pbp">
        {current && <PlayerPBP actions={current.actions} playerId={playerId} home={game.homeTeam} away={game.awayTeam}/>}
      </motion.div>
    </motion.div>
  );
}