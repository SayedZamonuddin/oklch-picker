import { useState, useCallback } from 'react';
import GamutWarning from './GamutWarning';
import ColorInput from './ColorInput';
import './ColorPreview.css';

export default function ColorPreview({ displayColor, oklchString, rgbString, hexString, isInGamut, onColorParsed }) {
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = useCallback(async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1500);
    } catch {
      // clipboard API may fail in non-secure contexts
    }
  }, []);

  const checkerboard = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Crect width='12' height='12' fill='%23444'/%3E%3Crect x='12' y='12' width='12' height='12' fill='%23444'/%3E%3Crect x='12' width='12' height='12' fill='%23333'/%3E%3Crect y='12' width='12' height='12' fill='%23333'/%3E%3C/svg%3E")`;

  return (
    <div className="color-preview">
      <div className="color-preview__swatch-container">
        <div
          className="color-preview__swatch"
          style={{
            backgroundImage: `linear-gradient(${displayColor}, ${displayColor}), ${checkerboard}`,
            backgroundSize: 'cover, 24px 24px',
          }}
        >
          {!isInGamut && (
            <span className="color-preview__gamut-badge" title="Outside sRGB gamut">⚠</span>
          )}
        </div>
      </div>

      {!isInGamut && <GamutWarning />}

      <div className="color-preview__values">
        <button
          className="color-preview__value-row"
          onClick={() => copyToClipboard(oklchString, 'oklch')}
          title="Click to copy OKLCH"
        >
          <span className="color-preview__value-label">OKLCH</span>
          <code className="color-preview__value-text">{oklchString}</code>
          <span className="color-preview__copy-hint">
            {copiedField === 'oklch' ? 'Copied!' : 'Copy'}
          </span>
        </button>

        <button
          className="color-preview__value-row"
          onClick={() => copyToClipboard(rgbString, 'rgb')}
          title="Click to copy RGB"
        >
          <span className="color-preview__value-label">
            RGB{!isInGamut && <span className="color-preview__mapped-tag">(mapped)</span>}
          </span>
          <code className="color-preview__value-text">{rgbString}</code>
          <span className="color-preview__copy-hint">
            {copiedField === 'rgb' ? 'Copied!' : 'Copy'}
          </span>
        </button>

        <button
          className="color-preview__value-row"
          onClick={() => copyToClipboard(hexString, 'hex')}
          title="Click to copy HEX"
        >
          <span className="color-preview__value-label">
            HEX{!isInGamut && <span className="color-preview__mapped-tag">(mapped)</span>}
          </span>
          <code className="color-preview__value-text">{hexString}</code>
          <span className="color-preview__copy-hint">
            {copiedField === 'hex' ? 'Copied!' : 'Copy'}
          </span>
        </button>
      </div>

      <ColorInput onColorParsed={onColorParsed} />
    </div>
  );
}
