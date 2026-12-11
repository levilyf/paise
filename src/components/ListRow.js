// PATH: src/components/ListRow.js
// One row in a list. Put rows inside a GlassCard with padding={0}. Rows are 64 high.
import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PressScale from './PressScale';
import { useTheme, type } from '../theme';

export default function ListRow({ icon, title, subtitle, right, rightSub, onPress, onLongPress, last }) {
  const { c } = useTheme();
  const body = (
    <View style={{ height: 64, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16 }}>
      {icon ? (
        <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: c.track, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
          <Ionicons name={icon} size={20} color={c.text} />
        </View>
      ) : null}
      <View style={{ flex: 1 }}>
        <Text style={[type.body, { color: c.text }]} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={[type.small, { color: c.textSub }]} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        {right ? <Text style={[type.number, { color: c.text }]}>{right}</Text> : null}
        {rightSub ? <Text style={[type.small, { color: c.textSub }]}>{rightSub}</Text> : null}
      </View>
      {!last ? <View style={{ position: 'absolute', left: icon ? 68 : 16, right: 0, bottom: 0, height: 1, backgroundColor: c.divider }} /> : null}
    </View>
  );
  if (!onPress && !onLongPress) return body;
  return <PressScale onPress={onPress} onLongPress={onLongPress} scale={0.985}>{body}</PressScale>;
}
