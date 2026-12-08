import { PLAYER_STAT_KEY } from "../../data/player";
import { getGradient } from "../../pages/testGames";
import PlayerPosition from "./PlayerPosition";
import { Link, useLocation } from "react-router-dom";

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




const PlayerBoxScore = ({ homeTeam, type}) => {
  const { pathname, search } = useLocation();
  
  const starters = (homeTeam?.players ?? []).filter(
    (player) => String(player.starter) === "1"
  );
  
  const bench = (homeTeam?.players ?? []).filter(
    (player) => String(player.starter) === "0"
  )

  const players = type === "starters" ? starters : bench;
  console.log(players)

  const gradient = getGradient(homeTeam)

  return (
    <div className="roster-stats-container">
      <div className="roster-scroll">
        <div className="roster-rows">
          {players.map((player) => (
            <Link
              className="roster-stat-wrapper"
              key={player.personId}
              to={`${pathname.replace(/\/$/, "")}/player/${player.personId}${search}`}
            >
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
                <div className="roster-stat-name">
                  {player.name}
                  {player.oncourt === "1" && (
                    <div 
                      className="on-court"
                      style={{  "--home-color": gradient}}
                    />
                  )}
                </div>
                {/* <div className="roster-stat-name">{player.name}</div> */}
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
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayerBoxScore;