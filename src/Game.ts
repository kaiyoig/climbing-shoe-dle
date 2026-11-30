import { compareShoes, type GuessResult } from "./Compare";
import { type Shoe } from "./Shoe";

const DEFAULT_GUESSES: number = 5;

export type GameStatus = "playing" | "won" | "lost";

export type GameState = {
  shoe: Shoe;
  totalGuesses: number;
  guessResults: GuessResult[];
  gameStatus: GameStatus;
};

export function newGame(
  answer: Shoe,
  totalGuesses = DEFAULT_GUESSES,
): GameState {
  return {
    shoe: answer,
    totalGuesses: totalGuesses,
    guessResults: [],
    gameStatus: "playing",
  };
}

export function makeGuess(state: GameState, guess: Shoe): GameState {
  if (state.gameStatus !== "playing") return state;
  // disallow repeats
  if (state.guessResults.some((r) => r.shoeGuessed.name === guess.name))
    return state;

  const result = compareShoes(guess, state.shoe);
  const results = [...state.guessResults, result];

  const won = result.name === "correct";
  const status = won
    ? "won"
    : results.length >= state.totalGuesses
      ? "lost"
      : "playing";
  return { ...state, guessResults: results, gameStatus: status };
}
