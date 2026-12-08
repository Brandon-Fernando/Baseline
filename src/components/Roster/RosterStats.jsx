import { useEffect, useState } from "react";
import PlayerPosition from "../BoxScore/PlayerPosition";
import { PlayerHeadshot } from "../BoxScore/PlayerBoxScore";
import { ROSTER_STAT_KEY } from "../../data/player";
import "./Roster.css";
import { motion } from "framer-motion";
import { rosterOptions, springScale } from "../../animations/animations";
import { Link } from "react-router-dom";

const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHED_TEAMS = 60;
const averagesCache = new Map();
const pendingRequests = new Map();

function getTeamPlayerAverages(teamId, season, requestKey) {
  const cached = averagesCache.get(requestKey);
  if (cached && cached.expiresAt > Date.now()) {
    return Promise.resolve(cached.statsByPlayerId);
  }
  averagesCache.delete(requestKey);

  const pending = pendingRequests.get(requestKey);
  if (pending) return pending;

  const request = fetchTeamPlayerAverages(teamId, season)
    .then((statsByPlayerId) => {
      averagesCache.set(requestKey, {
        statsByPlayerId,
        expiresAt: Date.now() + CACHE_TTL_MS,
      });
      if (averagesCache.size > MAX_CACHED_TEAMS) {
        averagesCache.delete(averagesCache.keys().next().value);
      }
      return statsByPlayerId;
    })
    .finally(() => pendingRequests.delete(requestKey));

  pendingRequests.set(requestKey, request);
  return request;
}

async function fetchTeamPlayerAverages(teamId, season) {
  const params = new URLSearchParams({
    LeagueID: "00",
    TeamID: String(teamId),
    Season: season,
    SeasonType: "Regular Season",
    MeasureType: "Base",
    PerMode: "PerGame",
    LastNGames: "0",
    Month: "0",
    OpponentTeamID: "0",
    Period: "0",
    PaceAdjust: "N",
    PlusMinus: "N",
    Rank: "N",
  });

  const response = await fetch(
    `/nba-stats/stats/leaguedashplayerstats?${params}`,
    { signal: AbortSignal.timeout(20_000) },
  );

  if (!response.ok) {
    throw new Error(`NBA Stats returned HTTP ${response.status}`);
  }

  const data = await response.json();
  const stats = data.resultSets?.find(
    (set) => set.name === "LeagueDashPlayerStats",
  );

  if (!Array.isArray(stats?.headers) || !Array.isArray(stats?.rowSet)) {
    throw new Error("NBA Stats returned an unexpected response.");
  }

  return new Map(
    stats.rowSet.map((row) => {
      const player = Object.fromEntries(
        stats.headers.map((header, index) => [header, row[index]]),
      );

      return [String(player.PLAYER_ID), player];
    }),
  );
}

function formatStat(value, statKey) {
  if (value == null) return "—";
  if (statKey.endsWith("_PCT")) return `${(value * 100).toFixed(1)}%`;
  return Number(value).toFixed(1);
}

export default function RosterStats({
  players = [],
  teamId,
  season = "2026-27",
}) {
  const [result, setResult] = useState(null);
  const hasTeam = teamId != null && teamId !== "";
  const requestKey = JSON.stringify([String(teamId), season]);

  useEffect(() => {
    if (!hasTeam) return;

    let active = true;

    getTeamPlayerAverages(teamId, season, requestKey)
      .then((statsByPlayerId) => {
        if (active) {
          setResult({ requestKey, statsByPlayerId });
        }
      })
      .catch((error) => {
        if (active) {
          setResult({
            requestKey,
            error: error.name === "TimeoutError"
              ? "Loading player averages timed out."
              : error.message,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [hasTeam, teamId, season, requestKey]);

  const currentResult = result?.requestKey === requestKey ? result : null;
  const isLoading = hasTeam && !currentResult;
  const statsByPlayerId = currentResult?.statsByPlayerId;


  // FILTER
  const [sort, setSort] = useState({ label: "PTS", direction: "desc" });

  function handleStatClick(label) {
    setSort((current) => ({
      label,
      direction:
        current.label === label && current.direction === "desc"
          ? "asc"
          : "desc",
    }));
  }

  const sortedPlayers = [...players].sort((a, b) => {
    const aValue = statsByPlayerId?.get(String(a.playerId))?.[sort.label];
    const bValue = statsByPlayerId?.get(String(b.playerId))?.[sort.label];

    // Keep players with missing stats at the bottom in either direction.
    if (aValue == null) return bValue == null ? 0 : 1;
    if (bValue == null) return -1;

    return sort.direction === "desc" ? bValue - aValue : aValue - bValue;
  });

  console.log(sortedPlayers)


  return (

    <div className="stat-filter-card-container">

      {/* FILTER  */}
      <div className="stat-filter-shell">

      
        <div className="stat-filter">
          {ROSTER_STAT_KEY.map((filter) => (
            <motion.div 
              onClick={() => handleStatClick(filter.label)} 
              className="stat-filter-opt"
              whileTap={{ scale: 0.8}}
              variants={rosterOptions}
              initial="false"
              animate={filter.label === sort.label ? "active" : "inactive"}
            >
              <span>{filter.label}</span>
              
              {filter.label === sort.label && (
                <motion.i 
                  variants={springScale}
                  initial="hidden"
                  animate="visible"
                  exit={"exit"}
                  key={sort}
                  className={`fa-solid fa-caret-${sort.direction === "desc" ? "down" : "up"}`}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* STAT CARD  */}
      <div className="roster-stats-container">
        {currentResult?.error && <p role="alert">{currentResult.error}</p>}

        <div className="roster-scroll">
          <div className="roster-rows" aria-hidden="true">
            {sortedPlayers.map((player) => {
              const stats = currentResult?.statsByPlayerId?.get(
                String(player.playerId),
              );

              return (
                <motion.div 
                  // className="roster-stat-wrapper" 
                  key={player.playerId}
                  layout="position"
                  transition={{
                    layout: {type: "spring", stiffness: 360, damping:32}
                  }}
                >
                  <Link 
                    className="roster-stat-wrapper"
                    to={`/players/${player.playerId}`}
                  >
                    <div className="roster-stat-headshot">
                      <div className="player-headshot-wrapper">
                        <div className="player-headshot">
                          <PlayerHeadshot playerId={player.playerId} width={70} />
                        </div>
                        <div className="player-position">
                          <PlayerPosition playerId={player.playerId} />
                        </div>
                        <div className="player-num">#{player.jerseyNumber}</div>
                      </div>
                    </div>

                    <div className="roster-stat-body">
                      <div className="roster-stat-name">{player.name}</div>

                      <div className="roster-player-stats">
                        {ROSTER_STAT_KEY.map(({ key, label }) => (
                          <div className="player-stat-value" key={key}>
                            <span className="stat-label">{label}</span>
                            <span className="stat-val">
                              {isLoading ? (
                                <span className="stat-spinner" aria-hidden="true" />
                              ) : (
                                formatStat(stats?.[key], key)
                              )}
                          </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
