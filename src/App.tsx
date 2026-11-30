import { useState } from "react";
import { GameState, newGame } from "./Game";
import { getRandomShoe } from "./Shoe";

function App() {
  const [game, setGame] = useState(() => newGame(getRandomShoe()));
  const onGuess = (shoe: Shoe) => setGame((g) => makeGuess(g, shoe));

  return (
    <>
      <p>Hello World!</p>
    </>
  );
}

export default App;
