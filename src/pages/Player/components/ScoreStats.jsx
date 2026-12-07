import { getImg } from "../../../components/FavoriteGame/GameCard";
import { formatGameClock } from "../../testGames";



const ScoreStats = ({game}) => {
  const home = game?.homeTeam;
  const away = game?.awayTeam;
  const temp = [1, 2, 3, 4, 5, 3, 4, 3, 4, 3, 2]

  if (!home || !away) return <p>Game score unavailable.</p>;

  const clock = formatGameClock(game.gameClock);
  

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
        {temp.map((t) => (
          <div className="stat-grid-box">
          </div>
        ))}
      </div>
    </div>
  )
}

export default ScoreStats;