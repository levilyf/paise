// PATH: src/components/PressScale.js
// Wrap anything tappable in this. It gives the spring "squish" + a tiny haptic tap.
import React, { useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { motion } from '../theme';

export default function PressScale({ children, onPress, onLongPress, style, scale = motion.press, haptic = true, disabled, hitSlop }) {
  const s = useRef(new Animated.Value(1)).current;
  const to = (v) => Animated.spring(s, { toValue: v, damping: 16, stiffness: 260, mass: 1, useNativeDriver: true }).start();
  return (
    <Pressable
      disabled={disabled}
      hitSlop={hitSlop}
      onPressIn={() => to(scale)}
      onPressOut={() => to(1)}
      onLongPress={onLongPress}
      onPress={() => { if (haptic) Haptics.selectionAsync(); if (onPress) onPress(); }}
    >
      <Animated.View style={[style, { transform: [{ scale: s }] }]}>{children}</Animated.View>
    </Pressable>
  );
}
