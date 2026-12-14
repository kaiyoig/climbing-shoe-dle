import { useEffect, useMemo, useRef, useState } from "react";
import { makeGuess, newGame, type GameState } from "./Game";
import { type Shoe } from "./Shoe";
import { getRandomShoe, getAllShoes, getDailyShoe } from "./GetShoe";
import { ColumnHeadings, EmptyRow, GuessRow } from "./components/GuessRow";
import { StatsGlyph } from "./components/Glyphs";
import { HelpDialog } from "./components/HelpDialog";
import { ShoePicker } from "./components/ShoePicker";
import { StatsDialog, StatsRow } from "./components/Stats";
import { fetchStats, updateStats, type ShoedleStats } from "./Stats";

const SEEN_HELP_KEY = "shoedle-seen-help";

export type Mode = "daily" | "unlimited";

const DAILY_HASH = "#/daily";
const UNLIMITED_HASH = "#/";

const HEADER_BUTTON =
  "flex size-10 items-center justify-center rounded-full border-2 border-ink text-lg font-bold hover:bg-[#eceeef]";

const modeFromHash = (): Mode =>
  window.location.hash === DAILY_HASH ? "daily" : "unlimited";

function App() {
  const [mode, setMode] = useState<Mode>(modeFromHash);
  const [stats, setStats] = useState<ShoedleStats>(fetchStats);
  const helpRef = useRef<HTMLDialogElement>(null);
  const statsRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onHashChange = () => setMode(modeFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Show the rules once, on a player's first visit.
  useEffect(() => {
    if (localStorage.getItem(SEEN_HELP_KEY)) return;
    localStorage.setItem(SEEN_HELP_KEY, "1");
    helpRef.current?.showModal();
  }, []);

  const openStats = () => {
    setStats(fetchStats()); // pick up games finished in another tab
    statsRef.current?.showModal();
  };

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto grid h-14 max-w-[640px] grid-cols-[2.5rem_1fr_2.5rem] items-center px-3">
          <button
            type="button"
            onClick={openStats}
            aria-label="Your stats"
            className={HEADER_BUTTON}
          >
            <StatsGlyph />
          </button>
          <h1 className="text-center text-[1.75rem] font-extrabold tracking-tight">
            Shoedle
          </h1>
          <button
            type="button"
            onClick={() => helpRef.current?.showModal()}
            aria-label="How to play"
            className={HEADER_BUTTON}
          >
            ?
          </button>
        </div>
        <nav
          aria-label="Game mode"
          className="mx-auto flex max-w-[640px] justify-center gap-6"
        >
          <ModeTab href={DAILY_HASH} current={mode === "daily"}>
            Daily
          </ModeTab>
          <ModeTab href={UNLIMITED_HASH} current={mode === "unlimited"}>
            Unlimited
          </ModeTab>
        </nav>
      </header>

      {/* Keyed by mode so switching tabs starts that mode fresh. */}
      <Shoedle
        key={mode}
        mode={mode}
        stats={stats}
        onGameOver={(game) => setStats(updateStats(game, mode === "daily"))}
      />

      <HelpDialog dialogRef={helpRef} mode={mode} />
      <StatsDialog dialogRef={statsRef} stats={stats} />
    </>
  );
}

function ModeTab({
  href,
  current,
  children,
}: {
  href: string;
  current: boolean;
  children: string;
}) {
  return (
    <a
      href={href}
      aria-current={current ? "page" : undefined}
      className={`-mb-px border-b-2 px-1 pb-2 text-base font-bold ${
        current
          ? "border-ink text-ink"
          : "border-transparent text-ink-soft hover:text-ink"
      }`}
    >
      {children}
    </a>
  );
}

function Shoedle({
  mode,
  stats,
  onGameOver,
}: {
  mode: Mode;
  stats: ShoedleStats;
  onGameOver: (game: GameState) => void;
}) {
  const getShoe = mode === "daily" ? getDailyShoe : getRandomShoe;
  const shoes = useMemo(() => getAllShoes(), []);
  const [game, setGame] = useState<GameState>(() => newGame(getShoe()));
  const [round, setRound] = useState(0);

  const onGuess = (shoe: Shoe) => {
    const next = makeGuess(game, shoe);
    if (next === game) return; // repeat guess or game already over
    setGame(next);
    if (next.gameStatus !== "playing") onGameOver(next);
  };
  const playAgain = () => {
    setGame(newGame(getShoe()));
    setRound((r) => r + 1);
  };

  const used = game.guessResults.length;
  const playing = game.gameStatus === "playing";
  const emptyRows = Math.max(game.totalGuesses - used, 0);

  return (
    <main className="mx-auto flex max-w-[640px] flex-col px-4 pt-6 pb-10">
      <section aria-label="Your guesses">
        <ColumnHeadings />
        <ol className="flex flex-col gap-1.5">
          {game.guessResults.map((r, i) => (
            <GuessRow
              key={`${round}-${r.shoeGuessed.brand}-${r.shoeGuessed.name}`}
              result={r}
              won={game.gameStatus === "won" && i === used - 1}
            />
          ))}
          {playing &&
            Array.from({ length: emptyRows }, (_, i) => (
              <EmptyRow key={`empty-${i}`} next={i === 0} />
            ))}
        </ol>
      </section>

      <section className="mx-auto mt-8 w-full max-w-md" aria-live="polite">
        {playing ? (
          <ShoePicker
            key={round}
            shoes={shoes}
            guessed={game.guessResults.map((r) => r.shoeGuessed)}
            onPick={onGuess}
            autoFocus={round > 0}
          />
        ) : (
          <Result
            game={game}
            mode={mode}
            stats={stats}
            onPlayAgain={playAgain}
          />
        )}
      </section>
    </main>
  );
}

function Result({
  game,
  mode,
  stats,
  onPlayAgain,
}: {
  game: GameState;
  mode: Mode;
  stats: ShoedleStats;
  onPlayAgain: () => void;
}) {
  const won = game.gameStatus === "won";
  const tries = game.guessResults.length;
  const answer = `${game.shoe.brand} ${game.shoe.name}`;

  const heading = won
    ? tries === 1
      ? "Flashed it!"
      : `Sent in ${tries}!`
    : "Out of guesses";
  const body = won ? `It was the ${answer}.` : `The shoe was the ${answer}.`;

  const buttonClass =
    "mt-6 inline-block rounded-full bg-hit px-8 py-3 text-base font-bold text-white hover:brightness-110";

  return (
    <div className="result-in text-center">
      <h2 className="text-2xl font-extrabold">{heading}</h2>
      <p className="mt-1 text-base">{body}</p>
      {mode === "daily" && (
        <p className="mt-1 text-base text-ink-soft">
          Come back tomorrow for a new shoe.
        </p>
      )}
      <div className="mt-6">
        <StatsRow stats={stats} mode={mode} />
      </div>
      {mode === "daily" ? (
        // The daily shoe can't be replayed, so offer unlimited instead.
        <a href={UNLIMITED_HASH} autoFocus className={buttonClass}>
          Play unlimited
        </a>
      ) : (
        <button
          type="button"
          autoFocus
          onClick={onPlayAgain}
          className={buttonClass}
        >
          Play again
        </button>
      )}
    </div>
  );
}

export default App;
