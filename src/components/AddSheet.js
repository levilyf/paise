// PATH: src/components/AddSheet.js
// The "+" sheet. 2-tap flow: type amount, tap category, tap Save. No text input (keeps it fast).
import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Sheet from './Sheet';
import NumberPad from './NumberPad';
import Chip from './Chip';
import Segmented from './Segmented';
import Button from './Button';
import { useTheme, type } from '../theme';
import { useStore } from '../store';
import { CATEGORIES } from '../logic';

export default function AddSheet({ visible, onClose }) {
  const { c } = useTheme();
  const { dispatch } = useStore();
  const [mode, setMode] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');

  useEffect(() => { if (visible) { setAmount(''); setMode('expense'); setCategory('food'); } }, [visible]);

  const num = parseFloat(amount || '0');
  const save = () => {
    if (!(num > 0)) return;
    dispatch({ type: 'ADD_TX', tx: { amount: num, category: mode === 'income' ? 'other' : category, type: mode, date: new Date().toISOString() } });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onClose();
  };

  return (
    <Sheet visible={visible} onClose={onClose} heightPct={0.92}>
      <Segmented options={[{ key: 'expense', label: 'Expense' }, { key: 'income', label: 'Income' }]} value={mode} onChange={setMode} />
      <View style={{ alignItems: 'center', paddingVertical: 20 }}>
        <Text style={[type.hero, { color: amount ? c.text : c.textFaint }]}>
          <Text style={{ fontSize: 30, color: c.textSub }}>{'\u20B9'}</Text>{amount || '0'}
        </Text>
      </View>
      {mode === 'expense' ? (
        <View style={{ height: 44, marginBottom: 8 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {CATEGORIES.map((k) => <Chip key={k.key} label={k.label} icon={k.icon} selected={category === k.key} onPress={() => setCategory(k.key)} />)}
          </ScrollView>
        </View>
      ) : <View style={{ height: 52 }} />}
      <View style={{ flex: 1 }} />
      <NumberPad value={amount} onChange={setAmount} />
      <View style={{ height: 12 }} />
      <Button label={mode === 'income' ? 'Add income' : 'Add expense'} onPress={save} disabled={!(num > 0)} />
    </Sheet>
  );
}
