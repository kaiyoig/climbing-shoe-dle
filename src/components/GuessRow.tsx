import type { CSSProperties, ReactNode } from "react";
import type { Direction, GuessResult, Match } from "../Compare";
import { ArrowGlyph, AsymmetryGlyph, CheckGlyph, DownturnGlyph } from "./Glyphs";

// Shared with the column headings so rows and headings always line up.
export const ROW_GRID =
  "lg:grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.05fr)_minmax(0,1.25fr)_minmax(0,0.75fr)_minmax(0,0.75fr)] lg:gap-1.5";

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
      className={`tile relative flex min-h-14 flex-col justify-center rounded-[2px] py-1.5 pr-7 pl-2.5 text-white ${
        hit ? "bg-hit" : "bg-miss"
      }`}
      style={{ "--i": index } as CSSProperties}
      title={`${label}: ${verdict}`}
    >
      <span className="text-xs text-white/70 lg:sr-only">{label}</span>
      <span className="condensed flex items-center gap-1.5 text-base leading-tight font-semibold">
        {children}
      </span>
      <span className="absolute top-2 right-2 lg:top-1/2 lg:-translate-y-1/2">
        {hit && <CheckGlyph />}
        {state === "higher" && <ArrowGlyph up />}
        {state === "lower" && <ArrowGlyph up={false} />}
      </span>
      <span className="sr-only">, {verdict}</span>
    </div>
  );
}

export function GuessRow({ result }: { result: GuessResult }) {
  const shoe = result.shoeGuessed;
  const named = result.name === "correct";

  return (
    <li className={`box-end p-2 pt-3 pb-3 ${ROW_GRID}`}>
      <div
        className={`sticker mb-1.5 flex flex-col justify-center border-l-[6px] px-3 py-1.5 lg:mb-0 ${
          named ? "border-hit" : "border-miss"
        }`}
      >
        <span className="text-xs text-ink-soft">{shoe.brand}</span>
        <span className="text-lg leading-tight font-extrabold">
          {shoe.name}
          <span className="sr-only">{named ? ", the answer" : ", not the answer"}</span>
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 lg:contents">
        <Tile index={0} label="Brand" state={result.brand}>
          {shoe.brand}
        </Tile>
        <Tile index={1} label="Rubber" state={result.rubber}>
          {shoe.rubber}
        </Tile>
        <Tile
          index={2}
          label="Asymmetry"
          state={result.asymmetry}
          hint={{ higher: "answer is more asymmetric", lower: "answer is less asymmetric" }}
        >
          <AsymmetryGlyph value={shoe.asymmetry} />
          {shoe.asymmetry}
        </Tile>
        <Tile
          index={3}
          label="Downturn"
          state={result.downturn}
          hint={{ higher: "answer is more downturned", lower: "answer is flatter" }}
        >
          <DownturnGlyph value={shoe.downturn} />
          {shoe.downturn}
        </Tile>
        <Tile
          index={4}
          label="Released"
          state={result.releaseYear}
          hint={{ higher: "answer is newer", lower: "answer is older" }}
        >
          {shoe.year}
        </Tile>
        <Tile
          index={5}
          label="Price"
          state={result.price}
          hint={{ higher: "answer costs more", lower: "answer costs less" }}
        >
          ${shoe.price}
        </Tile>
      </div>
    </li>
  );
}

export function ColumnHeadings() {
  const cols = ["Shoe", "Brand", "Rubber", "Asymmetry", "Downturn", "Released", "Price"];
  return (
    <div className={`hidden px-2 pb-2 text-sm text-ink-soft ${ROW_GRID}`} aria-hidden="true">
      {cols.map((c) => (
        <span key={c} className={c === "Shoe" ? "pl-[18px]" : "pl-2.5"}>
          {c}
        </span>
      ))}
    </div>
  );
}
