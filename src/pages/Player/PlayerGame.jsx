import { useLocation, useParams } from "react-router-dom";
import BioHeadshot from "./components/BioHeadshot";
import "./Player.css";
import ScoreStats from "./components/ScoreStats";


const PlayerGame = () => {
  const { playerId } = useParams();
  const { state } = useLocation();
  const game = state?.game;

  console.log("asdfasdf", game)

  return(
    <div className="player-game-container">
      {/* PLAYER HEADSHOT BIO  */}
      <div className="player-headshot-bio">
        <BioHeadshot playerId={playerId}/>
      </div>

      {/* GAME SCORE / PLAYER STATS  */}
      <div className="player-score-stats">
        <ScoreStats game={game}/>
      </div>
    </div>
  )
}

export default PlayerGame;