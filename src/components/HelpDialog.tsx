import type { ReactNode, RefObject } from "react";
import type { Mode } from "../App";
import { ArrowGlyph, CheckGlyph } from "./Glyphs";

function Swatch({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex size-8 shrink-0 items-center justify-center text-white ${className}`}
    >
      {children}
    </span>
  );
}

export function HelpDialog({
  dialogRef,
  mode,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  mode: Mode;
}) {
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="help-title"
      className="m-auto w-[min(92vw,30rem)] rounded-lg p-0 text-ink shadow-2xl"
      onClick={(e) => {
        // Clicking the backdrop closes the dialog.
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="px-6 pt-6 pb-7">
        <div className="flex items-start justify-between">
          <h2 id="help-title" className="text-2xl font-extrabold">
            How to play
          </h2>
          <form method="dialog">
            <button
              aria-label="Close"
              className="-mt-1 -mr-2 flex size-9 items-center justify-center rounded-full text-2xl leading-none hover:bg-[#eceeef]"
            >
              ×
            </button>
          </form>
        </div>
        <p className="mt-2 text-lg">Guess the climbing shoe in 5 tries.</p>
        <p className="mt-3 text-base">
          Each guess shows how its specs compare with the mystery shoe.
        </p>
        <ul className="mt-5 flex flex-col gap-3 text-base">
          <li className="flex items-center gap-3">
            <Swatch className="bg-hit">
              <CheckGlyph />
            </Swatch>
            Same as the mystery shoe.
          </li>
          <li className="flex items-center gap-3">
            <Swatch className="bg-miss">{null}</Swatch>
            Different from the mystery shoe.
          </li>
          <li className="flex items-center gap-3">
            <Swatch className="bg-miss">
              <ArrowGlyph up />
            </Swatch>
            The mystery shoe is newer, pricier, more asymmetric or more
            downturned.
          </li>
          <li className="flex items-center gap-3">
            <Swatch className="bg-miss">
              <ArrowGlyph up={false} />
            </Swatch>
            The mystery shoe is older, cheaper, less asymmetric or flatter.
          </li>
        </ul>
        <p className="mt-5 border-t border-line pt-4 text-sm text-ink-soft">
          {mode === "daily"
            ? "Daily: everyone gets the same shoe, and a new one is picked each day."
            : "Unlimited: a new shoe is picked each game."}
        </p>
      </div>
    </dialog>
  );
}
