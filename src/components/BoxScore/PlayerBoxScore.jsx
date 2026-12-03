import { PLAYER_STAT_KEY } from "../../data/player";
import PlayerPosition from "./PlayerPosition";

export function PlayerHeadshot({ playerId, name, width }) {
  return (
    <img
      src={`https://cdn.nba.com/headshots/nba/latest/1040x760/${playerId}.png`}
      alt={name}
      width={width}
      style={{ objectFit: "cover" }}
    />
  );
}




const PlayerBoxScore = ({homeTeam, type}) => {

  
  const starters = (homeTeam?.players ?? []).filter(
    (player) => String(player.starter) === "1"
  );
  
  const bench = (homeTeam?.players ?? []).filter(
    (player) => String(player.starter) === "0"
  )

  const players = type === "starters" ? starters : bench;


  return (
    // <div className="player-box-score">
    //   <div className="player-scores-scroll">
    //     {players.map((player) => (
    //       <div className="player-stats-wrapper" key={player}>
    //         <div className="player-headshot-name">
    //           <div className="player-headshot-wrapper">
    //             <div className="player-headshot">
    //               <PlayerHeadshot playerId={player.personId} width={46}/>
    //             </div>

    //             <div className="player-position">
    //               <PlayerPosition playerId={player.personId} />
    //             </div>
                

    //             <div className="player-num">
    //               #{player.jerseyNum}
    //             </div>
    //           </div>
              
    //           <span className="player-name">{player.nameI}</span>
    //         </div>

    //         <div className="player-stats">
    //           {PLAYER_STAT_KEY.map((stat, index) => (
    //             <div className="player-stat-value" key={index}>
    //               <span className="stat-label">{stat.label}</span>
    //               <span className="stat-val">
    //                 {stat.render
    //                   ? stat.render(player.statistics ?? {})
    //                   : player.statistics?.[stat.key] ?? "—"}
    //               </span>
    //             </div>
    //           ))}
    //         </div>

    //         <hr className="line-divide"/>
    //       </div>
    //     ))}
    //   </div>
    // </div>
    <div className="roster-stats-container">
      <div className="roster-scroll">
        <div className="roster-rows">
          {players.map((player) => (
            <div className="roster-stat-wrapper" key={player}>
              <div className="roster-stat-headshot">
                <div className="player-headshot-wrapper">
                  <div className="player-headshot">
                    <PlayerHeadshot playerId={player.personId} width={70}/>
                  </div>
                  <div className="player-position">
                    <PlayerPosition playerId={player.personId}/>
                  </div>
                  <div className="player-num">#{player.jerseyNumber}</div>
                </div>
              </div>
            
              <div className="roster-stat-body">
                <div className="roster-stat-name">{player.name}</div>
                <div className="roster-player-stats">
                  {PLAYER_STAT_KEY.map((stat, index) => (
                    <div className="player-stat-value" key={index}>
                      <span className="stat-label">{stat.label}</span>
                      <span className="stat-val">
                        {stat.render
                        ? stat.render(player.statistics ?? {})
                        : player.statistics?.[stat.key] ?? "—"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayerBoxScore;