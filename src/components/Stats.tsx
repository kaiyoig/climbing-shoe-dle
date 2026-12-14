import type { RefObject } from "react";
import type { Mode } from "../App";
import type { ShoedleStats } from "../Stats";
import { Dialog } from "./Dialog";

// A streak is a filled tile, coloured like the board: green while it's alive,
// gray once it's broken. Everything else is an outlined square.
function Stat({
  label,
  value,
  streak = false,
}: {
  label: string;
  value: number | string | null;
  streak?: boolean;
}) {
  const square = !streak
    ? "border-2 border-line-strong"
    : value
      ? "bg-hit text-white"
      : "bg-miss text-white";

  return (
    // Reversed so the label sits under its square but is still read out first.
    <div className="flex max-w-18 min-w-0 flex-1 flex-col-reverse justify-end gap-1.5">
      <dt className="condensed text-center text-xs leading-tight text-ink-soft">
        {label}
      </dt>
      <dd
        className={`condensed flex aspect-square items-center justify-center text-xl font-extrabold sm:text-2xl ${square}`}
      >
        {value ?? (
          <>
            <span aria-hidden="true">–</span>
            <span className="sr-only">none yet</span>
          </>
        )}
      </dd>
    </div>
  );
}

/** A row of stats. Pass `mode` to show only that mode's streak. */
export function StatsRow({
  stats,
  mode,
}: {
  stats: ShoedleStats;
  mode?: Mode;
}) {
  return (
    <dl className="flex justify-center gap-1.5 sm:gap-3">
      {mode !== "unlimited" && (
        <Stat label="Daily streak" value={stats.dailyStreak} streak />
      )}
      {mode !== "daily" && (
        <Stat label="Unlimited streak" value={stats.unlimStreak} streak />
      )}
      <Stat label="Games played" value={stats.totalGames} />
      <Stat label="Fewest guesses" value={stats.shortestGame} />
      <Stat
        label="Average guesses"
        value={stats.averageGame?.toFixed(1) ?? null}
      />
    </dl>
  );
}

export function StatsDialog({
  dialogRef,
  stats,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  stats: ShoedleStats;
}) {
  return (
    <Dialog dialogRef={dialogRef} title="Your stats">
      <div className="mt-5">
        <StatsRow stats={stats} />
      </div>
      <p className="mt-5 border-t border-line pt-4 text-sm text-ink-soft">
        {stats.totalGames === 0
          ? "Finish a game to start your stats."
          : "Games and guesses count both modes together."}
      </p>
    </Dialog>
  );
}
