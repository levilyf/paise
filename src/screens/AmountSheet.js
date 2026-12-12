// PATH: src/screens/AmountSheet.js (Step 12: Small sheet to add money to a goal)
import React, { useState, useEffect } from 'react';
import { Alert, Keyboard } from 'react-native';
import Sheet from '../components/Sheet';
import NumberPad from '../components/NumberPad';
import Button from '../components/Button';
import { useTheme, type, radius, space } from '../theme';

export default function AmountSheet({ visible, onClose, goal, onSave }) {
  const { c } = useTheme();
  const [amount, setAmount] = useState('');

  useEffect(() => { if (visible) setAmount(''); }, [visible]);

  // Guard against null goal
  if (!goal) return null;

  const num = parseFloat(amount || '0');
  const progress = goal.target > 0 ? Math.min(1, (goal.saved + num) / goal.target) : 0;

  const handleSave = () => {
    if (!(num > 0)) return;
    Keyboard.dismiss();
    onSave(num);
  };

  if (!visible) return null;

  return (
    <Sheet visible={visible} onClose={onClose} heightPct={0.55}>
      <View style={{ alignItems: 'center', gap: 8 }}>
        <Text style={[type.h2, { color: c.text }]}>{goal.name}</Text>
        <Text style={[type.small, { color: c.textSub }]}>Adding to goal</Text>
        <Text style={[type.number, { color: c.text }]}>{`₹${goal.saved} / ₹${goal.target}`}</Text>
      </View>

      <View style={{ alignItems: 'center', paddingVertical: 16 }}>
        <Text style={[type.hero, { color: amount ? c.text : c.textFaint }]}>
          <Text style={{ fontSize: 30, color: c.textSub }}>{'\u20B9'}</Text>{amount || '0'}
        </Text>
      </View>

      <NumberPad value={amount} onChange={setAmount} />

      <View style={{ height: 12 }} />

      <Button label="Add money" onPress={handleSave} disabled={!(num > 0)} style={{ width: '100%' }} />
    </Sheet>
  );
}