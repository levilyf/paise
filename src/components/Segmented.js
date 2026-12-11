// PATH: src/components/Segmented.js
// Two or three option switch. options = [{ key, label }]
import React from 'react';
import { Text, View } from 'react-native';
import PressScale from './PressScale';
import { useTheme, type, radius } from '../theme';

export default function Segmented({ options, value, onChange }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', height: 40, borderRadius: radius.chip, backgroundColor: c.track, padding: 3 }}>
      {options.map((o) => {
        const on = o.key === value;
        return (
          <PressScale key={o.key} onPress={() => onChange(o.key)} style={{ flex: 1 }} scale={0.97}>
            <View style={{ height: 34, borderRadius: radius.chip - 3, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.ink : 'transparent' }}>
              <Text style={[type.small, { color: on ? c.onInk : c.textSub }]}>{o.label}</Text>
            </View>
          </PressScale>
        );
      })}
    </View>
  );
}
