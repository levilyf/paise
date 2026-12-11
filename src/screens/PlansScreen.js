// PATH: src/screens/PlansScreen.js (Step 12: Bills tab + BillSheet, Goals tab + GoalSheet + AmountSheet)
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
import Ring from '../components/Ring';
import Sheet from '../components/Sheet';
import { useTheme, type, layout, space, radius } from '../theme';
import { useStore } from '../store';
import { recurringStatus, dueText, upcoming, formatINR, goalProgress } from '../logic';
import BillSheet from './BillSheet';
import GoalSheet from './GoalSheet';
import AmountSheet from './AmountSheet';

export default function PlansScreen() {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const { state, dispatch } = useStore();
  const [tab, setTab] = useState('bills');
  const [billSheetVisible, setBillSheetVisible] = useState(false);
  const [editingBill, setEditingBill] = useState(null);
  const [goalSheetVisible, setGoalSheetVisible] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [amountSheetVisible, setAmountSheetVisible] = useState(false);
  const [addingToGoal, setAddingToGoal] = useState(null);

  const activeBills = state.recurring.filter((r) => r.active !== false);
  const billsTotal = activeBills.reduce((sum, r) => sum + r.amount, 0);
  const sortedBills = [...activeBills].sort((a, b) => {
    const sa = recurringStatus(a, new Date());
    const sb = recurringStatus(b, new Date());
    return sa.days - sb.days;
  });

  const goals = state.goals;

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

  const openGoalSheet = (goal = null) => {
    setEditingGoal(goal);
    setGoalSheetVisible(true);
  };

  const handleGoalSaved = (goalData) => {
    dispatch({ type: 'UPSERT_GOAL', item: goalData });
    setGoalSheetVisible(false);
    setEditingGoal(null);
  };

  const handleGoalDeleted = (id) => {
    Alert.alert('Delete this goal?', '', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => {
        dispatch({ type: 'DELETE_GOAL', id });
      }},
    ]);
  };

  const openAmountSheet = (goal) => {
    setAddingToGoal(goal);
    setAmountSheetVisible(true);
  };

  const handleAmountSaved = (amount) => {
    if (addingToGoal) {
      dispatch({ type: 'ADD_TO_GOAL', id: addingToGoal.id, amount });
      setAmountSheetVisible(false);
      setAddingToGoal(null);
    }
  };

  const renderGoalCard = (goal, index) => {
    const progress = goalProgress(goal);
    const chartColorIndex = index % 8;
    return (
      <PressScale key={goal.id} onPress={() => openGoalSheet(goal)} style={{ flex: 1 }} scale={0.985}>
        <GlassCard padding={16} style={{ flex: 1, minWidth: 140 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Ring
              size={64}
              stroke={8}
              progress={progress}
            >
              <Text style={[type.small, { color: c.text, fontFamily: type.h2.fontFamily }]}>
                {Math.round(progress * 100)}%
              </Text>
            </Ring>
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={[type.h2, { color: c.text }]}>{goal.name}</Text>
              <Text style={[type.small, { color: c.textSub }]}>{formatINR(goal.saved)} of {formatINR(goal.target)}</Text>
            </View>
          </View>
          <View style={{ height: 12 }} />
          <Button variant="glass" label="Add money" onPress={() => openAmountSheet(goal)} />
        </GlassCard>
      </PressScale>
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
        <View style={{ gap: space.s }}>
          {goals.length > 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.s }}>
              {goals.map(renderGoalCard)}
            </View>
          ) : (
            <GlassCard padding={20}>
              <Text style={[type.body, { color: c.textSub, textAlign: 'center' }]}>No goals yet. Add one to start saving.</Text>
            </GlassCard>
          )}

          <Button variant="glass" label="New goal" onPress={() => openGoalSheet()} />
        </View>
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

      <GoalSheet
        visible={goalSheetVisible}
        onClose={() => { setGoalSheetVisible(false); setEditingGoal(null); }}
        initialData={editingGoal}
        onSave={handleGoalSaved}
        onDelete={editingGoal ? () => handleGoalDeleted(editingGoal.id) : undefined}
      />

      <AmountSheet
        visible={amountSheetVisible}
        onClose={() => { setAmountSheetVisible(false); setAddingToGoal(null); }}
        goal={addingToGoal}
        onSave={handleAmountSaved}
      />
    </ScrollView>
  );
}