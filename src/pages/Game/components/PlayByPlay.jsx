import { useEffect, useState } from "react";
import PlayByPlayCard from "../../../components/PlayByPlay/PlayByPlayCard";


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

  return(
    <div className="pbp-container">

      <PlayByPlayCard />
    </div>
  )
}

export default PlayByPlay;