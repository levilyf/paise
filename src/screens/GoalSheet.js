// PATH: src/screens/GoalSheet.js (Step 12: Goal form sheet)
import React, { useState, useEffect } from 'react';
import { Alert, Keyboard, Text, View, TextInput, ScrollView } from 'react-native';
import Sheet from '../components/Sheet';
import Button from '../components/Button';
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

export default function GoalSheet({ visible, onClose, initialData, onSave, onDelete }) {
  const { c } = useTheme();
  const isEditing = !!initialData;

  const [name, setName] = useState('');
  const [target, setTarget] = useState('');

  useEffect(() => {
    if (visible) {
      if (initialData) {
        setName(initialData.name);
        setTarget(String(initialData.target));
      } else {
        setName('');
        setTarget('');
      }
    }
  }, [visible, initialData]);

  const validate = () => {
    const nameVal = name.trim();
    const targetVal = parseFloat(target);
    if (!nameVal) return 'Enter a goal name';
    if (!(targetVal > 0)) return 'Enter a valid target amount';
    return null;
  };

  const handleSave = () => {
    const err = validate();
    if (err) { Alert.alert(err); return; }
    Keyboard.dismiss();
    onSave({
      id: initialData?.id,
      name: name.trim(),
      target: parseFloat(target),
      saved: initialData?.saved || 0,
    });
  };

  const handleDelete = () => {
    Alert.alert('Delete this goal?', '', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { Keyboard.dismiss(); onDelete(); }},
    ]);
  };

  if (!visible) return null;

  return (
    <Sheet visible={visible} onClose={onClose} heightPct={0.7}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: space.m, paddingBottom: 20 }}
      >
        <Text style={[type.title, { color: c.text, marginBottom: 4 }]}>{isEditing ? 'Edit goal' : 'New goal'}</Text>

        <TextInput
          style={inputStyle(c)}
          placeholder="Goal name (e.g. New Phone)"
          placeholderTextColor={c.textFaint}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoCorrect={false}
          textAlign="left"
        />

        <TextInput
          style={inputStyle(c)}
          placeholder="Target amount (₹)"
          placeholderTextColor={c.textFaint}
          value={target}
          onChangeText={setTarget}
          keyboardType="numeric"
          autoCapitalize="none"
          autoCorrect={false}
          textAlign="left"
        />

        <View style={{ flex: 1 }} />

        <Button label="Save" onPress={handleSave} />

        {isEditing && (
          <Button variant="text" label="Delete" onPress={handleDelete} />
        )}
      </ScrollView>
    </Sheet>
  );
}