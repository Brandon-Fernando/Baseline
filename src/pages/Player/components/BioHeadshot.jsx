import { useEffect, useState } from "react";
import { teams } from "../../../data/team";
import { getImg } from "../../../components/FavoriteGame/GameCard";
import { PlayerHeadshot } from "../../../components/BoxScore/PlayerBoxScore";
import { Link } from "react-router-dom";


const getColor = (teamId) =>
  teams.find((team) => String(team.id) === String(teamId))?.color;

const BioHeadshot = ({playerId, type}) => {
  const [bioStats, setBioStats] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCommonStats() {
      try{
        const response = await fetch(
          `/nba-stats/stats/commonplayerinfo?LeagueID=&Season=2026-27&PlayerID=${playerId}`,
          { signal: controller.signal}
        );

        if(!response.ok){
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        const stats = data.resultSets.find(
          (resultSet) => resultSet.name === "CommonPlayerInfo"
        );

        if (!stats) {
          throw new Error("CommonPlayerInfo is mising from the response")
        }

        const { headers, rowSet } = stats;
        const firstNameIndex = headers.indexOf("FIRST_NAME");
        const lastNameIndex = headers.indexOf("LAST_NAME");
        const heightIndex = headers.indexOf("HEIGHT");
        const weightIndex = headers.indexOf("WEIGHT");
        const jerseyNumberIndex = headers.indexOf("JERSEY");
        const teamIdIndex = headers.indexOf("TEAM_ID")


        const row = rowSet[0];

        if (!row) {
          throw new Error("Player bio was not found.");
        }

        setBioStats({
          firstName: row[firstNameIndex],
          lastName: row[lastNameIndex],
          height: row[heightIndex],
          weight: row[weightIndex],
          jerseyNumber: row[jerseyNumberIndex],
          teamId: row[teamIdIndex],
        });

        // setBioStats(playerBioStats)


      } catch (error) {
        if(!controller.signal.aborted) {
          console.error(error);
        }
      }
    }

    loadCommonStats();

    return () => controller.abort();
  }, [playerId]);

  if (!bioStats) return <p>Loading stats…</p>;

  const color = getColor(bioStats.teamId)

  const [feet, inches] = bioStats.height.split("-");


  // console.log()
  return(
    <div className="bio-headshot-wrapper">
      <div className="team-gradient-bg" 
        style={{ "--team-color": color }}
      />

      {/* BIO INFO  */}
      <div className={`bio-info ${type}`}>
        <img src={getImg(bioStats)} alt="team" className="bio-logo"/>
        
        <div className="bio-flname-wrapper">
          <span className="bio-flname">{bioStats.firstName}</span>

          <span className="bio-flname">{bioStats.lastName}</span>
        </div>
        

        <div className="bio-height-weight">
          <span>{feet}'{inches}"</span>

          <span>{bioStats.weight} lbs</span>
        </div>

        {type === "Game" && (
          <Link 
            className="bio-button"
          >
            full profile
          </Link>
        )}
        
      </div>

      <div className="bio-headshot">
        <PlayerHeadshot playerId={playerId} width={200}/>
      </div>
      
    </div>
  )
}

export default BioHeadshot;