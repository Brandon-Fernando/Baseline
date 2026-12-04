import { formatGameClock } from "../../pages/testGames";
import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import { getImg } from "../FavoriteGame/GameCard";
import "./PlayByPlayCard.css"
import { motion } from "framer-motion";
import { staggerContainer, staggerChildren } from "../../animations/animations";
import { useMemo } from "react";
import Substitution from "./Substitution";

const personalFoulTypes = new Set([
  "personal",
  "shooting",
  "offensive",
  "loose ball",
]);

function buildPlaySubtitles(plays) {
  const statsByPlayer = new Map();
  const subtitleByAction = new Map();
  const personalFoulTypes = new Set([
    "personal",
    "shooting",
    "offensive",
    "loose ball",
  ]);

  const orderedPlays = [...plays].sort(
    (a, b) =>
      (a.orderNumber ?? a.actionNumber) -
      (b.orderNumber ?? b.actionNumber),
  );

  for (const play of orderedPlays) {
    const playerId = Number(play.personId);

    // Team plays still render, with no player stat subtitle.
    if (!Number.isInteger(playerId) || playerId <= 0) continue;

    const type = play.actionType?.toLowerCase();
    const subtype = play.subType?.toLowerCase();
    const result = play.shotResult?.toLowerCase();

    if (!statsByPlayer.has(playerId)) {
      statsByPlayer.set(playerId, {
        points: 0,
        fieldGoalsMade: 0,
        fieldGoalsAttempted: 0,
        threesMade: 0,
        threesAttempted: 0,
        freeThrowsMade: 0,
        freeThrowsAttempted: 0,
        rebounds: 0,
        blocks: 0,
        steals: 0,
        turnovers: 0,
        personalFouls: 0,
      });
    }

    const stats = statsByPlayer.get(playerId);
    let subtitle;

    switch (type) {
      case "2pt":
      case "3pt": {
        if (result !== "made" && result !== "missed") break;

        const isThree = type === "3pt";

        stats.fieldGoalsAttempted += 1;
        if (isThree) stats.threesAttempted += 1;

        if (result === "made") {
          stats.fieldGoalsMade += 1;
          stats.points += isThree ? 3 : 2;
          if (isThree) stats.threesMade += 1;
        }

        subtitle =
          `${stats.points} PTS · ` +
          `${stats.fieldGoalsMade}/${stats.fieldGoalsAttempted} FG`;

        if (isThree) {
          subtitle += ` · ${stats.threesMade}/${stats.threesAttempted} 3FG`;
        }

        break;
      }

      case "freethrow": {
        if (result !== "made" && result !== "missed") break;

        stats.freeThrowsAttempted += 1;

        if (result === "made") {
          stats.freeThrowsMade += 1;
          stats.points += 1;
        }

        subtitle =
          `${stats.points} PTS · ` +
          `${stats.freeThrowsMade}/${stats.freeThrowsAttempted} FT`;
        break;
      }

      case "rebound":
        stats.rebounds += 1;
        subtitle = `${stats.rebounds} REB`;
        break;

      case "block":
        stats.blocks += 1;
        subtitle = `${stats.blocks} BLK`;
        break;

      case "steal":
        stats.steals += 1;
        subtitle = `${stats.steals} STL`;
        break;

      case "turnover":
        stats.turnovers += 1;
        subtitle = `${stats.turnovers} TO`;
        break;

      case "foul":
        if (personalFoulTypes.has(subtype)) {
          stats.personalFouls += 1;
          subtitle = `${stats.personalFouls} PF`;
        }
        break;
    }

    if (subtitle) {
      subtitleByAction.set(play.actionNumber, subtitle);
    }
  }

  return subtitleByAction;
}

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


function getSubDirection(play) {
  const type = play?.actionType?.trim().toLowerCase();
  const subtype = play?.subType?.trim().toLowerCase();

  if (type === "substitution" && (subtype === "out" || subtype === "in")) {
    return subtype;
  }

  // Also handle feeds that put "Sub Out" or "Sub In" in the description.
  return play?.description?.trim().match(/^sub\s+(out|in)\b/i)?.[1].toLowerCase();
}

function groupPlayCards(plays) {
  const cards = [];

  for (let i = 0; i < plays.length; i++) {
    const play = plays[i];
    const next = plays[i + 1];

    if (getSubDirection(play) === "out" && getSubDirection(next) === "in") {
      cards.push({ play, rows: [play, next] });
      i += 1;
    } else {
      cards.push({ play, rows: [play] });
    }
  }

  return cards;
}


const PlayByPlayCard = ({plays, home, away, allPlays}) => {
  // console.log(plays)
  const subtitles = useMemo(() => buildPlaySubtitles(allPlays), [allPlays]);
  const cards = useMemo(() => groupPlayCards(plays), [plays]);

  // return(
  //   <div 
  //     className="pbp-cards"
  //   >
      
  //     {plays.map((play) => (
  //       <motion.div
  //         variants={staggerChildren} 
  //         className="pbp-card"
  //         initial="hidden"
  //         animate="visible"
  //         key={play.actionNumber}
  //       >
  //         {/* POSTED ON  */}
  //         <span className="posted-on">{formatTimeAgo(play.timeActual)}</span>

  //         {/* IMAGE / DESCRIPTION  */}
  //         <div className="pbp-description-wrapper">
  //           <div className="pbp-img">
  //             {play.personId ? (
  //               <PlayerHeadshot playerId={play.personId} width={55}/>
  //             ) : (
  //               <img src={getImg(play)} alt="team" className="pbp-logo"/>
  //             )}

  //             {/* <img src={} alt="" /> */}
  //           </div>

  //           <div className="pbp-desc">
  //             <span 
  //               className="pbp-desc-main"
  //             >
  //               {(play.description ?? "")
  //                 .replace(/\s*\([^)]*\)/g, "")
  //                 .trim()}
  //             </span>

  //             {/* <span className="pbp-desc-sub">{subtitles}</span> */}
  //             {subtitles.has(play.actionNumber) && (
  //               <span className="pbp-desc-sub">
  //                 {subtitles.get(play.actionNumber)}
  //               </span>
  //             )}
  //           </div>
  //         </div>

  //         {/* SCORE / QTR  */}
  //         <div className="pbp-score">
  //           <img src={getImg(home)} alt="Home Team" className="pbp-mini-logo"/>

  //           <span>{play.scoreHome} - {play.scoreAway}</span>

  //           <img src={getImg(away)} alt="Away Team" className="pbp-mini-logo"/>

  //           <span>Q{play.period}</span>

  //           <span>{formatGameClock(play.clock)}</span>
  //         </div>
  //       </motion.div>
  //     ))}
  //   </div>
  // )

  return (
    <div className="pbp-cards">
      {cards.map(({ play, rows }) =>
        rows.length === 2 ? (
          
          <div className="temop">
            {/* {rows[0]} */}
            <Substitution row={rows}/>
          </div>
        ) : (
          // <motion.div key={play.actionNumber} className="pbp-card">
            // {/* Your existing card JSX goes here */}
         <motion.div
          variants={staggerChildren} 
          className="pbp-card"
          initial="hidden"
          animate="visible"
          key={play.actionNumber}
        >
          {/* POSTED ON  */}
          <span className="posted-on">{formatTimeAgo(play.timeActual)}</span>

          {/* IMAGE / DESCRIPTION  */}
          <div className="pbp-description-wrapper">
            <div className="pbp-img">
              {play.personId ? (
                <PlayerHeadshot playerId={play.personId} width={55}/>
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
            <img src={getImg(home)} alt="Home Team" className="pbp-mini-logo"/>

            <span>{play.scoreHome} - {play.scoreAway}</span>

            <img src={getImg(away)} alt="Away Team" className="pbp-mini-logo"/>

            <span>Q{play.period}</span>

            <span>{formatGameClock(play.clock)}</span>
          </div>
        </motion.div>
          // {/* </motion.div> */}
        )
      )}
    </div>
  );
}

export default PlayByPlayCard;