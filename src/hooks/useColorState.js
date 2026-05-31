import { useState, useMemo, useCallback } from 'react';
import { oklchToRgb, isInSrgbGamut, gamutMap, formatOklch, formatRgb, toHex, generateGradient } from '../utils/color';
import { useHashSync, getInitialColorFromHash } from './useHashSync';

const DEFAULTS = { l: 0.7, c: 0.15, h: 150, a: 1 };

export function useColorState() {
  const initial = getInitialColorFromHash() || DEFAULTS;

  const [l, setL] = useState(initial.l);
  const [c, setC] = useState(initial.c);
  const [h, setH] = useState(initial.h);
  const [a, setA] = useState(initial.a);

  const setAll = useCallback(({ l: nl, c: nc, h: nh, a: na }) => {
    setL(nl);
    setC(nc);
    setH(nh);
    setA(na);
  }, []);

  useHashSync(l, c, h, a, setAll);

  const isInGamut = useMemo(() => isInSrgbGamut(l, c, h), [l, c, h]);

  const rgbColor = useMemo(() => {
    if (isInGamut) return oklchToRgb(l, c, h, a);
    return gamutMap(l, c, h, a);
  }, [l, c, h, a, isInGamut]);

  const oklchString = useMemo(() => formatOklch(l, c, h, a), [l, c, h, a]);
  const rgbString = useMemo(() => formatRgb(rgbColor), [rgbColor]);
  const hexString = useMemo(() => toHex(rgbColor), [rgbColor]);

  const displayColor = useMemo(() => {
    const mapped = gamutMap(l, c, h, a);
    return formatRgb(mapped);
  }, [l, c, h, a]);

  const gradients = useMemo(() => ({
    l: generateGradient('l', l, c, h, a),
    c: generateGradient('c', l, c, h, a),
    h: generateGradient('h', l, c, h, a),
    a: generateGradient('a', l, c, h, a),
  }), [l, c, h, a]);

  return {
    l, c, h, a,
    setL, setC, setH, setA,
    setAll,
    isInGamut,
    oklchString,
    rgbString,
    hexString,
    displayColor,
    gradients,
  };
}
