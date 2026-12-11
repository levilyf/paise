// PATH: src/screens/HomeScreen.js
// REFERENCE SCREEN. Every other screen must copy this pattern: ScrollView + GlassCard blocks + theme values only.
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassCard } from '../components/Glass';
import PressScale from '../components/PressScale';
import Ring from '../components/Ring';
import BigNumber from '../components/BigNumber';
import ListRow from '../components/ListRow';
import { useTheme, type, layout, space } from '../theme';
import { useStore } from '../store';
import { computeBudget, upcoming, dueText, formatINR, catOf } from '../logic';

export default function HomeScreen({ onOpenSettings, onSeeAll, onOpenPlans }) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const { state } = useStore();
  const b = computeBudget(state);
  const soon = upcoming(state.recurring, new Date(), 3);
  const recent = state.transactions.slice(0, 5);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingTop: insets.top + space.l, paddingHorizontal: layout.screenPad, paddingBottom: insets.bottom + layout.tabBarHeight + layout.tabBarBottom + 32, gap: space.l }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={[type.title, { color: c.text }]}>Today</Text>
        <PressScale onPress={onOpenSettings} hitSlop={12}>
          <Ionicons name="settings-outline" size={24} color={c.text} />
        </PressScale>
      </View>

      <GlassCard style={{ alignItems: 'center' }} padding={24}>
        <Ring progress={b.ringProgress} size={240} stroke={16}>
          <Text style={[type.small, { color: c.textSub }]}>Safe to spend today</Text>
          <BigNumber value={b.leftToday} size="hero" style={{ maxWidth: 180, textAlign: 'center' }} />
          <Text style={[type.small, { color: c.textSub }]}>of {formatINR(b.allowance)}</Text>
        </Ring>
      </GlassCard>

      <View style={{ flexDirection: 'row', gap: space.l }}>
        <GlassCard style={{ flex: 1 }} padding={16}>
          <Text style={[type.small, { color: c.textSub }]}>Left this month</Text>
          <BigNumber value={b.remaining} size="title" />
        </GlassCard>
        <GlassCard style={{ flex: 1 }} padding={16}>
          <Text style={[type.small, { color: c.textSub }]}>Days to go</Text>
          <Text style={[type.title, { color: c.text }]}>{b.cycle.daysLeft}</Text>
        </GlassCard>
      </View>

      {soon.length > 0 && (
        <View style={{ gap: space.s }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 }}>
            <Text style={[type.h2, { color: c.text }]}>Coming up</Text>
            <PressScale onPress={onOpenPlans}><Text style={[type.small, { color: c.textSub }]}>See all</Text></PressScale>
          </View>
          <GlassCard padding={0}>
            {soon.map(({ item, st }, i) => (
              <ListRow key={item.id} icon={item.kind === 'emi' ? 'card-outline' : 'repeat-outline'} title={item.name} subtitle={dueText(st)} right={formatINR(item.amount)} last={i === soon.length - 1} />
            ))}
          </GlassCard>
        </View>
      )}

      <View style={{ gap: space.s }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 }}>
          <Text style={[type.h2, { color: c.text }]}>Recent</Text>
          <PressScale onPress={onSeeAll}><Text style={[type.small, { color: c.textSub }]}>See all</Text></PressScale>
        </View>
        <GlassCard padding={0}>
          {recent.length === 0 ? (
            <Text style={[type.body, { color: c.textSub, padding: 20 }]}>Nothing yet. Tap + to add your first expense.</Text>
          ) : recent.map((t, i) => (
            <ListRow key={t.id} icon={t.type === 'income' ? 'arrow-down-outline' : catOf(t.category).icon} title={t.type === 'income' ? 'Income' : catOf(t.category).label}
              subtitle={new Date(t.date).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
              right={(t.type === 'income' ? '+' : '') + formatINR(t.amount)} last={i === recent.length - 1} />
          ))}
        </GlassCard>
      </View>
    </ScrollView>
  );
}
