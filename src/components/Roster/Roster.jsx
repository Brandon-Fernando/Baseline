import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import "./Roster.css"

const Roster = ({players}) => {

  // console.log(players)
  return(
    <div className="roster-container">
      {players.map((player, index) => {
        const [feet, inches] = player.height.split("-");

        return(
          <div
            key={player.playerId}
            className={`roster-card-wrapper ${index % 2 === 1 ? "reverse" : ""}`}
          >
            {/* PLAYER HEADSHOT */}
            <div className="roster-headshot">
              <PlayerHeadshot playerId={player.playerId} name={player.name} width={"100%"}/>
            </div>

            <div className="roster-player-info">
              <span className="roster-number">{player.jerseyNumber}</span>

              <div className="roster-name-weight">
                <span className="roster-name">{player.name}</span>

                <div className="roster-height-weight">
                  <span>{feet}'{inches}"</span>

                  <span>{player.weight} lbs</span>
                </div>
              </div>
            </div>
          </div>
        )
     
      })}
    </div>
  )
}

export default Roster;