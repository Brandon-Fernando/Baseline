import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import "./Roster.css"

const Roster = ({players}) => {

  console.log(players)
  return(
    <div className="roster-container">
      {players.map((player) => (
        <div
          key={player.playerId}
          className="roster-card-wrapper"
        >
          {/* PLAYER HEADSHOT */}
          <div className="roster-headshot">
            <PlayerHeadshot playerId={player.playerId} name={player.name} width={"100%"}/>
          </div>

          <div className="roster-player-info">
            <span>{player.jerseyNumber}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Roster;