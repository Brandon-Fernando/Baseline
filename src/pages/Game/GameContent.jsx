import "./Game.css";
import Score from "./components/Score";
import ToggleBar from "./components/ToggleBar";
import TeamBoxScore from "./components/TeamBoxScore";
import { useState, useEffect } from "react";

const GameContent = ({gameId}) => {
  
  const [game, setGame] = useState(null);
  const [selectedOption, setOption] = useState(null);
  const [error, setError] = useState(null);

  // const activeOption = selectedOption ?? game.homeTeam.teamName;

  useEffect(() => {
    const controller = new AbortController();

    async function loadGame() {
      try {
        const response = await fetch(
          `/nba-live/static/json/liveData/boxscore/boxscore_${gameId}.json`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (!data.game?.homeTeam || !data.game?.awayTeam) {
          throw new Error("The response is missing game data.");
        }

        setGame(data.game);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          setError("Could not load this game.");
        }
      }
    }

    loadGame();

    return () => controller.abort();
  }, [gameId]);

  if (error) return <p role="alert">{error}</p>;
  if (!game) return null;

  const homeTeam = game.homeTeam.teamName;
  const awayTeam = game.awayTeam.teamName;

  console.log(game)
  
  const options = [homeTeam, awayTeam, "Play By Play", "Team Comparison"];
  const activeOption = selectedOption ?? homeTeam;
  return (
    <div className="game-container">
      <Score />

      <ToggleBar
        option={selectedOption ?? options[0]}
        options={options}
        setOption={setOption}
      />

      {activeOption === homeTeam && (
        <TeamBoxScore game={game} team={game.homeTeam}/>
      )}

      {activeOption === awayTeam && (
        <TeamBoxScore game={game} team={game.awayTeam}/>
      )}


    </div>
  );
}

export default GameContent;