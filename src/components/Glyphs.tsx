import { Asymmetry, Downturn } from "../Shoe";

// Side view of a shoe, heel on the left. Flat shoes sit level; downturned
// shoes lift the heel, arch through the midfoot and hook the toe down, while
// the upper keeps its volume so it still reads as a shoe. `sole` retraces the
// bottom of `outline` and is drawn heavier, like the rubber.
const SIDE: Record<Downturn, { outline: string; sole: string }> = {
  [Downturn.Flat]: {
    outline:
      "M4 17 L34 17 Q38 17 38 14.5 Q38 12 31 10.5 L18 7 Q15 4.5 11 4.5 L5.5 5 Q3 5.5 3 8.5 L3 15 Q3 17 4 17 Z",
    sole: "M4 17 L34 17 Q38 17 38 14.5",
  },
  [Downturn.Moderate]: {
    outline:
      "M5 15.5 Q19 10 34 17 Q38 18 38 15.5 Q38 13 31 10.5 L19 5 Q16 2.5 12 2.5 L6 3 Q3.5 3.5 3.5 6.5 L3.8 13.5 Q4 15.5 5 15.5 Z",
    sole: "M5 15.5 Q19 10 34 17 Q38 18 38 15.5",
  },
  [Downturn.Aggressive]: {
    outline:
      "M7 12.5 Q17 6 31 17 Q35 19.5 37.5 17.5 Q39.5 15 35 11.5 L22 3 Q19 0.5 14.5 0.5 L8.5 1.5 Q5.5 2.5 5.8 5.5 L6 10.5 Q6.2 12.5 7 12.5 Z",
    sole: "M7 12.5 Q17 6 31 17 Q35 19.5 37.5 17.5",
  },
};

export function DownturnGlyph({ value }: { value: Downturn }) {
  const { outline, sole } = SIDE[value];
  return (
    <svg
      viewBox="1 -1.5 40 22"
      className="h-3.5 w-6.5 shrink-0 sm:h-4 sm:w-7.5"
      aria-hidden="true"
      fill="currentColor"
      fillOpacity={0.25}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={outline} />
      <path d={sole} fill="none" strokeWidth={3.5} />
    </svg>
  );
}

// Top view of a right shoe's sole: round heel, pinched arch, wide forefoot.
// As asymmetry rises the toe swings toward the big toe, and the centre line
// bends with it.
const SOLE_PRINT: Record<Asymmetry, { outline: string; axis: string }> = {
  [Asymmetry.Low]: {
    outline:
      "M10 2 C14 2 16 6 16 11 C16 15 14 17 13.5 20 C13 24 12.5 26 10 26 C7.5 26 6.5 24 6.5 21 C6.5 18 5 16 4.5 12 C4 6 6 2 10 2 Z",
    axis: "M10 23 Q10 12 10 5",
  },
  [Asymmetry.Moderate]: {
    outline:
      "M7.5 2 C12.5 1.8 16 6 16 11 C16 15 14 17 13.5 20 C13 24 12.5 26 10 26 C7.5 26 6.5 24 6.5 21 C6.5 18 4.7 15.5 4.2 11.5 C3.8 6.5 4.5 2.2 7.5 2 Z",
    axis: "M10 23 Q10.2 12 7.8 5",
  },
  [Asymmetry.High]: {
    outline:
      "M5 2.5 C11 1.5 16 6 16 11 C16 15 14 17 13.5 20 C13 24 12.5 26 10 26 C7.5 26 6.5 24 6.5 21 C6.5 18 4.5 15 4 11 C3.6 7 3 3 5 2.5 Z",
    axis: "M10 23 Q10.5 12 5.6 5.5",
  },
};

export function AsymmetryGlyph({ value }: { value: Asymmetry }) {
  const { outline, axis } = SOLE_PRINT[value];
  return (
    <svg
      viewBox="1.5 0 17 28"
      className="h-4 w-2.5 shrink-0 sm:h-5 sm:w-3"
      aria-hidden="true"
      fill="currentColor"
      fillOpacity={0.25}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={outline} />
      <path d={axis} fill="none" strokeWidth={1.5} />
    </svg>
  );
}

export function ArrowGlyph({ up }: { up: boolean }) {
  return (
    <svg
      viewBox="0 0 12 14"
      className="h-3 w-2.5 shrink-0"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d={up ? "M6 0 L12 7 H8 V14 H4 V7 H0 Z" : "M6 14 L12 7 H8 V0 H4 V7 H0 Z"} />
    </svg>
  );
}

export function CheckGlyph() {
  return (
    <svg
      viewBox="0 0 14 12"
      className="h-2.5 w-3 shrink-0"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1.5 6.5 L5 10 L12.5 2" />
    </svg>
  );
}

export function StatsGlyph() {
  return (
    <svg
      viewBox="0 0 16 14"
      className="h-4 w-4.5 shrink-0"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M1 7 H4.5 V14 H1 Z M6.25 0 H9.75 V14 H6.25 Z M11.5 4 H15 V14 H11.5 Z" />
    </svg>
  );
}
