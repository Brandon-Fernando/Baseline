import { useEffect, useState } from "react";
import PlayByPlayCard from "../../../components/PlayByPlay/PlayByPlayCard";
import { motion } from "framer-motion";
import { rosterOptions } from "../../../animations/animations";
import AllPlaysToggle from "./AllPlaysToggle";


const PlayByPlay = ({gameId, isLive, home, away}) => {
  const [visibleCount, setVisibleCount] = useState(30);
  const [latestFirst, setLatestFirst] = useState(true);
  const [playByPlay, setPlayByPlay] = useState(null);
  const [allToggleSelection, setAllToggleSelection] = useState("All")

  useEffect(() => {
    if (!gameId) return;

    const controller = new AbortController();
    let timeoutId;

    async function loadGame() {
      try {
        const response = await fetch(
          `/nba-live/static/json/liveData/playbyplay/playbyplay_${gameId}.json`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setPlayByPlay(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      } finally {
        if (isLive && !controller.signal.aborted) {
          timeoutId = setTimeout(loadGame, 30_000);
        }
      }
    }

    loadGame();

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [gameId, isLive]);

  const pbpOptions = ["Recent Plays", "Scoring Plays", "All Plays"]
  const [option, setOption] = useState(pbpOptions[0]);

  const allPlays = playByPlay?.game?.actions ?? [];
  const newestFirst = [...allPlays].reverse();

  const periodBySelection = {
    Q1: 1,
    Q2: 2,
    Q3: 3,
    Q4: 4,
    OT: 5,
    "2OT": 6,
  };

  const selectedPeriod = periodBySelection[allToggleSelection];
  const orderedPlays = latestFirst ? newestFirst : allPlays;

  const selectedPlays = selectedPeriod == null
    ? orderedPlays
    : orderedPlays.filter((play) => Number(play.period) === selectedPeriod);

  const visiblePlays =
    option === "Recent Plays"
      ? newestFirst.slice(0, visibleCount)
      : option === "Scoring Plays"
        ? newestFirst.filter(
            (play) =>
              (Number(play.isFieldGoal) === 1 && play.shotResult === "Made") ||
              Number(play.isScore) === 1
          )
        : selectedPlays;

  const nextCount = Math.max(0, Math.min(20, allPlays.length - visibleCount));


  return(
    <div className="pbp-container">
      <div className="pbp-header">
        <div className="pbp-options">
          {pbpOptions.map((opt) => (
            <motion.span
              variants={rosterOptions}
              initial="inactive"
              animate={opt === option ? "active" : "inactive"}
              onClick={() => setOption(opt)}
              whileTap={{scale: 0.9}}
            >
              {opt}
            </motion.span>
          ))}
        </div>
      </div>

      {option === "All Plays" && (
        <AllPlaysToggle 
          allToggleSelection={allToggleSelection}
          setAllToggleSelection={setAllToggleSelection}
        />
      )}

      <PlayByPlayCard 
        option={option} 
        plays={visiblePlays} 
        home={home} 
        away={away} 
        allPlays={allPlays}
        allToggleSelection={allToggleSelection}
      />
      
      {option === "Recent Plays" && (
          <button 
            className="more button"
            onClick={() => setVisibleCount((count) => count + nextCount)}
          >
            View more
          </button>
      )}
      
    </div>
  )
}

export default PlayByPlay;