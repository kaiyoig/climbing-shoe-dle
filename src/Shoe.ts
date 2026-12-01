import data from "./data/shoes.json" with { type: "json" };

export const Asymmetry = {
  Low: "Low",
  Moderate: "Moderate",
  High: "High",
} as const;
export type Asymmetry = (typeof Asymmetry)[keyof typeof Asymmetry];

export const Downturn = {
  Flat: "Flat",
  Moderate: "Moderate",
  Aggressive: "Aggressive",
} as const;
export type Downturn = (typeof Downturn)[keyof typeof Downturn];

export const Volume = {
  LV: "LV",
  Normal: "Normal",
  NA: "N/A",
} as const;
export type Volume = (typeof Volume)[keyof typeof Volume];

export const Closure = {
  Laces: "Laces",
  Velcro: "Velcro",
  Slipper: "Slipper",
} as const;
export type Closure = (typeof Closure)[keyof typeof Closure];

export type Shoe = {
  name: string;
  brand: string;
  rubber: string;
  asymmetry: Asymmetry;
  downturn: Downturn;
  volume: Volume;
  closure: Closure;
  year: number;
  price: number;
};

export function getRandomShoe(): Shoe {
  const shoeData = data[Math.floor(Math.random() * data.length)];
  return {
    ...shoeData,
    volume: shoeData.volume as Volume,
    asymmetry: shoeData.asymmetry as Asymmetry,
    downturn: shoeData.downturn as Downturn,
    closure: shoeData.closure as Closure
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
      closure: shoe.closure as Closure
    });
  });

  return shoes;
}
