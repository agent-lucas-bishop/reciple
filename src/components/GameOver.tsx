import type { Dish } from '../data/dishes';
import type { GameState, Stats } from '../utils/gameUtils';
import { generateShareText, getDailyDishNumber } from '../utils/gameUtils';

interface Props {
  dish: Dish;
  state: GameState;
  stats: Stats;
}

export default function GameOver({ dish, state, stats }: Props) {
  const dishNumber = getDailyDishNumber();

  const handleShare = async () => {
    const text = generateShareText(state, dishNumber);
    try {
      await navigator.clipboard.writeText(text);
      alert('Copied to clipboard!');
    } catch {
      prompt('Copy your results:', text);
    }
  };

  const winPct = stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;
  const maxDist = Math.max(...stats.distribution, 1);

  return (
    <div className="game-over">
      <div className="game-over-header">
        {state.won ? (
          <>
            <h2 className="game-over-title win">🎉 Delicious!</h2>
            <p>You got it in {state.guesses.length} {state.guesses.length === 1 ? 'guess' : 'guesses'}!</p>
          </>
        ) : (
          <>
            <h2 className="game-over-title lose">😔 Not this time!</h2>
            <p>The dish was...</p>
          </>
        )}
      </div>

      <div className="dish-reveal">
        <h3 className="dish-name">{dish.name}</h3>
        <span className="dish-cuisine">{dish.cuisine} cuisine</span>
        <p className="dish-fact">💡 {dish.funFact}</p>
        <a
          href={dish.recipeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="recipe-link"
        >
          👩‍🍳 Try the recipe →
        </a>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <div className="stat-number">{stats.played}</div>
          <div className="stat-label">Played</div>
        </div>
        <div className="stat">
          <div className="stat-number">{winPct}%</div>
          <div className="stat-label">Win %</div>
        </div>
        <div className="stat">
          <div className="stat-number">{stats.currentStreak}</div>
          <div className="stat-label">Streak</div>
        </div>
        <div className="stat">
          <div className="stat-number">{stats.maxStreak}</div>
          <div className="stat-label">Max</div>
        </div>
      </div>

      <div className="distribution">
        <h4>Guess Distribution</h4>
        {stats.distribution.map((count, i) => (
          <div key={i} className="dist-row">
            <span className="dist-label">{i + 1}</span>
            <div className="dist-bar-bg">
              <div
                className="dist-bar"
                style={{ width: `${Math.max((count / maxDist) * 100, 8)}%` }}
              >
                {count}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button onClick={handleShare} className="share-button">
        📋 Share Results
      </button>
    </div>
  );
}
