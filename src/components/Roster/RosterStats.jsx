// import PlayerPosition from "../BoxScore/PlayerPosition";
// import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
// import "./Roster.css";
// const RosterStats = ({players}) => {
//   const temp = [1, 2, 3,2 ,1, 3, 4, 542,2, 3, 42, 43, 4523, 3, 4, 3,34, 4, 2, 4];

//   return(
//     <div className="roster-stats-container">
//       <div className="roster-scroll">
//         {players.map((player) => (
//           <div className="roster-stat-wrapper">
//             {/* HEADSHOT  */}
//             <div className="roster-stat-headshot">
//               <div className="player-headshot-wrapper">
//                 <div className="player-headshot">
//                   <PlayerHeadshot playerId={player.playerId} width={46}/>
//                 </div>

//                 <div className="player-position">
//                   <PlayerPosition playerId={player.playerId} />
//                 </div>
                

//                 <div className="player-num">
//                   #{player.jerseyNumber}
//                 </div>
//               </div>

              
//             </div>

//             {/* NAME  */}
//             <div className="roster-stat-name">
//                 <span>{player.name}</span>
//               </div>

//             <div className="roster-player-stats">
//               {temp.map((tem) => (
//                 <div className="player-stat-value">
//                   <span className="stat-label">PTS</span>
//                   <span className="stat-val">67</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default RosterStats;

import PlayerPosition from "../BoxScore/PlayerPosition";
import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import "./Roster.css";

const RosterStats = ({ players }) => {
  const temp = [
    1, 2, 3, 2, 1, 3, 4, 542, 2, 3,
    42, 43, 4523, 3, 4, 3, 34, 4, 2, 4,
  ];

  return (
    <div className="roster-stats-container">
      <div className="roster-scroll">
        <div className="roster-rows">
          {players.map((player) => (
            <div className="roster-stat-wrapper" key={player.playerId}>
              <div className="roster-stat-headshot">
                <div className="player-headshot-wrapper">
                  <div className="player-headshot">
                    <PlayerHeadshot playerId={player.playerId} width={46} />
                  </div>

                  <div className="player-position">
                    <PlayerPosition playerId={player.playerId} />
                  </div>

                  <div className="player-num">#{player.jerseyNumber}</div>
                </div>
              </div>

              <div className="roster-stat-body">
                <div className="roster-stat-name">{player.name}</div>

                <div className="roster-player-stats">
                  {temp.map((_, index) => (
                    <div className="player-stat-value" key={index}>
                      <span className="stat-label">PTS</span>
                      <span className="stat-val">67</span>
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

export default RosterStats;