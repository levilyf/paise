// PATH: App.js  (project root)
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BlurTargetView } from 'expo-blur';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { ThemeProvider } from './src/theme';
import { StoreProvider, useStore } from './src/store';
import { BlurTargetContext } from './src/components/Glass';
import Background from './src/components/Background';
import TabBar from './src/components/TabBar';
import AddSheet from './src/components/AddSheet';
import HomeScreen from './src/screens/HomeScreen';
// Add these as you build them (Step 9 onwards). Until then use the stubs from Step 8.
import ActivityScreen from './src/screens/ActivityScreen';
import PlansScreen from './src/screens/PlansScreen';
import InsightsScreen from './src/screens/InsightsScreen';
import SettingsSheet from './src/screens/SettingsSheet';
import SetupSheet from './src/screens/SetupSheet';
import { syncReminders } from './src/reminders';

function Shell() {
  const { state, ready } = useStore();
  const system = useColorScheme();
  const scheme = state.settings.appearance === 'system' ? (system === 'dark' ? 'dark' : 'light') : state.settings.appearance;
  const targetRef = useRef(null);
  const [tab, setTab] = useState('home');
  const [addOpen, setAddOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => { if (ready) syncReminders(state.recurring); }, [ready, state.recurring]);
  if (!ready) return null;

  return (
    <ThemeProvider scheme={scheme}>
      <BlurTargetContext.Provider value={targetRef}>
        <View style={{ flex: 1 }}>
          <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
          {/* Everything that gets blurred goes INSIDE BlurTargetView */}
          <BlurTargetView ref={targetRef} style={StyleSheet.absoluteFill}>
            <Background />
            {tab === 'home' && <HomeScreen onOpenSettings={() => setSettingsOpen(true)} onSeeAll={() => setTab('activity')} onOpenPlans={() => setTab('plans')} />}
            {tab === 'activity' && <ActivityScreen />}
            {tab === 'plans' && <PlansScreen />}
            {tab === 'insights' && <InsightsScreen />}
          </BlurTargetView>
          {/* Everything that DOES the blurring goes OUTSIDE (siblings, rendered after) */}
          <TabBar active={tab} onChange={setTab} onAdd={() => setAddOpen(true)} />
          <AddSheet visible={addOpen} onClose={() => setAddOpen(false)} />
          <SettingsSheet visible={settingsOpen} onClose={() => setSettingsOpen(false)} />
          <SetupSheet visible={!state.settings.setupDone} />
        </View>
      </BlurTargetContext.Provider>
    </ThemeProvider>
  );
}

export default function App() {
  const [loaded] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });
  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
