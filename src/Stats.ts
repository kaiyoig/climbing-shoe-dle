/*
 * Stats for both Daily / Unlimited modes:
 * - Current Streak (Separate for daily and unlimited)
 * Shared:
 * - Shortest Solve (# of guesses)
 * - Average # of guesses / Solve
 */

import { type GameState } from "./Game";

const STATS_KEY = "shoedle-stats";

export type ShoedleStats = {
  dailyStreak: number;
  unlimStreak: number;
  totalGames: number;
  shortestGame: number | null;
  averageGame: number | null;
};

export function fetchStats(): ShoedleStats {
  const storedString = localStorage.getItem(STATS_KEY);
  let stats: ShoedleStats;
  if (!storedString) {
    stats = {
      dailyStreak: 0,
      unlimStreak: 0,
      totalGames: 0,
      shortestGame: null,
      averageGame: null,
    };
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } else {
    stats = JSON.parse(storedString);
  }

  return stats;
}

export function updateStats(game: GameState, isDaily: boolean): ShoedleStats {
  if (game.gameStatus === "playing") {
    console.error("Error: updateStats only works on finished gameStatus");
    return fetchStats();
  }

  const stats: ShoedleStats = fetchStats();
  const won = game.gameStatus === "won";
  const streak = isDaily ? "dailyStreak" : "unlimStreak";
  const guesses = game.guessResults.length;

  stats[streak] = won ? stats[streak] + 1 : 0;

  const shortest = stats.shortestGame ? stats.shortestGame : Infinity;
  if (won) stats.shortestGame = Math.min(shortest, guesses);

  const oldAvg = stats.averageGame ? stats.averageGame : 0;
  stats.totalGames++;
  stats.averageGame = oldAvg + (guesses - oldAvg) / stats.totalGames;

  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  return stats;
}
