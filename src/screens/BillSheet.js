// PATH: src/screens/BillSheet.js (Step 11: Bill form sheet)
import React, { useState, useEffect } from 'react';
import { Alert, Keyboard, Text, View, TextInput, ScrollView } from 'react-native';
import Sheet from '../components/Sheet';
import Button from '../components/Button';
import Segmented from '../components/Segmented';
import { useTheme, type, radius, space } from '../theme';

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
});

export default function BillSheet({ visible, onClose, initialData, onSave, onDelete, onTogglePaid, isPaid }) {
  const { c } = useTheme();
  const isEditing = !!initialData;

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDay, setDueDay] = useState('');
  const [kind, setKind] = useState('emi');
  const [monthsLeft, setMonthsLeft] = useState('');

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setName(initialData.name);
        setAmount(String(initialData.amount));
        setDueDay(String(initialData.dueDay));
        setKind(initialData.kind);
        setMonthsLeft(initialData.monthsLeft !== null && initialData.monthsLeft !== undefined ? String(initialData.monthsLeft) : '');
      } else {
        setName('');
        setAmount('');
        setDueDay('');
        setKind('emi');
        setMonthsLeft('');
      }
    }
  }, [visible, initialData]);

  const validate = () => {
    const nameVal = name.trim();
    const amountVal = parseFloat(amount);
    const dueDayVal = parseInt(dueDay, 10);
    const monthsLeftVal = monthsLeft ? parseInt(monthsLeft, 10) : null;

    if (!nameVal) return 'Enter a name';
    if (!(amountVal > 0)) return 'Enter a valid amount';
    if (!(dueDayVal >= 1 && dueDayVal <= 28)) return 'Due day must be 1–28';
    if (kind === 'emi' && monthsLeft !== '' && (!(monthsLeftVal > 0) || monthsLeftVal > 1000)) return 'Months left must be a positive number';
    return null;
  };

  const handleSave = () => {
    const err = validate();
    if (err) { Alert.alert(err); return; }
    Keyboard.dismiss();
    onSave({
      id: initialData?.id,
      name: name.trim(),
      amount: parseFloat(amount),
      dueDay: parseInt(dueDay, 10),
      kind,
      monthsLeft: kind === 'emi' && monthsLeft ? parseInt(monthsLeft, 10) : null,
      active: true,
    });
  };

  const handleDelete = () => {
    Alert.alert('Delete this bill?', '', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { Keyboard.dismiss(); onDelete(); }},
    ]);
  };

  if (!visible) return null;

  return (
    <Sheet visible={visible} onClose={onClose} heightPct={0.9}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: space.m, paddingBottom: 20 }}
      >
        <Text style={[type.title, { color: c.text, marginBottom: 4 }]}>{isEditing ? 'Edit bill' : 'New bill'}</Text>

        <TextInput
          style={inputStyle(c)}
          placeholder="Name (e.g. Phone EMI)"
          placeholderTextColor={c.textFaint}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoCorrect={false}
          textAlign="left"
        />

        <TextInput
          style={inputStyle(c)}
          placeholder="Amount (₹)"
          placeholderTextColor={c.textFaint}
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          autoCapitalize="none"
          autoCorrect={false}
          textAlign="left"
        />

        <TextInput
          style={inputStyle(c)}
          placeholder="Due day (1–28)"
          placeholderTextColor={c.textFaint}
          value={dueDay}
          onChangeText={setDueDay}
          keyboardType="numeric"
          autoCapitalize="none"
          autoCorrect={false}
          textAlign="left"
        />

        <Segmented
          options={[{ key: 'emi', label: 'EMI' }, { key: 'sub', label: 'Subscription' }]}
          value={kind}
          onChange={setKind}
        />

        {kind === 'emi' && (
          <TextInput
            style={inputStyle(c)}
            placeholder="Months left (optional)"
            placeholderTextColor={c.textFaint}
            value={monthsLeft}
            onChangeText={setMonthsLeft}
            keyboardType="numeric"
            autoCapitalize="none"
            autoCorrect={false}
            textAlign="left"
          />
        )}

        <View style={{ flex: 1 }} />

        <Button label="Save" onPress={handleSave} />

        {isEditing && (
          <>
            <Button
              variant="glass"
              label={isPaid ? 'Mark as unpaid this month' : 'Mark as paid this month'}
              onPress={() => { Keyboard.dismiss(); onTogglePaid(); }}
            />
            <Button variant="text" label="Delete" onPress={handleDelete} />
          </>
        )}
      </ScrollView>
    </Sheet>
  );
}