import { useState, useRef, useEffect } from 'react';
import { getAllDishNames } from '../utils/gameUtils';

interface Props {
  onGuess: (guess: string) => void;
  disabled: boolean;
}

export default function GuessInput({ onGuess, disabled }: Props) {
  const [value, setValue] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedIdx, setSelectedIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const allNames = getAllDishNames();

  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  const handleChange = (val: string) => {
    setValue(val);
    setSelectedIdx(-1);
    if (val.length < 2) {
      setSuggestions([]);
      return;
    }
    const lower = val.toLowerCase();
    setSuggestions(
      allNames.filter(n => n.toLowerCase().includes(lower)).slice(0, 6)
    );
  };

  const submit = (name: string) => {
    if (!name.trim()) return;
    const match = allNames.find(n => n.toLowerCase() === name.toLowerCase());
    if (!match) return;
    onGuess(match);
    setValue('');
    setSuggestions([]);
    setSelectedIdx(-1);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx(i => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIdx >= 0 && suggestions[selectedIdx]) {
        submit(suggestions[selectedIdx]);
      } else if (suggestions.length === 1) {
        submit(suggestions[0]);
      } else {
        submit(value);
      }
    } else if (e.key === 'Escape') {
      setSuggestions([]);
    }
  };

  return (
    <div className="guess-input-wrapper">
      <div className="guess-input-container">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => handleChange(e.target.value)}
          onKeyDown={handleKey}
          placeholder={disabled ? "Game over!" : "Guess the dish..."}
          disabled={disabled}
          className="guess-input"
          autoComplete="off"
        />
        <button
          onClick={() => {
            if (selectedIdx >= 0 && suggestions[selectedIdx]) {
              submit(suggestions[selectedIdx]);
            } else {
              submit(value);
            }
          }}
          disabled={disabled || !value.trim()}
          className="guess-button"
        >
          Guess
        </button>
      </div>
      {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((s, i) => (
            <div
              key={s}
              className={`suggestion-item ${i === selectedIdx ? 'suggestion-selected' : ''}`}
              onClick={() => submit(s)}
              onMouseEnter={() => setSelectedIdx(i)}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
