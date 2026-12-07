import { motion } from "framer-motion";
import { staggerChildren } from "../../animations/animations";
import PlayByPlay from "../../pages/Game/components/PlayByPlay";
import "./PlayByPlayCard.css"
import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import { getImg } from "../FavoriteGame/GameCard";

const RegularPlayCard = ({
  play, 
  formatTimeAgo, 
  subtitles, 
  formatGameClock,
  home, 
  away
}) => {

  return(
    <motion.div 
      className="pbp-card"
      variants={staggerChildren}
      initial="hidden"
      animate="visible"
      key={play.actionNumber}
    >
      {/* POSTED ON  */}
      <span className="posted-on">{formatTimeAgo(play.timeActual)}</span>

      {/* IMG / DESCRIPTION  */}
      <div className="pbp-description-wrapper">
        <div className="pbp-img">
          {play.personId ? (
            <>
              <div className="pbp-headshot-wrapper">
                <PlayerHeadshot playerId={play.personId} width={55}/>
              </div>

              <img src={getImg(play)} alt="team" className="pbp-logo-mini"/>
            </>
          ) : (
            <img src={getImg(play)} alt="team" className="pbp-logo"/>
          )}

          {/* <img src={} alt="" /> */}
        </div>

        <div className="pbp-desc">
          <span 
            className="pbp-desc-main"
          >
            {(play.description ?? "")
              .replace(/\s*\([^)]*\)/g, "")
              .trim()}
          </span>

          {/* <span className="pbp-desc-sub">{subtitles}</span> */}
          {subtitles.has(play.actionNumber) && (
            <span className="pbp-desc-sub">
              {subtitles.get(play.actionNumber)}
            </span>
          )}
        </div>
      </div>

      {/* SCORE / QTR  */}
      <div className="pbp-score">
        <div className="pbp-logo-mini-wrapper">
          <img src={getImg(home)} alt="Home Team" className="pbp-mini-logo"/>
        </div>

        <span>{play.scoreHome} - {play.scoreAway}</span>
        
        <div className="pbp-logo-mini-wrapper">
          <img src={getImg(away)} alt="Away Team" className="pbp-mini-logo"/>
        </div>

        <span>Q{play.period}</span>

        <span>{formatGameClock(play.clock)}</span>
      </div>
    </motion.div>
  )
}

export default RegularPlayCard;