export function parseHash(hash) {
  if (!hash || hash.length < 2) return null;
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  const parts = raw.split(',');
  if (parts.length < 3) return null;

  const l = parseFloat(parts[0]);
  const c = parseFloat(parts[1]);
  const h = parseFloat(parts[2]);
  const a = parts.length >= 4 ? parseFloat(parts[3]) / 100 : 1;

  if ([l, c, h, a].some(Number.isNaN)) return null;

  return {
    l: clamp(l, 0, 1),
    c: clamp(c, 0, 0.4),
    h: ((h % 360) + 360) % 360,
    a: clamp(a, 0, 1),
  };
}

export function toHash(l, c, h, a) {
  const lStr = round(l, 4);
  const cStr = round(c, 4);
  const hStr = round(h, 2);
  const aStr = round(a * 100, 0);
  return `#${lStr},${cStr},${hStr},${aStr}`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function round(value, decimals) {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
