export const PLAYER_STAT_KEY = [
  {
    key: "minutes",
    label: "MIN",
    render: (stats) => {
      const match = stats.minutes?.match(/PT(\d+)M([\d.]+)S/);

      if (!match) return "—";

      const minutes = match[1];
      const seconds = Math.floor(Number(match[2]))
        .toString()
        .padStart(2, "0");

      return `${minutes}:${seconds}`;
    },
  },
  { key: "points", label: "PTS" },
  { key: "reboundsTotal", label: "REB" },
  { key: "assists", label: "AST" },
  { key: "steals", label: "STL" },
  { key: "blocks", label: "BLK" },
  { key: "plusMinusPoints", label: "+/-" },
  {
    key: "fieldGoalsPercentage",
    label: "FG%",
    render: (stats) =>
      stats.fieldGoalsPercentage == null
        ? "—"
        : `${(stats.fieldGoalsPercentage * 100).toFixed(1)}%`,
  },
  {
    key: "fg",
    label: "FG",
    render: (stats) =>
      `${stats.fieldGoalsMade ?? 0}/${stats.fieldGoalsAttempted ?? 0}`,
  },
  {
    key: "3fg",
    label: "3FG",
    render: (stats) =>
      `${stats.threePointersMade ?? 0}/${stats.threePointersAttempted ?? 0}`,
  },
  {
    key: "fts",
    label: "FTS",
    render: (stats) =>
      `${stats.freeThrowsMade ?? 0}/${stats.freeThrowsAttempted ?? 0}`,
  },
  { key: "turnovers", label: "TOV" },
  { key: "foulsPersonal", label: "PF" },
  { key: "reboundsOffensive", label: "OREB" },
  { key: "reboundsDefensive", label: "DREB" },
];

export const teamPregameData = 
  ["pts", "reb", "ast", "stl", "blk", "tov", "min", "fg%", "3fg%", "3pm", "ft%"]


export const ROSTER_STAT_KEY = [
  {
    key: "PTS", 
    label: "PTS", 
  }, 
  {
    key: "REB", 
    label: "REB"
  }, 
  {
    key: "AST", 
    label: "AST"
  }, 
  {
    key: "STL", 
    label: "STL"
  }, 
  {
    key: "BLK", 
    label: "BLK"
  }, 
  {
    key: "TOV", 
    label: "TOV"
  }, 
  {
    key: "MIN", 
    label: "MIN"
  }, 
  {
    key: "FG_PCT", 
    label: "FG%"
  }, 
  {
    key: "FG3_PCT", 
    label: "3FG%"
  }, 
  {
    key: "FG3M", 
    label: "3PM"
  }, 
  {
    key: "FT_PCT", 
    label: "FT%"
  }
]