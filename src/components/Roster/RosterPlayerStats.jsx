import { useEffect, useState } from "react";


export async function getPlayerStat(playerId, keys, signal) {
  const response = await fetch(
    `/nba-stats/stats/playercareerstats?LeagueID=&PerMode=Totals&PlayerID=${playerId}`, 
    { signal }
  );

  if (!response.ok){
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();

  const info = data.resultSets?.find(
    (set) => set.name === "SeasonTotalsRegularSeason"
  );
  
  // console.log(info)
  
  
  

  // console.log(info)
  // const season = info.
  const column = info?.headers?.indexOf(keys) ?? -1;
  if (column < 0) return null;

  const seasonRow = info?.rowSet?.find((row) => row[1] === "2026-27");

  console.log("STAT", keys, seasonRow?.[column])
  return seasonRow?.[column] ?? null;

  console.log("Season", season)

  console.log(season?.[column])

  return(season[column]);
}

export default function RosterPlayerStats({playerId, keys}){
  const [result, setResult] = useState(null);

  useEffect(() => {
    if(playerId === null) return;

    const controller = new AbortController();

    getPlayerStat(playerId, keys, controller.signal)
      .then((stat) => {
        if(!controller.signal.aborted) {
          setResult(stat);
        }
      })
      .catch((error) => {
        if(!controller.signal.aborted) {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, [playerId, keys]);

  // console.log("RESULT", result)

  return <span>{result}</span>
}