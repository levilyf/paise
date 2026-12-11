// PATH: src/components/NumberPad.js
// value is a STRING like "120.5". onChange gets the new string. Max 7 whole digits, 2 decimals.
import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PressScale from './PressScale';
import { useTheme, type } from '../theme';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'back'];

export default function NumberPad({ value, onChange }) {
  const { c } = useTheme();
  const press = (k) => {
    if (k === 'back') return onChange(value.slice(0, -1));
    if (k === '.') {
      if (value.includes('.')) return;
      return onChange(value === '' ? '0.' : value + '.');
    }
    const [whole, dec] = value.split('.');
    if (dec !== undefined && dec.length >= 2) return;
    if (dec === undefined && whole.length >= 7) return;
    if (value === '0') return onChange(k);
    onChange(value + k);
  };
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {KEYS.map((k) => (
        <View key={k} style={{ width: '33.333%', height: 60 }}>
          <PressScale onPress={() => press(k)} style={{ flex: 1 }} scale={0.9}>
            <View style={{ height: 60, alignItems: 'center', justifyContent: 'center' }}>
              {k === 'back' ? <Ionicons name="backspace-outline" size={26} color={c.text} /> : <Text style={[type.title, { color: c.text }]}>{k}</Text>}
            </View>
          </PressScale>
        </View>
      ))}
    </View>
  );
}
