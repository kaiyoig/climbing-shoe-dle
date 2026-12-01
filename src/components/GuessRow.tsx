import type { CSSProperties, ReactNode } from "react";
import type { Direction, GuessResult, Match } from "../Compare";
import { ArrowGlyph, AsymmetryGlyph, CheckGlyph, DownturnGlyph } from "./Glyphs";

// On phones the shoe name sits on its own line above six square tiles.
// From sm up it becomes a wide first tile in a single row of seven.
export const BOARD_GRID =
  "grid grid-cols-6 gap-1.5 sm:grid-cols-[minmax(0,2.2fr)_repeat(6,minmax(0,1fr))]";

const TILE_BASE = "tile flex aspect-square flex-col items-center justify-center p-1 text-center";

type Hint = { higher: string; lower: string };

function Tile({
  index,
  label,
  state,
  hint,
  children,
}: {
  index: number;
  label: string;
  state: Match | Direction;
  hint?: Hint;
  children: ReactNode;
}) {
  const hit = state === "correct";
  const verdict = hit
    ? "match"
    : state === "higher"
      ? (hint?.higher ?? "")
      : state === "lower"
        ? (hint?.lower ?? "")
        : "no match";

  return (
    <div
      className={`${TILE_BASE} gap-0.5 text-white ${hit ? "bg-hit" : "bg-miss"}`}
      style={{ "--i": index } as CSSProperties}
      title={`${label}: ${verdict}`}
    >
      <span className="sr-only">{label}: </span>
      <span className="condensed flex flex-col items-center gap-0.5 text-[11px] leading-[1.1] font-bold sm:text-[13px]">
        {children}
      </span>
      <span className="flex h-3.5 items-center">
        {hit && <CheckGlyph />}
        {state === "higher" && <ArrowGlyph up />}
        {state === "lower" && <ArrowGlyph up={false} />}
      </span>
      <span className="sr-only">, {verdict}</span>
    </div>
  );
}

export function GuessRow({ result, won }: { result: GuessResult; won: boolean }) {
  const shoe = result.shoeGuessed;
  const named = result.name === "correct";

  return (
    <li className={`${BOARD_GRID} ${won ? "row-won" : ""}`}>
      <div
        className={`tile col-span-6 flex items-baseline gap-1.5 px-0.5 text-sm sm:col-span-1 sm:flex-col sm:items-start sm:justify-center sm:gap-0 sm:px-2.5 sm:text-white ${
          named ? "sm:bg-hit" : "sm:bg-miss"
        }`}
      >
        <span className="font-bold sm:order-2 sm:text-base sm:leading-tight">{shoe.name}</span>
        <span className="text-ink-soft sm:order-1 sm:text-xs sm:text-white/80">{shoe.brand}</span>
        <span className="sr-only">{named ? ", the answer" : ", not the answer"}</span>
      </div>

      <Tile index={1} label="Brand" state={result.brand}>
        {shoe.brand}
      </Tile>
      <Tile index={2} label="Rubber" state={result.rubber}>
        {shoe.rubber}
      </Tile>
      <Tile
        index={3}
        label="Asymmetry"
        state={result.asymmetry}
        hint={{ higher: "answer is more asymmetric", lower: "answer is less asymmetric" }}
      >
        <AsymmetryGlyph value={shoe.asymmetry} />
        {shoe.asymmetry}
      </Tile>
      <Tile
        index={4}
        label="Downturn"
        state={result.downturn}
        hint={{ higher: "answer is more downturned", lower: "answer is flatter" }}
      >
        <DownturnGlyph value={shoe.downturn} />
        {shoe.downturn}
      </Tile>
      <Tile
        index={5}
        label="Released"
        state={result.releaseYear}
        hint={{ higher: "answer is newer", lower: "answer is older" }}
      >
        <span className="text-sm sm:text-base">{shoe.year}</span>
      </Tile>
      <Tile
        index={6}
        label="Price"
        state={result.price}
        hint={{ higher: "answer costs more", lower: "answer costs less" }}
      >
        <span className="text-sm sm:text-base">${shoe.price}</span>
      </Tile>
    </li>
  );
}

/** An unused guess: outlined squares, darker for the row you're about to fill. */
export function EmptyRow({ next }: { next: boolean }) {
  const border = next ? "border-line-strong" : "border-line";
  return (
    <li className={BOARD_GRID} aria-hidden="true">
      <div className="col-span-6 h-5 sm:hidden" />
      <div className={`hidden border-2 sm:block ${border}`} />
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className={`aspect-square border-2 ${border}`} />
      ))}
    </li>
  );
}

export function ColumnHeadings() {
  const cols = ["Shoe", "Brand", "Rubber", "Asymmetry", "Downturn", "Released", "Price"];
  return (
    <div className={`${BOARD_GRID} condensed pb-1.5 text-xs text-ink-soft`} aria-hidden="true">
      {cols.map((c) => (
        <span key={c} className={c === "Shoe" ? "hidden pl-2.5 sm:block" : "text-center"}>
          {c}
        </span>
      ))}
    </div>
  );
}
