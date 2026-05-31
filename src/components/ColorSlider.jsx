import { useRef, useCallback, useEffect, useState } from 'react';
import './ColorSlider.css';

export default function ColorSlider({ label, value, min, max, step, onChange, gradient, formatValue, channel }) {
  const trackRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const displayValue = formatValue ? formatValue(value) : value;

  useEffect(() => {
    if (!dragging) {
      setInputValue(String(value));
    }
  }, [value, dragging]);

  const computeValue = useCallback((clientX) => {
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const raw = min + ratio * (max - min);
    const stepped = Math.round(raw / step) * step;
    return Math.max(min, Math.min(max, stepped));
  }, [min, max, step]);

  const handlePointerDown = useCallback((e) => {
    e.preventDefault();
    trackRef.current.setPointerCapture(e.pointerId);
    setDragging(true);
    onChange(computeValue(e.clientX));
  }, [computeValue, onChange]);

  const handlePointerMove = useCallback((e) => {
    if (!dragging) return;
    onChange(computeValue(e.clientX));
  }, [dragging, computeValue, onChange]);

  const handlePointerUp = useCallback(() => {
    setDragging(false);
  }, []);

  const handleKeyDown = useCallback((e) => {
    let newVal = value;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      newVal = Math.min(max, value + step);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      newVal = Math.max(min, value - step);
    } else if (e.key === 'Home') {
      newVal = min;
    } else if (e.key === 'End') {
      newVal = max;
    } else {
      return;
    }
    e.preventDefault();
    onChange(newVal);
  }, [value, min, max, step, onChange]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleInputBlur = () => {
    const parsed = parseFloat(inputValue);
    if (!Number.isNaN(parsed)) {
      onChange(Math.max(min, Math.min(max, parsed)));
    } else {
      setInputValue(typeof displayValue === 'number' ? String(displayValue) : displayValue);
    }
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.target.blur();
    }
  };

  const pct = ((value - min) / (max - min)) * 100;

  const checkerboard = channel === 'a'
    ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Crect width='8' height='8' fill='%23ccc'/%3E%3Crect x='8' y='8' width='8' height='8' fill='%23ccc'/%3E%3Crect x='8' width='8' height='8' fill='%23fff'/%3E%3Crect y='8' width='8' height='8' fill='%23fff'/%3E%3C/svg%3E")`
    : 'none';

  return (
    <div className="color-slider">
      <label className="color-slider__label">{label}</label>
      <div className="color-slider__track-wrapper">
        <div
          ref={trackRef}
          className="color-slider__track"
          role="slider"
          tabIndex={0}
          aria-label={`${label}: ${displayValue}`}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          style={{
            backgroundImage: checkerboard !== 'none' ? checkerboard : undefined,
            backgroundSize: checkerboard !== 'none' ? '16px 16px' : undefined,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
        >
          <div
            className="color-slider__gradient"
            style={{ background: gradient }}
          />
          <div
            className="color-slider__thumb"
            style={{ left: `${pct}%` }}
          />
        </div>
      </div>
      <input
        className="color-slider__input"
        type="number"
        value={inputValue}
        min={min}
        max={max}
        step={step}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        onKeyDown={handleInputKeyDown}
        aria-label={`${label} value`}
      />
    </div>
  );
}
