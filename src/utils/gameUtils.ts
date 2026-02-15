import dishes from '../data/dishes';
import type { Dish } from '../data/dishes';

// Seeded random from date string
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function getDailyDish(): Dish {
  const today = new Date();
  const dateStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  let seed = 0;
  for (let i = 0; i < dateStr.length; i++) {
    seed = ((seed << 5) - seed + dateStr.charCodeAt(i)) | 0;
  }
  const index = Math.floor(Math.abs(seededRandom(seed)) * dishes.length);
  return dishes[index];
}

export function getDailyDishNumber(): number {
  const start = new Date(2026, 1, 15); // Feb 15, 2026
  const today = new Date();
  return Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export function getAllDishNames(): string[] {
  return dishes.map(d => d.name);
}

export interface GuessResult {
  guess: string;
  correct: boolean;
  cuisineMatch: boolean;
  regionMatch: boolean;
}

export function evaluateGuess(guess: string, target: Dish): GuessResult {
  const guessDish = dishes.find(d => d.name.toLowerCase() === guess.toLowerCase());
  return {
    guess,
    correct: target.name.toLowerCase() === guess.toLowerCase(),
    cuisineMatch: guessDish?.cuisine === target.cuisine,
    regionMatch: guessDish?.region === target.region,
  };
}

export const MAX_GUESSES = 6;

export interface GameState {
  guesses: GuessResult[];
  ingredientsRevealed: number;
  gameOver: boolean;
  won: boolean;
  date: string;
}

export function getInitialState(): GameState {
  return {
    guesses: [],
    ingredientsRevealed: 1,
    gameOver: false,
    won: false,
    date: new Date().toISOString().split('T')[0],
  };
}

export function generateShareText(state: GameState, dishNumber: number): string {
  const emojis = state.guesses.map(g => {
    if (g.correct) return '🍽️';
    if (g.cuisineMatch) return '🟡';
    if (g.regionMatch) return '🟠';
    return '⬛';
  });
  const pad = Array(MAX_GUESSES - emojis.length).fill(state.won ? '' : '⬛');
  const result = state.won
    ? `${state.guesses.length}/${MAX_GUESSES}`
    : `X/${MAX_GUESSES}`;
  return `🧑‍🍳 Reciple #${dishNumber} ${result}\n${[...emojis, ...pad].filter(Boolean).join('')}\nhttps://reciple.vercel.app`;
}

// Stats
export interface Stats {
  played: number;
  won: number;
  currentStreak: number;
  maxStreak: number;
  distribution: number[];
}

export function getStats(): Stats {
  const raw = localStorage.getItem('reciple-stats');
  if (raw) return JSON.parse(raw);
  return { played: 0, won: 0, currentStreak: 0, maxStreak: 0, distribution: [0, 0, 0, 0, 0, 0] };
}

export function saveStats(stats: Stats) {
  localStorage.setItem('reciple-stats', JSON.stringify(stats));
}

export function updateStats(won: boolean, guessCount: number): Stats {
  const stats = getStats();
  stats.played++;
  if (won) {
    stats.won++;
    stats.currentStreak++;
    stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
    stats.distribution[guessCount - 1]++;
  } else {
    stats.currentStreak = 0;
  }
  saveStats(stats);
  return stats;
}

export function loadGameState(): GameState | null {
  const raw = localStorage.getItem('reciple-game');
  if (!raw) return null;
  const state: GameState = JSON.parse(raw);
  if (state.date !== new Date().toISOString().split('T')[0]) return null;
  return state;
}

export function saveGameState(state: GameState) {
  localStorage.setItem('reciple-game', JSON.stringify(state));
}
