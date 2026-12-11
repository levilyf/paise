// PATH: src/components/TabBar.js
// Floating glass pill with 4 tabs + a separate round black + button. Render OUTSIDE <BlurTargetView>.
import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { GlassBlur } from './Glass';
import PressScale from './PressScale';
import { useTheme, type, layout, shadows } from '../theme';

export const TABS = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'activity', label: 'Activity', icon: 'list' },
  { key: 'plans', label: 'Plans', icon: 'repeat' },
  { key: 'insights', label: 'Insights', icon: 'pie-chart' },
];

export default function TabBar({ active, onChange, onAdd }) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: layout.screenPad, right: layout.screenPad, bottom: insets.bottom + layout.tabBarBottom, flexDirection: 'row', alignItems: 'center' }}>
      <GlassBlur radiusSize={layout.tabBarHeight / 2} style={{ flex: 1, height: layout.tabBarHeight }}>
        <View style={{ flex: 1, flexDirection: 'row' }}>
          {TABS.map((t) => {
            const on = t.key === active;
            return (
              <PressScale key={t.key} onPress={() => onChange(t.key)} style={{ flex: 1, height: layout.tabBarHeight }} scale={0.9}>
                <View style={{ height: layout.tabBarHeight, alignItems: 'center', justifyContent: 'center', gap: 3 }}>
                  <Ionicons name={on ? t.icon : t.icon + '-outline'} size={24} color={on ? c.ink : c.textFaint} />
                  <Text style={[type.micro, { color: on ? c.ink : c.textFaint, fontFamily: on ? type.h2.fontFamily : type.micro.fontFamily }]}>{t.label}</Text>
                </View>
              </PressScale>
            );
          })}
        </View>
      </GlassBlur>
      <View style={{ width: layout.tabGap }} />
      <PressScale onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); onAdd(); }} haptic={false} scale={0.9}>
        <View style={[{ width: layout.plusSize, height: layout.plusSize, borderRadius: layout.plusSize / 2, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' }, shadows(c).float]}>
          <Ionicons name="add" size={32} color={c.onInk} />
        </View>
      </PressScale>
    </View>
  );
}
