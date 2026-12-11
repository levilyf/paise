// PATH: src/screens/ActivityScreen.js (Step 8: create the SAME stub for PlansScreen, InsightsScreen; for SettingsSheet and SetupSheet return null)
import React from 'react';
import { Text, View } from 'react-native';
import { useTheme, type } from '../theme';

export default function ActivityScreen() {
  const { c } = useTheme();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={[type.title, { color: c.text }]}>Activity</Text>
    </View>
  );
}
