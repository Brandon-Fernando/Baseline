import "./Game.css";
import Score from "./components/Score";
import ToggleBar from "./components/ToggleBar";
import TeamBoxScore from "./components/TeamBoxScore";
import { useState, useEffect } from "react";
import GameCard from "../../components/FavoriteGame/GameCard";
import PlayByPlay from "./components/PlayByPlay";

const GameContent = ({gameId}) => {
  
  const [game, setGame] = useState(null);
  const [selectedOption, setOption] = useState(null);
  const [error, setError] = useState(null);
  

  // const activeOption = selectedOption ?? game.homeTeam.teamName;

  useEffect(() => {
    const controller = new AbortController();
    let timeoutId;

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

        if (!controller.signal.aborted) {
          setGame(data.game);
          setError(null);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          setError("Could not load this game.");
        }
      } finally {
        if (!controller.signal.aborted) {
          timeoutId = setTimeout(loadGame, 15_000);
        }
      }
    }

    loadGame();

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [gameId]);

  if (error) return <p role="alert">{error}</p>;
  if (!game) return null;

  const homeTeam = game.homeTeam.teamName;
  const awayTeam = game.awayTeam.teamName;

  
  const options = [homeTeam, awayTeam, "Play By Play", "Team Comparison"];
  // const activeOption = selectedOption ?? homeTeam;
    const activeOption = selectedOption ?? "Play By Play";

  // console.log(game)

  return (
    <div className="game-container">
      {/* <Score game={game}/> */}
      <GameCard game={game}/>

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

      {activeOption === "Play By Play" && (
        <PlayByPlay 
          gameId={gameId} 
          isLive={game.gameStatus === 2}
          home={game.homeTeam} 
          away={game.awayTeam} 
        />
      )}

    </div>
  );
}

export default GameContent;