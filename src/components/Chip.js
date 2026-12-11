// PATH: src/components/Chip.js
import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PressScale from './PressScale';
import { useTheme, type, radius } from '../theme';

export default function Chip({ label, icon, selected, onPress }) {
  const { c } = useTheme();
  const fg = selected ? c.onInk : c.text;
  return (
    <PressScale onPress={onPress}>
      <View style={{ height: 44, paddingHorizontal: 14, borderRadius: radius.chip, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: selected ? c.ink : c.glassFill, borderWidth: 1, borderColor: selected ? c.ink : c.glassEdge }}>
        {icon ? <Ionicons name={icon} size={18} color={fg} /> : null}
        <Text style={[type.small, { color: fg }]}>{label}</Text>
      </View>
    </PressScale>
  );
}
