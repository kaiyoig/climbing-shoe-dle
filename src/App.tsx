import { useMemo, useState } from "react";
import { makeGuess, newGame, type GameState } from "./Game";
import { getAllShoes, getRandomShoe, type Shoe } from "./Shoe";
import { ColumnHeadings, GuessRow } from "./components/GuessRow";
import { ShoePicker } from "./components/ShoePicker";

function App() {
  const shoes = useMemo(() => getAllShoes(), []);
  const [game, setGame] = useState<GameState>(() => newGame(getRandomShoe()));
  const [round, setRound] = useState(0);

  const onGuess = (shoe: Shoe) => setGame((g) => makeGuess(g, shoe));
  const playAgain = () => {
    setGame(newGame(getRandomShoe()));
    setRound((r) => r + 1);
  };

  const used = game.guessResults.length;
  const left = game.totalGuesses - used;
  const emptySlots = Math.max(left, 0);

  return (
    <main className="mx-auto max-w-[1040px] px-4 pt-10 pb-16 md:px-8 md:pt-16">
      <header className="mb-10 md:mb-12">
        <h1 className="wordmark text-[clamp(3.25rem,12vw,4.5rem)]">Shoedle</h1>
        <p className="mt-4 max-w-[52ch] text-lg leading-snug">
          Guess the climbing shoe in {game.totalGuesses} tries. Green tiles match the
          mystery shoe. Arrows point toward its shape, year and price.
        </p>
      </header>

      <section className="mb-8 max-w-xl" aria-live="polite">
        {game.gameStatus === "playing" ? (
          <>
            <ShoePicker
              key={round}
              shoes={shoes}
              guessed={game.guessResults.map((r) => r.shoeGuessed)}
              onPick={onGuess}
              autoFocus={round > 0}
            />
            <p className="mt-2 text-sm text-ink-soft">
              {left === 1 ? "Last guess." : `${left} guesses left.`}
            </p>
          </>
        ) : (
          <Result game={game} onPlayAgain={playAgain} />
        )}
      </section>

      <section aria-label="Your guesses">
        <ColumnHeadings />
        <ol className="flex flex-col gap-2.5">
          {game.guessResults.map((r) => (
            <GuessRow key={`${round}-${r.shoeGuessed.brand}-${r.shoeGuessed.name}`} result={r} />
          ))}
          {game.gameStatus === "playing" &&
            Array.from({ length: emptySlots }, (_, i) => (
              <li
                key={`slot-${i}`}
                className="shelf-slot flex h-14 items-center px-5 text-sm text-ink-soft lg:h-20"
                aria-hidden="true"
              >
                Guess {used + i + 1}
              </li>
            ))}
        </ol>
      </section>
    </main>
  );
}

function Result({ game, onPlayAgain }: { game: GameState; onPlayAgain: () => void }) {
  const won = game.gameStatus === "won";
  const tries = game.guessResults.length;
  const answer = `${game.shoe.brand} ${game.shoe.name}`;

  const heading = won ? (tries === 1 ? "Flashed it." : `Sent in ${tries}.`) : "Out of guesses.";
  const body = won ? `It was the ${answer}.` : `The shoe was the ${answer}.`;

  return (
    <div className={`sticker border-l-[10px] px-5 py-5 ${won ? "border-hit" : "border-miss"}`}>
      <h2 className="wordmark text-xl">{heading}</h2>
      <p className="mt-2 text-lg">{body}</p>
      <button
        type="button"
        autoFocus
        onClick={onPlayAgain}
        className="mt-5 rounded-[2px] bg-ink px-5 py-3 text-base font-bold text-white hover:bg-hit"
      >
        Play again
      </button>
    </div>
  );
}

export default App;
