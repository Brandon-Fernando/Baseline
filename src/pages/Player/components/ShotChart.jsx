import { useState } from "react";
import { motion } from "framer-motion";
import { rosterOptions } from "../../../animations/animations";


const WIDTH = 500;
const HEIGHT = 470;

export async function getGameActions(gameId, signal) {
  if (typeof gameId !== "string" || !/^\d{10}$/.test(gameId)) {
    throw new Error("Expected a 10-digit NBA game ID.");
  }

  const url =
    `/nba-live/static/json/liveData/playbyplay/playbyplay_${gameId}.json`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`NBA play-by-play request failed (${response.status}).`);
  }

  const data = await response.json();

  if (!Array.isArray(data.game?.actions)) {
    throw new Error("NBA response did not contain game actions.");
  }

  return data.game.actions;
}

function CourtLines() {
  return (
    <g fill="none" stroke="#5C5C5C" strokeWidth={1.67}>
      {/* <rect x="0" y="0" width={WIDTH} height={HEIGHT} /> */}
      <path d="M170 0 V190 H330 V0" />
      <path d="M220 40 H280" />
      <circle cx="250" cy="52.5" r="7.5" />

      <path d="M190 190 A60 60 0 0 0 310 190" />
      <path
        d="M190 190 A60 60 0 0 1 310 190"
        strokeDasharray="6 6"
      />

      <path d="M210 40 V52.5 A40 40 0 0 0 290 52.5 V40" />
      <path d="M30 0 V141.98 A237.5 237.5 0 0 0 470 141.98 V0" />
      <path d="M190 470 A60 60 0 0 1 310 470" />
    </g>
  );
}

const shotChartOptions = ["Q1", "Q2", "Q3", "Q4", "All"]

export default function ShotChart({ actions, playerId, courtImage }) {
  const [player, setPlayer] = useState("");
  const [period, setPeriod] = useState("");
  const [result, setResult] = useState("");

  const attempts = actions.filter(
    (action) =>
      action.isFieldGoal === 1 &&
      (action.shotResult === "Made" || action.shotResult === "Missed")
  );

  const players = new Map();
  for (const action of attempts) {
    players.set(
      String(action.personId),
      action.playerName || action.playerNameI || action.personId
    );
  }

  const periods = [...new Set(actions.map((action) => action.period))]
    .filter((value) => Number.isInteger(value) && value > 0)
    .sort((a, b) => a - b);

  const selectedPlayer = playerId == null ? player : String(playerId);

  const matching = attempts.filter(
    (action) =>
      (!selectedPlayer || String(action.personId) === selectedPlayer) &&
      (!period || String(action.period) === period) &&
      (!result || action.shotResult === result)
  );

  const points = matching.flatMap((action) => {
    const { xLegacy, yLegacy } = action;

    if (!Number.isFinite(xLegacy) || !Number.isFinite(yLegacy)) return [];

    // A three at (0, 0) uses placeholder coordinates.
    // A layup or dunk at (0, 0) can be a valid shot at the rim.
    const isThree = action.shotValue === 3 || action.actionType === "3pt";
    if (isThree && xLegacy === 0 && yLegacy === 0) return [];

    const x = 250 + xLegacy;
    const y = 52.5 + yLegacy;

    if (x < 0 || x > WIDTH || y < 0 || y > HEIGHT) return [];

    return [{ action, x, y }];
  });

  const made = matching.filter((action) => action.shotResult === "Made").length;
  const missed = matching.length - made;

  return (
    <section aria-label="NBA shot chart">
      {playerId == null && (
        <label>
          Player{" "}
          <select value={player} onChange={(event) => setPlayer(event.target.value)}>
            <option value="">All players</option>
            {[...players].map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
      )}{" "}

      {/* <label>
        Period{" "}
        <select value={period} onChange={(event) => setPeriod(event.target.value)}>
          <option value="">All periods</option>
          {periods.map((value) => (
            <option key={value} value={value}>
              {value <= 4 ? `Q${value}` : `OT${value - 4}`}
            </option>
          ))}
        </select>
      </label>{" "}

      <label>
        Result{" "}
        <select value={result} onChange={(event) => setResult(event.target.value)}>
          <option value="">Makes and misses</option>
          <option value="Made">Makes</option>
          <option value="Missed">Misses</option>
        </select>
      </label> */}
{/* 
      <p aria-live="polite">
        {made} made · {missed} missed · {points.length} plotted
      </p> */}

      <div className="shot-chart-options">
        <span className="shot-chart-title">Shot Chart</span>

        <div role="group" aria-label="Filter shots by period">
          {[
            { value: "", label: "All" },
            ...periods.map((number) => ({
              value: String(number),
              label: number <= 4 ? `Q${number}` : `OT${number - 4}`,
            })),
          ].map(({ value, label }) => (
            <motion.span
              key={label}
              // type="button"
              className="shot-quarter-button"
              aria-pressed={period === value}
              onClick={() => setPeriod(value)}
              variants={rosterOptions}
              initial="inactive"
              animate={period === value ? "active" : "inactive"}
            >
              {label}
            </motion.span>
          ))}
        </div>    
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Half court with green circles for makes and red crosses for misses"
        style={{
          display: "block",
          width: "100%",
          maxWidth: WIDTH,
          background: "#3a3a3aac",
          borderRadius: "30px"
        }}
      >
        {courtImage ? (
          <image href={courtImage} width={WIDTH} height={HEIGHT} />
        ) : (
          <CourtLines />
        )}

        {points.map(({ action, x, y }) => (
          <g key={action.actionNumber} transform={`translate(${x} ${y})`}>
            <title>{action.description || action.shotResult}</title>
            {action.shotResult === "Made" ? (
              <circle r="4" fill="#15803d" stroke="white" strokeWidth="1" />
            ) : (
              <path
                d="M-3 -3 L3 3 M-3 3 L3 -3"
                stroke="#b91c1c"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </g>
        ))}
      </svg>
    </section>
  );
}