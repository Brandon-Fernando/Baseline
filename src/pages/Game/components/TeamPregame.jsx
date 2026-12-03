import { useEffect, useState } from "react";
import TeamScore from "../../../components/BoxScore/TeamScore";
import { motion } from "framer-motion";
import { rosterOptions } from "../../../animations/animations";
import Roster from "../../../components/Roster/Roster";
import RosterStats from "../../../components/Roster/RosterStats";

const ROSTER_OPTION = ["Stats", "Roster"];

const TeamPregame = ({teamID}) => {
  const [players, setPlayers] = useState([]);
  const [rosterOption, setRosterOption] = useState(ROSTER_OPTION[0]);


  useEffect(() => {
    const controller = new AbortController();

    async function loadGame() {
      try{
        const response = await fetch(
          `/nba-stats/stats/commonteamroster?LeagueID=&Season=2026-27&TeamID=${teamID}`,
          // `/nba-stats/stats/playercareerstats?LeagueID=00&PlayerID=1629018&PerMode=PerGame`,          
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        const roster = data.resultSets.find(
          (resultSet) => resultSet.name === "CommonTeamRoster"
        );

        if (!roster) {
          throw new Error("CommonTeamRoster is missing from the response");
        }

        const { headers, rowSet } = roster;
        const nameIndex = headers.indexOf("PLAYER");
        const playerIdIndex = headers.indexOf("PLAYER_ID");
        const heightIndex = headers.indexOf("HEIGHT");
        const weightIndex = headers.indexOf("WEIGHT");
        const jerseyNumberIndex = headers.indexOf("NUM");

        const players = rowSet.map((row) => ({
          name: row[nameIndex],
          playerId: row[playerIdIndex],
          height: row[heightIndex],
          weight: row[weightIndex],
          jerseyNumber: row[jerseyNumberIndex],
        }));

        // console.log(players);
        setPlayers(players)
        


      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          
        }
      }
    }

    loadGame();

    return () => controller.abort();
  }, [teamID])

  return(
    <div className="pregame-container">
      {/* MAIN TITLE  */}

      {/* <TeamScore /> */}

      {/* ROSTER / STATS   */}
      <div className="roster-stats">
        {ROSTER_OPTION.map((option) => (
          <motion.span 
            key={option}
            onClick={() => setRosterOption(option)}
            variants={rosterOptions}
            initial={false}
            animate={option === rosterOption ? "active" : "inactive"}
          > 
            {option}
          </motion.span>
        ))}
      </div>

      {/* ROSTER  */}
      {rosterOption === "Roster" && (
        <Roster players={players}/>
      )}

      {rosterOption === "Stats" && (
        <RosterStats players={players} teamId={teamID}/>
      )}
    </div>
  )
}

export default TeamPregame;


//get the team common stats (can get name, position, player id) -> using player id get stats (playercareerstats)