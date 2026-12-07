import { useLocation, useParams } from "react-router-dom";
import BioHeadshot from "./components/BioHeadshot";
import "./Player.css";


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
    </div>
  )
}

export default PlayerGame;