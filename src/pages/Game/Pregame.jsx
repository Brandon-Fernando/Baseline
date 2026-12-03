import { teams } from "../../data/team";
import Score from "./components/Score"
import "./Game.css";
import { useEffect, useState } from "react";
import ToggleBar from "./components/ToggleBar"
import TeamPregame from "./components/TeamPregame";
import GameCard from "../../components/FavoriteGame/GameCard";

const Pregame = ({
  homeAbv, 
  awayAbv, 
  game
}) => {

  const homeTeam = teams.find(
    (team) => team.abv.toUpperCase() === homeAbv.toUpperCase()
  );
  const awayTeam = teams.find(
    (team) => team.abv.toUpperCase() === awayAbv.toUpperCase()
  );

  const homeTeamId = homeTeam?.id;
  const awayTeamId = awayTeam?.id;

  const [selectedOption, setOption] = useState(null);
  const options = [homeTeam?.name, awayTeam?.name, "Team Comparison"];
  const activeOption = selectedOption ?? homeTeam.name;

  console.log("ASDFASDFASDF", game)

  return(
    <div className="game-container">
      {/* <Score 
        game={game}
      /> */}
      <GameCard game={game}/>

      <ToggleBar 
        option={selectedOption ?? options[0]}
        options={options}
        setOption={setOption}
      />

      {activeOption === homeTeam.name && (
        <TeamPregame teamID={homeTeamId}/>
      )}
      
      {activeOption === awayTeam.name && (
        <TeamPregame teamID={awayTeamId}/>
      )}


    </div>
  )
}

export default Pregame;