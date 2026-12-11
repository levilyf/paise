// PATH: src/components/BigNumber.js
// Money number that counts up/down smoothly. size: 'hero' (56) or 'title' (28) or 'h2' (20).
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Text } from 'react-native';
import { useTheme, type, motion } from '../theme';
import { formatNumber } from '../logic';

export default function BigNumber({ value, size = 'hero', style, color }) {
  const { c } = useTheme();
  const anim = useRef(new Animated.Value(value)).current;
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const id = anim.addListener(({ value: v }) => setShown(Math.round(v)));
    return () => anim.removeListener(id);
  }, []);
  useEffect(() => {
    Animated.timing(anim, { toValue: value, duration: motion.countMs, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [value]);
  const t = type[size];
  const neg = shown < 0;
  return (
    <Text style={[t, { color: color || c.text }, style]} numberOfLines={1} adjustsFontSizeToFit>
      {neg ? '\u2212' : ''}
      <Text style={{ fontSize: Math.round(t.fontSize * 0.55), color: c.textSub }}>{'\u20B9'}</Text>
      {formatNumber(Math.abs(shown))}
    </Text>
  );
}
