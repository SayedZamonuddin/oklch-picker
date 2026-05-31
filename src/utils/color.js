import { oklch, rgb, formatHex, displayable, toGamut, parse, formatRgb as culoriFormatRgb } from 'culori';

export function oklchToRgb(l, c, h, a = 1) {
  const color = { mode: 'oklch', l, c, h, alpha: a };
  const converted = rgb(color);
  return converted;
}

export function parseColorInput(str) {
  if (!str || !str.trim()) return null;
  try {
    const parsed = parse(str.trim());
    if (!parsed) return null;
    const asOklch = oklch(parsed);
    if (!asOklch) return null;
    return {
      l: clamp(asOklch.l ?? 0, 0, 1),
      c: clamp(asOklch.c ?? 0, 0, 0.4),
      h: asOklch.h ?? 0,
      a: asOklch.alpha ?? 1,
    };
  } catch {
    return null;
  }
}

export function isInSrgbGamut(l, c, h) {
  return displayable({ mode: 'oklch', l, c, h });
}

export function gamutMap(l, c, h, a = 1) {
  const color = { mode: 'oklch', l, c, h, alpha: a };
  const mapped = toGamut('rgb')(color);
  return mapped;
}

export function formatOklch(l, c, h, a = 1) {
  const lStr = round(l, 4);
  const cStr = round(c, 4);
  const hStr = round(h, 2);
  if (a < 1) {
    return `oklch(${lStr} ${cStr} ${hStr} / ${round(a, 2)})`;
  }
  return `oklch(${lStr} ${cStr} ${hStr})`;
}

export function formatRgb(rgbColor) {
  if (!rgbColor) return 'rgb(0, 0, 0)';
  const r = Math.round(clamp((rgbColor.r ?? 0) * 255, 0, 255));
  const g = Math.round(clamp((rgbColor.g ?? 0) * 255, 0, 255));
  const b = Math.round(clamp((rgbColor.b ?? 0) * 255, 0, 255));
  const a = rgbColor.alpha ?? 1;
  if (a < 1) {
    return `rgba(${r}, ${g}, ${b}, ${round(a, 2)})`;
  }
  return `rgb(${r}, ${g}, ${b})`;
}

export function toHex(rgbColor) {
  if (!rgbColor) return '#000000';
  return formatHex(rgbColor);
}

export function generateGradient(channel, l, c, h, a) {
  const stops = 21;
  const colors = [];

  for (let i = 0; i < stops; i++) {
    const t = i / (stops - 1);
    let sl = l, sc = c, sh = h, sa = a;

    switch (channel) {
      case 'l': sl = t; break;
      case 'c': sc = t * 0.4; break;
      case 'h': sh = t * 360; break;
      case 'a': sa = t; break;
    }

    const pct = round(t * 100, 1);

    if (channel === 'a') {
      const mapped = gamutMap(sl, sc, sh, sa);
      const r = Math.round(clamp((mapped.r ?? 0) * 255, 0, 255));
      const g = Math.round(clamp((mapped.g ?? 0) * 255, 0, 255));
      const b = Math.round(clamp((mapped.b ?? 0) * 255, 0, 255));
      colors.push(`rgba(${r}, ${g}, ${b}, ${round(sa, 2)}) ${pct}%`);
    } else {
      colors.push(`oklch(${round(sl, 4)} ${round(sc, 4)} ${round(sh, 2)}) ${pct}%`);
    }
  }

  return `linear-gradient(to right, ${colors.join(', ')})`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function round(value, decimals) {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
