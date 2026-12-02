import type { CSSProperties, ReactNode } from "react";
import type { Direction, GuessResult, Match } from "../Compare";
import {
  ArrowGlyph,
  AsymmetryGlyph,
  CheckGlyph,
  DownturnGlyph,
} from "./Glyphs";

// On phones the shoe name sits on its own line above eight square tiles.
// From sm up it becomes a wide first tile in a single row of nine.
export const BOARD_GRID =
  "grid grid-cols-8 gap-1 sm:gap-1.5 sm:grid-cols-[minmax(0,2.2fr)_repeat(8,minmax(0,1fr))]";

// overflow-hidden lets aspect-square win over tall content, so a tile never
// stretches its row.
const TILE_BASE =
  "tile flex aspect-square min-w-0 flex-col items-center justify-center overflow-hidden p-0.5 text-center";

// Values that won't fit a tile at full size (too long overall, or with a word
// too wide for one line, like "Aggressive") get a smaller font.
const isLong = (value: string) =>
  value.length > 14 || value.split(" ").some((w) => w.length > 8);
// Names longer than this get condensed so they fit in the name tile.
const LONG_NAME = 14;

type Hint = { higher: string; lower: string };

function Tile({
  index,
  label,
  state,
  hint,
  long = false,
  children,
}: {
  index: number;
  label: string;
  state: Match | Direction;
  hint?: Hint;
  long?: boolean;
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
      className={`${TILE_BASE} gap-0 text-white sm:gap-0.5 ${hit ? "bg-hit" : "bg-miss"}`}
      style={{ "--i": index } as CSSProperties}
      title={`${label}: ${verdict}`}
    >
      <span className="sr-only">{label}: </span>
      <span
        className={`condensed flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-0.5 leading-none font-bold break-words sm:leading-[1.1] ${
          long ? "text-[8px] sm:text-[11px]" : "text-[10px] sm:text-[13px]"
        }`}
      >
        {children}
      </span>
      <span className="flex h-3 shrink-0 items-center sm:h-3.5">
        {hit && <CheckGlyph />}
        {state === "higher" && <ArrowGlyph up />}
        {state === "lower" && <ArrowGlyph up={false} />}
      </span>
      <span className="sr-only">, {verdict}</span>
    </div>
  );
}

export function GuessRow({
  result,
  won,
}: {
  result: GuessResult;
  won: boolean;
}) {
  const shoe = result.shoeGuessed;
  const named = result.name === "correct";
  const longName = shoe.name.length > LONG_NAME;

  return (
    <li className={`${BOARD_GRID} ${won ? "row-won" : ""}`}>
      {/* From sm up the text is absolutely placed, so the squares alone set the row height. */}
      <div
        className={`tile relative col-span-8 min-w-0 px-0.5 text-sm sm:col-span-1 sm:overflow-hidden sm:px-0 sm:text-white ${
          named ? "sm:bg-hit" : "sm:bg-miss"
        }`}
      >
        <div className="flex flex-wrap items-baseline gap-x-1.5 sm:absolute sm:inset-0 sm:flex-col sm:flex-nowrap sm:items-start sm:justify-center sm:px-2.5">
          <span
            className={`font-bold sm:order-2 sm:line-clamp-3 sm:leading-tight ${
              longName ? "sm:condensed sm:text-sm" : "sm:text-base"
            }`}
          >
            {shoe.name}
          </span>
          <span className="text-ink-soft sm:order-1 sm:truncate sm:text-xs sm:text-white/80">
            {shoe.brand}
          </span>
          <span className="sr-only">
            {named ? ", the answer" : ", not the answer"}
          </span>
        </div>
      </div>

      <Tile
        index={1}
        label="Brand"
        state={result.brand}
        long={isLong(shoe.brand)}
      >
        {shoe.brand}
      </Tile>
      <Tile
        index={2}
        label="Rubber"
        state={result.rubber}
        long={isLong(shoe.rubber)}
      >
        {shoe.rubber}
      </Tile>
      <Tile
        index={3}
        label="Asymmetry"
        state={result.asymmetry}
        long={isLong(shoe.asymmetry)}
        hint={{
          higher: "answer is more asymmetric",
          lower: "answer is less asymmetric",
        }}
      >
        <AsymmetryGlyph value={shoe.asymmetry} />
        {shoe.asymmetry}
      </Tile>
      <Tile
        index={4}
        label="Downturn"
        state={result.downturn}
        long={isLong(shoe.downturn)}
        hint={{
          higher: "answer is more downturned",
          lower: "answer is flatter",
        }}
      >
        <DownturnGlyph value={shoe.downturn} />
        {shoe.downturn}
      </Tile>
      <Tile
        index={5}
        label="Volume"
        state={result.volume}
        long={isLong(shoe.volume)}
      >
        {shoe.volume}
      </Tile>
      <Tile
        index={6}
        label="Closure"
        state={result.closure}
        long={isLong(shoe.closure)}
      >
        {shoe.closure}
      </Tile>
      <Tile
        index={7}
        label="Released"
        state={result.releaseYear}
        hint={{ higher: "answer is newer", lower: "answer is older" }}
      >
        <span className="text-sm sm:text-base">{shoe.year}</span>
      </Tile>
      <Tile
        index={8}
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
      <div className="col-span-8 h-5 sm:hidden" />
      <div className={`hidden border-2 sm:block ${border}`} />
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className={`aspect-square border-2 ${border}`} />
      ))}
    </li>
  );
}

export function ColumnHeadings() {
  const cols = [
    "Shoe",
    "Brand",
    "Rubber",
    "Asymmetry",
    "Downturn",
    "Volume",
    "Closure",
    "Released",
    "Price",
  ];
  return (
    <div
      className={`${BOARD_GRID} condensed pb-1.5 text-xs text-ink-soft`}
      aria-hidden="true"
    >
      {cols.map((c) => (
        <span
          key={c}
          className={c === "Shoe" ? "hidden pl-2.5 sm:block" : "text-center"}
        >
          {c}
        </span>
      ))}
    </div>
  );
}
