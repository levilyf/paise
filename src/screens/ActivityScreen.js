// PATH: src/screens/ActivityScreen.js (Step 10: build per section 3)
import React from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassCard } from '../components/Glass';
import ListRow from '../components/ListRow';
import PressScale from '../components/PressScale';
import { useTheme, type, layout, space } from '../theme';
import { useStore } from '../store';
import { groupByDay, formatINR, catOf } from '../logic';

export default function ActivityScreen() {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useStore();
  const groups = groupByDay(state.transactions);

  const handleDelete = (id, amount) => {
    Alert.alert('Delete this entry?', formatINR(amount), [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => dispatch({ type: 'DELETE_TX', id }) },
    ]);
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: insets.top + space.l,
        paddingHorizontal: layout.screenPad,
        paddingBottom: insets.bottom + layout.tabBarHeight + layout.tabBarBottom + 32,
        gap: space.l,
      }}
    >
      <Text style={[type.title, { color: c.text }]}>Activity</Text>

      {groups.length === 0 ? (
        <GlassCard padding={20}>
          <Text style={[type.body, { color: c.textSub, textAlign: 'center' }]}>No entries yet. Tap + to add one.</Text>
        </GlassCard>
      ) : (
        groups.map((g, gi) => (
          <View key={g.key} style={{ gap: space.s }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 }}>
              <Text style={[type.h2, { color: c.text }]}>{g.title}</Text>
              <Text style={[type.small, { color: c.textSub }]}>{formatINR(g.total)}</Text>
            </View>
            <GlassCard padding={0}>
              {g.items.map((t, i) => (
                <ListRow
                  key={t.id}
                  icon={t.type === 'income' ? 'arrow-down-outline' : catOf(t.category).icon}
                  title={t.type === 'income' ? 'Income' : catOf(t.category).label}
                  subtitle={new Date(t.date).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                  right={(t.type === 'income' ? '+' : '') + formatINR(t.amount)}
                  last={i === g.items.length - 1}
                  onLongPress={() => handleDelete(t.id, t.amount)}
                />
              ))}
            </GlassCard>
          </View>
        ))
      )}
    </ScrollView>
  );
}