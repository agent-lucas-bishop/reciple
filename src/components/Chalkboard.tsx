import { useEffect, useState } from 'react';

interface Props {
  ingredients: string[];
  revealed: number;
}

export default function Chalkboard({ ingredients, revealed }: Props) {
  const [animating, setAnimating] = useState(-1);

  useEffect(() => {
    setAnimating(revealed - 1);
    const t = setTimeout(() => setAnimating(-1), 600);
    return () => clearTimeout(t);
  }, [revealed]);

  return (
    <div className="chalkboard">
      <div className="chalkboard-inner">
        <h2 className="chalkboard-title">🧾 Ingredients</h2>
        <div className="ingredient-list">
          {ingredients.slice(0, revealed).map((ing, i) => (
            <div
              key={i}
              className={`ingredient-item ${i === animating ? 'ingredient-new' : ''}`}
            >
              <span className="ingredient-bullet">•</span>
              <span className="ingredient-text">{ing}</span>
            </div>
          ))}
          {Array.from({ length: ingredients.length - revealed }).map((_, i) => (
            <div key={`hidden-${i}`} className="ingredient-item ingredient-hidden">
              <span className="ingredient-bullet">•</span>
              <span className="ingredient-text">? ? ?</span>
            </div>
          ))}
        </div>
        <div className="chalkboard-footer">
          {revealed} of {ingredients.length} ingredients revealed
        </div>
      </div>
    </div>
  );
}
