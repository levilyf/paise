// PATH: src/components/Button.js
// variant: 'solid' (black, main action) | 'glass' (secondary) | 'text' (quiet). Height is always 56.
import React from 'react';
import { Text, View } from 'react-native';
import PressScale from './PressScale';
import { useTheme, type, radius } from '../theme';

export default function Button({ label, onPress, variant = 'solid', disabled, style }) {
  const { c } = useTheme();
  const bg = variant === 'solid' ? c.ink : variant === 'glass' ? c.glassFill : 'transparent';
  const fg = variant === 'solid' ? c.onInk : c.text;
  return (
    <PressScale onPress={onPress} disabled={disabled} style={style}>
      <View style={{ height: 56, borderRadius: radius.button, alignItems: 'center', justifyContent: 'center', backgroundColor: bg, opacity: disabled ? 0.35 : 1, borderWidth: variant === 'glass' ? 1 : 0, borderColor: c.glassEdge }}>
        <Text style={[type.body, { fontFamily: type.h2.fontFamily, color: fg }]}>{label}</Text>
      </View>
    </PressScale>
  );
}
