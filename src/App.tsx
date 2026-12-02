import { useEffect, useMemo, useRef, useState } from "react";
import { makeGuess, newGame, type GameState } from "./Game";
import { type Shoe } from "./Shoe";
import { getRandomShoe, getAllShoes } from "./GetShoe";
import { ColumnHeadings, EmptyRow, GuessRow } from "./components/GuessRow";
import { HelpDialog } from "./components/HelpDialog";
import { ShoePicker } from "./components/ShoePicker";

const SEEN_HELP_KEY = "shoedle-seen-help";

function App() {
  const shoes = useMemo(() => getAllShoes(), []);
  const [game, setGame] = useState<GameState>(() => newGame(getRandomShoe()));
  const [round, setRound] = useState(0);
  const helpRef = useRef<HTMLDialogElement>(null);

  // Show the rules once, on a player's first visit.
  useEffect(() => {
    if (localStorage.getItem(SEEN_HELP_KEY)) return;
    localStorage.setItem(SEEN_HELP_KEY, "1");
    helpRef.current?.showModal();
  }, []);

  const onGuess = (shoe: Shoe) => setGame((g) => makeGuess(g, shoe));
  const playAgain = () => {
    setGame(newGame(getRandomShoe()));
    setRound((r) => r + 1);
  };

  const used = game.guessResults.length;
  const playing = game.gameStatus === "playing";
  const emptyRows = Math.max(game.totalGuesses - used, 0);

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto grid h-14 max-w-[640px] grid-cols-[2.5rem_1fr_2.5rem] items-center px-3">
          <span />
          <h1 className="text-center text-[1.75rem] font-extrabold tracking-tight">Shoedle</h1>
          <button
            type="button"
            onClick={() => helpRef.current?.showModal()}
            aria-label="How to play"
            className="flex size-10 items-center justify-center rounded-full border-2 border-ink text-lg font-bold hover:bg-[#eceeef]"
          >
            ?
          </button>
        </div>
      </header>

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
            <Result game={game} onPlayAgain={playAgain} />
          )}
        </section>
      </main>

      <HelpDialog dialogRef={helpRef} />
    </>
  );
}

function Result({ game, onPlayAgain }: { game: GameState; onPlayAgain: () => void }) {
  const won = game.gameStatus === "won";
  const tries = game.guessResults.length;
  const answer = `${game.shoe.brand} ${game.shoe.name}`;

  const heading = won ? (tries === 1 ? "Flashed it!" : `Sent in ${tries}!`) : "Out of guesses";
  const body = won ? `It was the ${answer}.` : `The shoe was the ${answer}.`;

  return (
    <div className="result-in text-center">
      <h2 className="text-2xl font-extrabold">{heading}</h2>
      <p className="mt-1 text-base">{body}</p>
      <button
        type="button"
        autoFocus
        onClick={onPlayAgain}
        className="mt-5 rounded-full bg-hit px-8 py-3 text-base font-bold text-white hover:brightness-110"
      >
        Play again
      </button>
    </div>
  );
}

export default App;
