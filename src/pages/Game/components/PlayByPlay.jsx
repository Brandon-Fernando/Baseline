import { useEffect, useState } from "react";
import PlayByPlayCard from "../../../components/PlayByPlay/PlayByPlayCard";
import { motion } from "framer-motion";
import { rosterOptions } from "../../../animations/animations";


const PlayByPlay = ({gameId, isLive}) => {


  const [playByPlay, setPlayByPlay] = useState(null);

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
          timeoutId = setTimeout(loadGame, 60_000);
        }
      }
    }

    loadGame();

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [gameId, isLive]);

  console.log(playByPlay)
  const pbpOptions = ["Recent Plays", "Scoring Plays", "All Plays"]
  const [option, setOption] = useState(pbpOptions[0]);

  return(
    <div className="pbp-container">
      <div className="pbp-header">
        <div className="pbp-options">
          {pbpOptions.map((opt) => (
            <motion.span
              variants={rosterOptions}
              initial="false"
              animate={opt === option ? "active" : "inactive"}
              onClick={() => setOption(opt)}
              whileTap={{scale: 0.9}}
            >
              {opt}
            </motion.span>
          ))}
        </div>
      </div>

      <PlayByPlayCard />
    </div>
  )
}

export default PlayByPlay;