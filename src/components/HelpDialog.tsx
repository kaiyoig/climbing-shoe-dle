import type { ReactNode, RefObject } from "react";
import type { Mode } from "../App";
import { Dialog } from "./Dialog";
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
    <Dialog dialogRef={dialogRef} title="How to play">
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
    </Dialog>
  );
}
