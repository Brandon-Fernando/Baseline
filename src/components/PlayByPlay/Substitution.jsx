import { motion } from "framer-motion";
import { staggerChildren } from "../../animations/animations";
import "./PlayByPlayCard.css";
import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import { getImg } from "../FavoriteGame/GameCard";

const SubCard = ({player, reversed}) => {
  return(
    <div className={`sub-card ${reversed ? "reversed" : ""}`}>
      <div className="pbp-img">
        <div className="pbp-headshot-wrapper">
          <PlayerHeadshot playerId={player.personId} width={55}/>
        </div>

        <img src={getImg(player)} alt="Team" className="pbp-logo-mini"/>
      </div>

      <div className="sub-desc">
        <span className="pbp-desc-main">Sub {reversed ? "IN" : "OUT"}</span>
        <span className="pbp-desc-sub">{player.playerNameI}</span>
      </div>
    </div>
  )
}

const Substitution = ({row, formatTimeAgo, home, away, formatGameClock}) => {
  // console.log(formatTimeAgo(row[0].timeActual));
  console.log(row)
  return(
    <motion.div 
      className="pbp-card"
      variants={staggerChildren}
      initial="hidden"
      animate="visible"
      key={row[0].actionNumber}
    >
      {/* POSTED ON  */}
      <span className="posted-on">{formatTimeAgo(row[0].timeActual)}</span>

      {/* SUB OUT  */}
      <div className="sub-section">
        <SubCard player={row[0]} reversed={false}/>
        
        <i className="fa-solid fa-arrow-right-arrow-left"/>

        <SubCard player={row[1]} reversed={true}/>
      </div>
      

      <div className="pbp-score">
        <img src={getImg(home)} alt="Home Team" className="pbp-mini-logo"/>

        <span>{row[0].scoreHome} - {row[0].scoreAway}</span>

        <img src={getImg(away)} alt="Away Team" className="pbp-mini-logo"/>

        <span>Q{row[0].period}</span>

        <span>{formatGameClock(row[0].clock)}</span>
      </div>
    </motion.div>
  )
}

export default Substitution;