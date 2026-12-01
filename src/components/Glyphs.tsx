import { Asymmetry, Downturn } from "../Shoe";

// Side view of the sole, heel on the left. Flat shoes sit level; downturned
// shoes arch through the midfoot and hook the toe down.
const SOLE: Record<Downturn, string> = {
  [Downturn.Flat]: "M3 15 L37 15",
  [Downturn.Moderate]: "M3 15 Q20 7 37 15",
  [Downturn.Aggressive]: "M3 16 Q15 0 37 13",
};

export function DownturnGlyph({ value }: { value: Downturn }) {
  return (
    <svg
      viewBox="0 0 40 20"
      className="h-3 w-6 shrink-0 sm:h-3.5 sm:w-7"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={SOLE[value]} />
    </svg>
  );
}

// Top view of a right shoe. The toe swings toward the big toe as asymmetry rises.
const SKEW: Record<Asymmetry, number> = {
  [Asymmetry.Low]: 0,
  [Asymmetry.Moderate]: 13,
  [Asymmetry.High]: 26,
};

export function AsymmetryGlyph({ value }: { value: Asymmetry }) {
  return (
    <svg
      viewBox="-4 0 24 28"
      className="h-4 w-3.5 shrink-0 sm:h-5 sm:w-4"
      aria-hidden="true"
      fill="currentColor"
      fillOpacity={0.25}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinejoin="round"
    >
      <g transform={`translate(10 26) skewX(${SKEW[value]}) translate(-10 -26)`}>
        <path d="M10 2 C15 2 16 9 15.5 14 C15 20 14 25 10 25.5 C6 25 5 20 4.5 14 C4 9 5 2 10 2 Z" />
        <path d="M10 5 V22" strokeWidth={1.5} strokeLinecap="round" />
      </g>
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
