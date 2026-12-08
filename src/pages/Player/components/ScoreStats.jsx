import { getImg } from "../../../components/FavoriteGame/GameCard";
import { PLAYER_STAT_KEY } from "../../../data/player";
import { formatGameClock } from "../../testGames";



const ScoreStats = ({game, playerId}) => {
  const home = game?.homeTeam;
  const away = game?.awayTeam;
  const temp = [1, 2, 3, 4, 5, 3, 4, 3, 4, 3, 2]

  if (!home || !away) return <p>Game score unavailable.</p>;

  const clock = formatGameClock(game.gameClock);
  
  const player = [...(home.players ?? []), ...(away.players ?? [])].find(
    (entry) => String(entry.personId) === String(playerId)
  );
  
  

  return(
    <div className="score-stats-container">
      {/* SCORE  */}
      <div className={`player-game-score ${game.gameStatus !== 1 ? "live" : ""}`}>
        {/* HOME TEAM  */}
        <div className="team-info-wrapper">
          <div className="team-info">
            <img src={getImg(home)} alt="team" className="team"/>

            <span>{home.teamName}</span>
          </div>
          
          {game.gameStatus !== 1 && (
            <span className="game-card-score">{home.score}</span>
          )}
        </div>

        {/* TIME INFO  */}
        <div className="game-card-status">
          {game.gameStatus === 1 && (
            <span className="game-time-sched">{game.gameStatusText}</span>
          )}

          {(game.gameStatus === 2 || game.gameStatus === 3) && (
            <>
              <span className="card-subtitle">
                {game.gameStatusText}
              </span>

              {!game.gameStatusText.startsWith("End") && clock !== "0:00" &&(
                <span className="card-title">
                  {clock}
                </span>
              )}  
            </>
          )}
        </div>  
        
        {/* AWAY TEAM  */}
        <div className="team-info-wrapper">
          {game.gameStatus !== 1 && (
            <span className="game-card-score">{away.score}</span>
          )}

          <div className="team-info">
            <img src={getImg(away)} alt="team" className="team"/>

            <span>{away.teamName}</span>
          </div>
          
        </div>
      </div>



      {/* STATS  */}
      <div className="stats-grid">
        {PLAYER_STAT_KEY.map((stat, index) => (
          <div className="stat-grid-box" key={index}>
            <span className="stat-grid-title">{stat.label}</span>
            <span className="stat-grid-val">
              {stat.render
                ? stat.render(player.statistics ?? {})
                : player.statistics?.[stat.key] ?? "—"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ScoreStats;