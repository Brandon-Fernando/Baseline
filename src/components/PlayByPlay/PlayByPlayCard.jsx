import { getImg } from "../FavoriteGame/GameCard";
import "./PlayByPlayCard.css"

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


const PlayByPlayCard = ({plays, home, away}) => {

  return(
    <div className="pbp-cards">
      {plays.map((play) => (
        <div className="pbp-card">
          {/* POSTED ON  */}
          <span className="posted-on">{formatTimeAgo(play.timeActual)}</span>

          {/* IMAGE / DESCRIPTION  */}
          <div className="pbp-description-wrapper">
            <div className="pbp-img">

            </div>

            <div className="pbp-desc">
              <span 
                className="pbp-desc-main"
              >
                {(play.description ?? "")
                  .replace(/\s*\([^)]*\)/g, "")
                  .trim()}
              </span>

              <span className="pbp-desc-sub">LeBron James • 10 pts</span>
            </div>
          </div>

          {/* SCORE / QTR  */}
          <div className="pbp-score">
            <img src={getImg(home)} alt="Home Team" className="pbp-mini-logo"/>

            <span>{play.scoreHome} - {play.scoreAway}</span>

            <img src={getImg(away)} alt="Away Team" className="pbp-mini-logo"/>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PlayByPlayCard;