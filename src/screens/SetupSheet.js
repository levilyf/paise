// PATH: src/screens/SetupSheet.js (Step 9: shown only when settings.setupDone is false)
import React, { useState, useEffect } from 'react';
import { Text, View, TextInput, Keyboard } from 'react-native';
import Sheet from '../components/Sheet';
import Button from '../components/Button';
import { useTheme, type, radius } from '../theme';
import { useStore } from '../store';

export default function SetupSheet({ visible }) {
  const { c } = useTheme();
  const { state, dispatch } = useStore();
  const [salary, setSalary] = useState('');
  const [salaryDay, setSalaryDay] = useState('');

  useEffect(() => {
    if (visible) {
      setSalary('');
      setSalaryDay('');
    }
  }, [visible]);

  const salaryNum = parseInt(salary.replace(/[^\d]/g, ''), 10) || 0;
  const dayNum = parseInt(salaryDay, 10) || 0;
  const canContinue = salaryNum > 0 && dayNum >= 1 && dayNum <= 28;

  const handleContinue = () => {
    Keyboard.dismiss();
    dispatch({
      type: 'SET_SETTINGS',
      patch: {
        salary: salaryNum,
        salaryDay: dayNum,
        setupDone: true,
      },
    });
  };

  if (!visible) return null;

  return (
    <Sheet visible={visible} onClose={() => {}} heightPct={0.7}>
      <Text style={[type.title, { color: c.text, marginBottom: 8 }]}>Set up Paise</Text>

      <TextInput
        style={{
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
        }}
        placeholder="Monthly salary"
        placeholderTextColor={c.textFaint}
        value={salary}
        onChangeText={setSalary}
        keyboardType="numeric"
        autoCapitalize="none"
        autoCorrect={false}
        textAlign="left"
      />

      <View style={{ height: 16 }} />

      <TextInput
        style={{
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
        }}
        placeholder="Salary day (1 to 28)"
        placeholderTextColor={c.textFaint}
        value={salaryDay}
        onChangeText={setSalaryDay}
        keyboardType="numeric"
        autoCapitalize="none"
        autoCorrect={false}
        textAlign="left"
      />

      <View style={{ flex: 1 }} />

      <Button label="Continue" onPress={handleContinue} disabled={!canContinue} />
    </Sheet>
  );
}