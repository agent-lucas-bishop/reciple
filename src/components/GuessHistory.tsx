import type { GuessResult } from '../utils/gameUtils';

interface Props {
  guesses: GuessResult[];
  maxGuesses: number;
}

export default function GuessHistory({ guesses, maxGuesses }: Props) {
  if (guesses.length === 0) return null;

  return (
    <div className="guess-history">
      <h3 className="guess-history-title">Your Guesses</h3>
      {guesses.map((g, i) => (
        <div key={i} className={`guess-row ${g.correct ? 'guess-correct' : ''}`}>
          <span className="guess-number">{i + 1}</span>
          <span className="guess-name">{g.guess}</span>
          <div className="guess-badges">
            {g.correct ? (
              <span className="badge badge-correct">✅ Correct!</span>
            ) : (
              <>
                <span className={`badge ${g.cuisineMatch ? 'badge-match' : 'badge-miss'}`}>
                  {g.cuisineMatch ? '🟡 Cuisine' : '❌ Cuisine'}
                </span>
                <span className={`badge ${g.regionMatch ? 'badge-match' : 'badge-miss'}`}>
                  {g.regionMatch ? '🟠 Region' : '❌ Region'}
                </span>
              </>
            )}
          </div>
        </div>
      ))}
      <div className="guesses-remaining">
        {maxGuesses - guesses.length > 0
          ? `${maxGuesses - guesses.length} guesses remaining`
          : ''}
      </div>
    </div>
  );
}
