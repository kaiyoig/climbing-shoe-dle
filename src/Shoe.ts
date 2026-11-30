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
