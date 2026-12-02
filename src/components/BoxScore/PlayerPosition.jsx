import { useEffect, useState } from "react";

export function formatPosition(position) {
  const abbreviations = {
    GUARD: "G",
    FORWARD: "F",
    CENTER: "C",
  };

  return (position ?? "")
    .trim()
    .toUpperCase()
    .split(/[\s/-]+/)
    .filter(Boolean)
    .map((part) => abbreviations[part] ?? part)
    .join("/");
}

export async function getPosition(playerId, signal) {
  const response = await fetch(
    `/nba-stats/stats/commonplayerinfo?LeagueID=00&PlayerID=${encodeURIComponent(playerId)}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();
  const info = data.resultSets?.find(
    (set) => set.name === "CommonPlayerInfo"
  );
  const column = info?.headers?.indexOf("POSITION") ?? -1;

  if (column < 0) return null;

  return formatPosition(info.rowSet?.[0]?.[column]) || null;
}

export default function PlayerPosition({ playerId }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (playerId == null) return;

    const controller = new AbortController();

    getPosition(playerId, controller.signal)
      .then((position) => {
        if (!controller.signal.aborted) {
          setResult({ playerId, position });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, [playerId]);

  const position = result?.playerId === playerId ? result.position : null;

  return <span>{position ?? "—"}</span>;
}