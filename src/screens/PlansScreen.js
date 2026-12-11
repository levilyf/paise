// PATH: src/screens/PlansScreen.js (Step 11: Bills tab + BillSheet, Goals tab = "Coming next")
import React, { useState, useEffect } from 'react';
import { Alert, ScrollView, Text, View, TextInput, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassCard } from '../components/Glass';
import ListRow from '../components/ListRow';
import PressScale from '../components/PressScale';
import Segmented from '../components/Segmented';
import Button from '../components/Button';
import BigNumber from '../components/BigNumber';
import Sheet from '../components/Sheet';
import { useTheme, type, layout, space, radius } from '../theme';
import { useStore } from '../store';
import { recurringStatus, dueText, upcoming, formatINR } from '../logic';
import BillSheet from './BillSheet';

export default function PlansScreen() {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useStore();
  const [tab, setTab] = useState('bills');
  const [billSheetVisible, setBillSheetVisible] = useState(false);
  const [editingBill, setEditingBill] = useState(null);

  const activeBills = state.recurring.filter((r) => r.active !== false);
  const billsTotal = activeBills.reduce((sum, r) => sum + r.amount, 0);
  const sortedBills = [...activeBills].sort((a, b) => {
    const sa = recurringStatus(a, new Date());
    const sb = recurringStatus(b, new Date());
    return sa.days - sb.days;
  });

  const openBillSheet = (bill = null) => {
    setEditingBill(bill);
    setBillSheetVisible(true);
  };

  const handleBillSaved = (billData) => {
    dispatch({ type: 'UPSERT_RECURRING', item: billData });
    setBillSheetVisible(false);
    setEditingBill(null);
  };

  const handleBillDeleted = (id) => {
    Alert.alert('Delete this bill?', '', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => {
        dispatch({ type: 'DELETE_RECURRING', id });
      }},
    ]);
  };

  const handleTogglePaid = (bill) => {
    const status = recurringStatus(bill, new Date());
    dispatch({ type: 'TOGGLE_PAID', id: bill.id, monthKey: status.monthKey });
  };

  const renderBillRow = (bill, index) => {
    const status = recurringStatus(bill, new Date());
    let subtitle = dueText(status);
    if (bill.kind === 'emi' && bill.monthsLeft !== null && bill.monthsLeft !== undefined) {
      subtitle += ` · ${bill.monthsLeft} month${bill.monthsLeft === 1 ? '' : 's'} left`;
    }
    return (
      <ListRow
        key={bill.id}
        icon={bill.kind === 'emi' ? 'card-outline' : 'repeat-outline'}
        title={bill.name}
        subtitle={subtitle}
        right={formatINR(bill.amount)}
        last={index === sortedBills.length - 1}
        onPress={() => openBillSheet(bill)}
        rightSub={status.state === 'paid' ? 'Paid' : ''}
      />
    );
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
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={[type.title, { color: c.text }]}>Plans</Text>
      </View>

      <Segmented
        options={[{ key: 'bills', label: 'Bills' }, { key: 'goals', label: 'Goals' }]}
        value={tab}
        onChange={setTab}
      />

      {tab === 'bills' ? (
        <View style={{ gap: space.s }}>
          <GlassCard padding={16}>
            <Text style={[type.small, { color: c.textSub }]}>Monthly bills</Text>
            <BigNumber value={billsTotal} size="title" />
          </GlassCard>

          {sortedBills.length > 0 ? (
            <GlassCard padding={0}>
              {sortedBills.map(renderBillRow)}
            </GlassCard>
          ) : (
            <GlassCard padding={20}>
              <Text style={[type.body, { color: c.textSub, textAlign: 'center' }]}>No bills yet. Add one to get started.</Text>
            </GlassCard>
          )}

          <Button variant="glass" label="Add bill" onPress={() => openBillSheet()} />
        </View>
      ) : (
        <GlassCard padding={20}>
          <Text style={[type.body, { color: c.textSub, textAlign: 'center' }]}>Coming next</Text>
        </GlassCard>
      )}

      <BillSheet
        visible={billSheetVisible}
        onClose={() => { setBillSheetVisible(false); setEditingBill(null); }}
        initialData={editingBill}
        onSave={handleBillSaved}
        onDelete={editingBill ? () => handleBillDeleted(editingBill.id) : undefined}
        onTogglePaid={editingBill ? () => handleTogglePaid(editingBill) : undefined}
        isPaid={editingBill ? recurringStatus(editingBill, new Date()).state === 'paid' : false}
      />
    </ScrollView>
  );
}