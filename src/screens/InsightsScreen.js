// PATH: src/screens/InsightsScreen.js (Step 13: build per section 5)
import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassCard } from '../components/Glass';
import Svg, { Circle, Rect } from 'react-native-svg';
import BigNumber from '../components/BigNumber';
import { useTheme, type, layout, space, radius } from '../theme';
import { useStore } from '../store';
import { categoryTotals, last7Days, formatINR, inCycle, getCycle } from '../logic';

const DONUT_SIZE = 200;
const STROKE_WIDTH = 26;
const GAP_DEG = 2; // 2px gap between slices in degrees

export default function InsightsScreen() {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const { state } = useStore();
  const now = new Date();
  const cycle = getCycle(now, state.settings.salaryDay);

  // Filter transactions for current cycle, expenses only
  const cycleTxs = state.transactions.filter((t) => t.type !== 'income' && inCycle(t, cycle));
  const cats = categoryTotals(cycleTxs);
  const totalSpent = cats.reduce((sum, c) => sum + c.total, 0);

  // Last 7 days data
  const daysData = last7Days(state.transactions, now);
  const maxDayTotal = Math.max(...daysData.map((d) => d.total), 1);

  // Donut slice calculations
  const donutRadius = (DONUT_SIZE - STROKE_WIDTH) / 2;
  const circumference = 2 * Math.PI * donutRadius;
  const gapAngle = (GAP_DEG / 360) * circumference;

  let accumulated = 0;
  const slices = cats.map((cat, idx) => {
    const percent = totalSpent > 0 ? cat.total / totalSpent : 0;
    const sliceLength = percent * (circumference - cats.length * gapAngle);
    const start = accumulated + idx * gapAngle;
    accumulated += sliceLength + gapAngle;
    return {
      ...cat,
      percent,
      strokeDasharray: `${sliceLength} ${circumference}`,
      strokeDashoffset: start,
      color: c.chart[idx % c.chart.length],
    };
  });

  const barHeight = (total) => {
    const h = (total / maxDayTotal) * 120;
    return Math.max(6, h);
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
      <Text style={[type.title, { color: c.text }]}>Insights</Text>

      {totalSpent === 0 ? (
        <GlassCard padding={20}>
          <Text style={[type.body, { color: c.textSub, textAlign: 'center' }]}>Add a few expenses to see your month.</Text>
        </GlassCard>
      ) : (
        <>
          {/* This Month Donut */}
          <GlassCard padding={20} style={{ alignItems: 'center', gap: 16 }}>
            <Text style={[type.h2, { color: c.text }]}>This month</Text>
            <View style={{ width: DONUT_SIZE, height: DONUT_SIZE, position: 'relative' }}>
              <Svg width={DONUT_SIZE} height={DONUT_SIZE} style={StyleSheet.absoluteFill}>
                {slices.map((s, i) => (
                  <Circle
                    key={s.key}
                    cx={DONUT_SIZE / 2}
                    cy={DONUT_SIZE / 2}
                    r={donutRadius}
                    stroke={s.color}
                    strokeWidth={STROKE_WIDTH}
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={s.strokeDasharray}
                    strokeDashoffset={s.strokeDashoffset}
                    transform={`rotate(-90 ${DONUT_SIZE / 2} ${DONUT_SIZE / 2})`}
                  />
                ))}
              </Svg>
              <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={[type.small, { color: c.textSub }]}>Spent</Text>
                <BigNumber value={totalSpent} size="title" />
              </View>
            </View>

            {/* Legend */}
            <View style={{ width: '100%', gap: 8 }}>
              {slices.map((s, i) => (
                <View key={s.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={{ width: 12, height: 12, borderRadius: 4, backgroundColor: s.color }} />
                  <Text style={[type.small, { color: c.text, flex: 1 }]}>{s.key.charAt(0).toUpperCase() + s.key.slice(1)}</Text>
                  <Text style={[type.small, { color: c.text }]}>{formatINR(s.total)}</Text>
                  <Text style={[type.small, { color: c.textSub }]}>{Math.round(s.percent * 100)}%</Text>
                </View>
              ))}
            </View>
          </GlassCard>

          {/* Last 7 Days Bars */}
          <GlassCard padding={20} style={{ gap: 16 }}>
            <Text style={[type.h2, { color: c.text }]}>Last 7 days</Text>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 140, gap: 4 }}>
              {daysData.map((d, i) => (
                <View key={d.label} style={{ alignItems: 'center', flex: 1 }}>
                  <View
                    style={{
                      width: 24,
                      height: barHeight(d.total),
                      borderRadius: 8,
                      backgroundColor: d.isToday ? c.ink : c.textFaint + '66', // 40% opacity
                    }}
                  />
                  <Text style={[type.micro, { color: c.textSub, marginTop: 8 }]}>{d.label}</Text>
                </View>
              ))}
            </View>
          </GlassCard>
        </>
      )}
    </ScrollView>
  );
}