import './GamutWarning.css';

export default function GamutWarning() {
  return (
    <div className="gamut-warning" role="alert" aria-live="polite">
      <span className="gamut-warning__icon">⚠</span>
      <span className="gamut-warning__text">
        This color is outside the sRGB gamut. Showing the nearest displayable color.
      </span>
    </div>
  );
}
