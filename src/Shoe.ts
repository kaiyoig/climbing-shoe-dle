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

export type Shoe = {
  name: string;
  brand: string;
  rubber: string;
  asymmetry: Asymmetry;
  downturn: Downturn;
  year: number;
  price: number;
};

export function getRandomShoe(): Shoe {
  const shoeData = data[Math.floor(Math.random() * data.length)];
  return {
    ...shoeData,
    asymmetry: shoeData.asymmetry as Asymmetry,
    downturn: shoeData.downturn as Downturn,
  };
}

export function getAllShoes(): Shoe[] {
  const shoes: Shoe[] = [];

  data.forEach((shoe) => {
    shoes.push({
      ...shoe,
      asymmetry: shoe.asymmetry as Asymmetry,
      downturn: shoe.downturn as Downturn,
    });
  });

  return shoes;
}
