import { Asymmetry, Downturn, type Shoe } from "./Shoe";

export type Match = "correct" | "wrong";
export type Direction = "correct" | "higher" | "lower";

export type GuessResult = {
  shoeGuessed: Shoe;
  name: Match;
  brand: Match;
  rubber: Match;
  asymmetry: Direction;
  downturn: Direction;
  volume: Match;
  closure: Match;
  releaseYear: Direction;
  price: Direction;
};

const ASYMMETRY_RANK = [Asymmetry.Low, Asymmetry.Moderate, Asymmetry.High];
const DOWNTURN_RANK = [Downturn.Flat, Downturn.Moderate, Downturn.Aggressive];

const exact = (a: string, b: string): Match => {
  return a === b ? "correct" : "wrong";
};

const direction = (guess: number, answer: number): Direction => {
  if (guess === answer) return "correct";
  return guess < answer ? "higher" : "lower";
};

export function compareShoes(guess: Shoe, answer: Shoe): GuessResult {
  return {
    shoeGuessed: guess,
    name: exact(guess.name, answer.name),
    brand: exact(guess.brand, answer.brand),
    rubber: exact(guess.rubber, answer.rubber),
    asymmetry: direction(
      ASYMMETRY_RANK.indexOf(guess.asymmetry),
      ASYMMETRY_RANK.indexOf(answer.asymmetry),
    ),
    downturn: direction(
      DOWNTURN_RANK.indexOf(guess.downturn),
      DOWNTURN_RANK.indexOf(answer.downturn),
    ),
    volume: exact(guess.volume, answer.volume),
    closure: exact(guess.closure, answer.closure),
    releaseYear: direction(guess.year, answer.year),
    price: direction(guess.price, answer.price),
  };
}
