import data from "./data/shoes.json" with { type: "json" };
import { type Shoe, Volume, Asymmetry, Downturn, Closure } from "./Shoe";
import Rand from "rand-seed";

export function getRandomShoe(): Shoe {
  const shoeData = data[Math.floor(Math.random() * data.length)];
  return {
    ...shoeData,
    volume: shoeData.volume as Volume,
    asymmetry: shoeData.asymmetry as Asymmetry,
    downturn: shoeData.downturn as Downturn,
    closure: shoeData.closure as Closure,
  };
}

export function getDailyShoe(): Shoe {
  const currentTime: number = Date.now();
  const dailySeed: number = currentTime - (currentTime % 86400000); // time at the start of the day
  const rand = new Rand(dailySeed.toString());
  const shoeData = data[Math.floor(rand.next() * data.length)];
  return {
    ...shoeData,
    volume: shoeData.volume as Volume,
    asymmetry: shoeData.asymmetry as Asymmetry,
    downturn: shoeData.downturn as Downturn,
    closure: shoeData.closure as Closure,
  };
}

export function getAllShoes(): Shoe[] {
  const shoes: Shoe[] = [];

  data.forEach((shoe) => {
    shoes.push({
      ...shoe,
      volume: shoe.volume as Volume,
      asymmetry: shoe.asymmetry as Asymmetry,
      downturn: shoe.downturn as Downturn,
      closure: shoe.closure as Closure,
    });
  });

  return shoes;
}
