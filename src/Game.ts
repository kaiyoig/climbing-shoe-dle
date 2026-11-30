import { type Shoe } from "./Shoe";

const DEFAULT_GUESSES: number = 5;

export class Game {
  totalGuesses: number;
  guessesUsed: number;
  guesses: Shoe[];
  gameOver: boolean;

  constructor() {
    this.totalGuesses = DEFAULT_GUESSES;
    this.guessesUsed = 0;
    this.guesses = [];
    this.gameOver = false;
  }

  addGuess(guess: Shoe): void {
    this.guessesUsed++;
    this.guesses.push(guess);

    this.gameOver = this.guessesUsed >= this.totalGuesses;
  }
}
