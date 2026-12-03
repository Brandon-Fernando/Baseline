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

// import PlayerPosition from "../BoxScore/PlayerPosition";
// import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
// import "./Roster.css";
// import RosterPlayerStats from "./RosterPlayerStats";
// import { ROSTER_STAT_KEY } from "../../data/player";

// const RosterStats = ({ players }) => {
  

//   return (
//     <div className="roster-stats-container">
//       {/* SCROLL CONTAINER  */}
//       <div className="roster-scroll">
//         <div className="roster-rows">
//           {players.map((player) => (
//             <div className="roster-stat-wrapper" key={player.playerId}>
//               {/* HEADSHOT INFO  */}
//               <div className="roster-stat-headshot">
//                 <div className="player-headshot-wrapper">
//                   <div className="player-headshot">
//                     <PlayerHeadshot playerId={player.playerId} width={70} />
//                   </div>

//                   <div className="player-position">
//                     <PlayerPosition playerId={player.playerId} />
//                   </div>

//                   <div className="player-num">#{player.jerseyNumber}</div>
//                 </div>
//               </div>
              
//               {/* NAME / STATS  */}
//               <div className="roster-stat-body">
//                 <div className="roster-stat-name">{player.name}</div>

//                 <div className="roster-player-stats">
//                   {ROSTER_STAT_KEY.map((stat, index) => (
//                     <div className="player-stat-value" key={index}>
//                       <span className="stat-label">{stat.label}</span>
//                       <RosterPlayerStats playerId={player.playerId} keys={stat.key}/>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RosterStats;

import { useEffect, useState } from "react";
import PlayerPosition from "../BoxScore/PlayerPosition";
import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import { ROSTER_STAT_KEY } from "../../data/player";
import "./Roster.css";

async function getTeamPlayerAverages(teamId, season, signal) {
  const params = new URLSearchParams({
    LeagueID: "00",
    TeamID: String(teamId),
    Season: season,
    SeasonType: "Regular Season",
    MeasureType: "Base",
    PerMode: "PerGame",
    LastNGames: "0",
    Month: "0",
    OpponentTeamID: "0",
    Period: "0",
    PaceAdjust: "N",
    PlusMinus: "N",
    Rank: "N",
  });

  const response = await fetch(
    `/nba-stats/stats/leaguedashplayerstats?${params}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`NBA Stats returned HTTP ${response.status}`);
  }

  const data = await response.json();
  const stats = data.resultSets?.find(
    (set) => set.name === "LeagueDashPlayerStats",
  );

  console.log(data)

  if (!Array.isArray(stats?.headers) || !Array.isArray(stats?.rowSet)) {
    throw new Error("NBA Stats returned an unexpected response.");
  }

  return new Map(
    stats.rowSet.map((row) => {
      const player = Object.fromEntries(
        stats.headers.map((header, index) => [header, row[index]]),
      );

      return [String(player.PLAYER_ID), player];
    }),
  );
}

function formatStat(value, statKey) {
  if (value == null) return "—";
  if (statKey.endsWith("_PCT")) return `${(value * 100).toFixed(1)}%`;
  return Number(value).toFixed(1);
}

export default function RosterStats({
  players = [],
  teamId,
  season = "2026-27",
}) {
  const [result, setResult] = useState(null);
  const hasTeam = teamId != null && teamId !== "";
  const requestKey = `${teamId}:${season}`;

  useEffect(() => {
    if (!hasTeam) return;

    const controller = new AbortController();

    getTeamPlayerAverages(teamId, season, controller.signal)
      .then((statsByPlayerId) => {
        if (!controller.signal.aborted) {
          setResult({ requestKey, statsByPlayerId });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({ requestKey, error: error.message });
        }
      });

    return () => controller.abort();
  }, [hasTeam, teamId, season, requestKey]);

  const currentResult = result?.requestKey === requestKey ? result : null;

  const statsByPlayerId = currentResult?.statsByPlayerId;

  const sortedPlayers = [...players].sort((a, b) => {
    const aPoints = statsByPlayerId?.get(String(a.playerId))?.PTS ?? -Infinity;
    const bPoints = statsByPlayerId?.get(String(b.playerId))?.PTS ?? -Infinity;

    return aPoints === bPoints ? 0 : bPoints - aPoints;
  });
  return (
    <div className="roster-stats-container">
      {hasTeam && !currentResult && (
        <p role="status">Loading player averages…</p>
      )}
      {currentResult?.error && <p role="alert">{currentResult.error}</p>}

      <div className="roster-scroll">
        <div className="roster-rows">
          {sortedPlayers.map((player) => {
            const stats = currentResult?.statsByPlayerId?.get(
              String(player.playerId),
            );

            return (
              <div className="roster-stat-wrapper" key={player.playerId}>
                <div className="roster-stat-headshot">
                  <div className="player-headshot-wrapper">
                    <div className="player-headshot">
                      <PlayerHeadshot playerId={player.playerId} width={70} />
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
                    {ROSTER_STAT_KEY.map(({ key, label }) => (
                      <div className="player-stat-value" key={key}>
                        <span className="stat-label">{label}</span>
                        <span className="stat-val">
                          {formatStat(stats?.[key], key)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}