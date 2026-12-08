import { useMemo, useState } from "react";
import Substitution from "../../../components/PlayByPlay/Substitution";
import { buildPlaySubtitles } from "../../../components/PlayByPlay/PlayByPlayCard";
import { formatGameClock } from "../../testGames";
import All from "../../../components/PlayByPlay/All";



function formatTimeAgo(timeActual, now = Date.now()) {
  const timestamp = Date.parse(timeActual);
  if (!Number.isFinite(timestamp)) return "";

  const minutes = Math.max(0, Math.floor((now - timestamp) / 60_000));

  if (minutes === 0) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} hr ago`;

  const days = Math.floor(minutes / 1440);
  return `${days} ${days === 1 ? "day" : "days"} ago`;
}

const PlayerPBP = ({actions, playerId, home, away}) => {
  // const [playerActions, setPlayerActions] = useState([])
  // console.log(actions)

  const playerActions = actions.filter(
    (play) => playerId != null && String(play.personId) === String(playerId)
  )

  console.log(playerActions)
  const subtitles = useMemo(() => buildPlaySubtitles(playerActions), [playerActions]);
  

  return(
    <div className="player-pbp-wrapper">
      <span className="shot-chart-title">Plays</span>

      <div className="pbp-cards">
        {playerActions.map((action) => (
          action.actionType !== "substitution" && (
            <All 
              play={action}
              formatTimeAgo={formatTimeAgo}
              subtitles={subtitles}
              formatGameClock={formatGameClock}
              home={home}
              away={away}
            />
          )
        ))}
      </div>
    </div>
  )
}

export default PlayerPBP;