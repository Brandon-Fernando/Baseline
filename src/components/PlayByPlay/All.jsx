import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import { getImg } from "../FavoriteGame/GameCard";
import "./PlayByPlayCard.css";

const All = ({
  play,
  formatTimeAgo,
  subtitles,
  formatGameClock,
  home,
  away,
}) => {

  return(
    <div className="all-card">
      <div className="all-team">
        <img src={getImg(play)} alt="Team" className="all-logo"/>
      </div>
      
      {play.personId && (
        <div className="all-headshot">
          <PlayerHeadshot playerId={play.personId} width={35}/>
        </div>
      )}

      <div className="all-desc">
        <span
            className="all-desc-main"
          >
            {(play.description ?? "")
              .replace(/\s*\([^)]*\)/g, "")
              .trim()}
          </span>

          {subtitles.has(play.actionNumber) && (
            <span className="pbp-desc-sub">
              {subtitles.get(play.actionNumber)}
            </span>
          )}
      </div>

      {/* SCORE / QTR  */}
      <div className="all-score">
        <div className="all-time">
          <span>Q{play.period}</span>

          <span>{formatGameClock(play.clock)}</span>
        </div>
        
        <div className="all-scores">
          <div className="pbp-logo-mini-wrapper">
            <img src={getImg(home)} alt="Home Team" className="pbp-mini-logo"/>
          </div>

          <span>{play.scoreHome} - {play.scoreAway}</span>
          
          <div className="pbp-logo-mini-wrapper">
            <img src={getImg(away)} alt="Away Team" className="pbp-mini-logo"/>
          </div>
        </div>
        
      </div>


      
    </div>
  )
}

export default All;