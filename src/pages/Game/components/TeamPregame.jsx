import { useEffect } from "react";

const TeamPregame = ({teamID}) => {

  useEffect(() => {
    const controller = new AbortController();

    async function loadGame() {
      try{
        const response = await fetch(
          `/nba-stats/stats/commonteamroster?LeagueID=&Season=2026-27&TeamID=${teamID}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        console.log(data)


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
    <div>

    </div>
  )
}

export default TeamPregame;