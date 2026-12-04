import { getImg } from "../FavoriteGame/GameCard";
import "./PlayByPlayCard.css";

const Period = ({
  play, 
  home,
  away
}) => {
  console.log(play)
  const isEnd = play.description === "Period End"

  return(
    <div className={`period-container ${isEnd ? "end" : ""}`}>
      {isEnd ? (
        <span>End of Q{play.period}</span>
      ) : (
        <span>Start of Q{play.period}</span>
      )}

      <div className="period-score">
        <img src={getImg(home)} alt="Home Team" className="pbp-mini-logo"/>

        <span>{play.scoreHome} - {play.scoreAway}</span>

        <img src={getImg(away)} alt="Away Team" className="pbp-mini-logo"/>
      </div>
    </div>
  )
}

export default Period;