import { useState } from 'react';
import { parseColorInput } from '../utils/color';
import './ColorInput.css';

export default function ColorInput({ onColorParsed }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = () => {
    if (!value.trim()) {
      setError(false);
      return;
    }
    const parsed = parseColorInput(value);
    if (parsed) {
      onColorParsed(parsed);
      setError(false);
      setValue('');
    } else {
      setError(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="color-input">
      <input
        className={`color-input__field ${error ? 'color-input__field--error' : ''}`}
        type="text"
        value={value}
        onChange={(e) => { setValue(e.target.value); setError(false); }}
        onBlur={handleSubmit}
        onKeyDown={handleKeyDown}
        placeholder="Paste any color — oklch, rgb, hex, hsl…"
        aria-label="Color input"
      />
      {error && (
        <span className="color-input__error">Invalid color format</span>
      )}
    </div>
  );
}
