import { useState, useEffect } from 'react';
import Chalkboard from './components/Chalkboard';
import GuessInput from './components/GuessInput';
import GuessHistory from './components/GuessHistory';
import GameOver from './components/GameOver';
import type { GameState, Stats } from './utils/gameUtils';
import {
  getDailyDish,
  getDailyDishNumber,
  evaluateGuess,
  MAX_GUESSES,
  getInitialState,
  getStats,
  updateStats,
  loadGameState,
  saveGameState,
} from './utils/gameUtils';

function App() {
  const dish = getDailyDish();
  const dishNumber = getDailyDishNumber();

  const [state, setState] = useState<GameState>(() => {
    return loadGameState() || getInitialState();
  });
  const [stats, setStats] = useState<Stats>(getStats);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  const handleGuess = (guess: string) => {
    if (state.gameOver) return;
    // Don't allow duplicate guesses
    if (state.guesses.some(g => g.guess.toLowerCase() === guess.toLowerCase())) return;

    const result = evaluateGuess(guess, dish);
    const newGuesses = [...state.guesses, result];
    const won = result.correct;
    const gameOver = won || newGuesses.length >= MAX_GUESSES;
    const newRevealed = won
      ? dish.ingredients.length
      : Math.min(state.ingredientsRevealed + 1, dish.ingredients.length);

    const newState: GameState = {
      ...state,
      guesses: newGuesses,
      ingredientsRevealed: newRevealed,
      gameOver,
      won,
    };
    setState(newState);

    if (gameOver) {
      const newStats = updateStats(won, newGuesses.length);
      setStats(newStats);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <button className="icon-button" onClick={() => setShowHelp(h => !h)} title="How to play">
            ?
          </button>
        </div>
        <div className="header-center">
          <h1 className="logo">🧑‍🍳 Reciple</h1>
          <span className="subtitle">#{dishNumber}</span>
        </div>
        <div className="header-right" />
      </header>

      {showHelp && (
        <div className="help-modal" onClick={() => setShowHelp(false)}>
          <div className="help-content" onClick={e => e.stopPropagation()}>
            <h2>How to Play</h2>
            <p>Guess the mystery dish from its ingredients!</p>
            <ul>
              <li>Ingredients are revealed one by one, from most generic to most distinctive.</li>
              <li>You have <strong>6 guesses</strong>.</li>
              <li>After each wrong guess, a new ingredient is revealed.</li>
              <li>🟡 = same cuisine &nbsp; 🟠 = same region</li>
              <li>A new dish every day!</li>
            </ul>
            <button className="close-help" onClick={() => setShowHelp(false)}>Got it!</button>
          </div>
        </div>
      )}

      <main className="main">
        <Chalkboard
          ingredients={dish.ingredients}
          revealed={state.ingredientsRevealed}
        />

        {!state.gameOver && (
          <>
            <GuessInput onGuess={handleGuess} disabled={state.gameOver} />
            <GuessHistory guesses={state.guesses} maxGuesses={MAX_GUESSES} />
          </>
        )}

        {state.gameOver && (
          <>
            <GuessHistory guesses={state.guesses} maxGuesses={MAX_GUESSES} />
            <GameOver dish={dish} state={state} stats={stats} />
          </>
        )}
      </main>

      <footer className="footer">
        A daily food guessing game
      </footer>
    </div>
  );
}

export default App;
