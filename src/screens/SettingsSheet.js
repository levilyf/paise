// PATH: src/screens/SettingsSheet.js (Step 14: Settings sheet)
import React, { useState, useEffect } from 'react';
import { Alert, Keyboard, Text, View, TextInput, ScrollView, Share } from 'react-native';
import Sheet from '../components/Sheet';
import Button from '../components/Button';
import Segmented from '../components/Segmented';
import { useTheme, type, radius, space } from '../theme';
import { useStore } from '../store';
import { toCSV } from '../logic';

const inputStyle = (c) => ({
  height: 56,
  borderRadius: radius.button,
  backgroundColor: c.glassFill,
  borderWidth: 1,
  borderColor: c.glassEdge,
  paddingHorizontal: 16,
  color: c.text,
  fontFamily: type.body.fontFamily,
  fontSize: type.body.fontSize,
  lineHeight: type.body.lineHeight,
  textAlign: 'right',
  paddingRight: 16,
});

export default function SettingsSheet({ visible, onClose }) {
  const { c } = useTheme();
  const { state, dispatch } = useStore();

  const [salary, setSalary] = useState('');
  const [salaryDay, setSalaryDay] = useState('');
  const [savingsPct, setSavingsPct] = useState('');
  const [bufferPct, setBufferPct] = useState('');
  const [appearance, setAppearance] = useState('system');

  useEffect(() => {
    if (visible) {
      setSalary(String(state.settings.salary || ''));
      setSalaryDay(String(state.settings.salaryDay || ''));
      setSavingsPct(String(state.settings.savingsPct || ''));
      setBufferPct(String(state.settings.bufferPct || ''));
      setAppearance(state.settings.appearance || 'system');
    }
  }, [visible, state.settings]);

  const validateAndSave = () => {
    const salaryVal = parseFloat(salary) || 0;
    const salaryDayVal = parseInt(salaryDay, 10) || 1;
    const savingsPctVal = parseFloat(savingsPct) || 0;
    const bufferPctVal = parseFloat(bufferPct) || 0;

    if (!(salaryDayVal >= 1 && salaryDayVal <= 28)) {
      Alert.alert('Salary day must be 1–28');
      return;
    }
    if (!(savingsPctVal >= 0 && savingsPctVal <= 50)) {
      Alert.alert('Savings % must be 0–50');
      return;
    }
    if (!(bufferPctVal >= 0 && bufferPctVal <= 50)) {
      Alert.alert('Buffer % must be 0–50');
      return;
    }

    Keyboard.dismiss();
    dispatch({
      type: 'SET_SETTINGS',
      patch: {
        salary: salaryVal,
        salaryDay: salaryDayVal,
        savingsPct: savingsPctVal,
        bufferPct: bufferPctVal,
        appearance,
      },
    });
  };

  const handleExportCSV = async () => {
    Keyboard.dismiss();
    try {
      const csv = toCSV(state.transactions);
      await Share.share({ message: csv, title: 'Paise Export' });
    } catch (e) {
      // ignore if share cancelled
    }
  };

  const handleReset = () => {
    Alert.alert('Reset all data?', 'This will delete everything: settings, transactions, bills, goals.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: () => {
        Keyboard.dismiss();
        dispatch({ type: 'RESET' });
        onClose();
      }},
    ]);
  };

  if (!visible) return null;

  return (
    <Sheet visible={visible} onClose={onClose} heightPct={0.92}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: space.m, paddingBottom: 20 }}
      >
        <Text style={[type.title, { color: c.text, marginBottom: 4 }]}>Settings</Text>

        <GlassCard padding={0}>
          {/* Salary */}
          <View style={{ flexDirection: 'row', alignItems: 'center', height: 56, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: c.divider }}>
            <Text style={[type.body, { color: c.text, flex: 1 }]}>Salary (₹)</Text>
            <TextInput
              style={inputStyle(c)}
              value={salary}
              onChangeText={setSalary}
              keyboardType="numeric"
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="0"
              placeholderTextColor={c.textFaint}
            />
          </View>

          {/* Salary day */}
          <View style={{ flexDirection: 'row', alignItems: 'center', height: 56, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: c.divider }}>
            <Text style={[type.body, { color: c.text, flex: 1 }]}>Salary day (1–28)</Text>
            <TextInput
              style={inputStyle(c)}
              value={salaryDay}
              onChangeText={setSalaryDay}
              keyboardType="numeric"
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="1"
              placeholderTextColor={c.textFaint}
            />
          </View>

          {/* Savings % */}
          <View style={{ flexDirection: 'row', alignItems: 'center', height: 56, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: c.divider }}>
            <Text style={[type.body, { color: c.text, flex: 1 }]}>Savings %</Text>
            <TextInput
              style={inputStyle(c)}
              value={savingsPct}
              onChangeText={setSavingsPct}
              keyboardType="numeric"
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="20"
              placeholderTextColor={c.textFaint}
            />
          </View>

          {/* Buffer % */}
          <View style={{ flexDirection: 'row', alignItems: 'center', height: 56, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: c.divider }}>
            <Text style={[type.body, { color: c.text, flex: 1 }]}>Buffer %</Text>
            <TextInput
              style={inputStyle(c)}
              value={bufferPct}
              onChangeText={setBufferPct}
              keyboardType="numeric"
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="10"
              placeholderTextColor={c.textFaint}
            />
          </View>

          <Text style={[type.small, { color: c.textSub, paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 }]}>Bills are added up automatically from Plans.</Text>

          {/* Appearance */}
          <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4 }}>
            <Text style={[type.body, { color: c.text, marginBottom: 8 }]}>Appearance</Text>
            <Segmented
              options={[
                { key: 'system', label: 'System' },
                { key: 'light', label: 'Light' },
                { key: 'dark', label: 'Dark' },
              ]}
              value={appearance}
              onChange={setAppearance}
            />
          </View>

          {/* Save Settings */}
          <View style={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 8 }}>
            <Button label="Save settings" onPress={validateAndSave} />
          </View>

          {/* Export CSV */}
          <View style={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 8 }}>
            <Button variant="glass" label="Export CSV" onPress={handleExportCSV} />
          </View>

          {/* Reset all data */}
          <View style={{ paddingHorizontal: 16, paddingTop: 4, paddingBottom: 4 }}>
            <Button variant="text" label="Reset all data" onPress={handleReset} />
          </View>
        </GlassCard>
      </ScrollView>
    </Sheet>
  );
}