// PATH: src/store.js
// All app data, saved on the phone (AsyncStorage) under one key. Use: const { state, dispatch } = useStore();
import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'paise:v1';
export const defaultState = {
  settings: { salary: 0, salaryDay: 1, savingsPct: 20, bufferPct: 10, appearance: 'system', setupDone: false },
  transactions: [], // { id, amount, category, type: 'expense'|'income', date: ISO string }
  recurring: [],    // { id, name, amount, dueDay, kind: 'emi'|'sub', monthsLeft, active, paid: ['YYYY-MM'] }
  goals: [],        // { id, name, target, saved }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const upsert = (list, item) => {
  if (item.id && list.some((x) => x.id === item.id)) return list.map((x) => (x.id === item.id ? { ...x, ...item } : x));
  return [...list, { ...item, id: uid() }];
};

function reducer(state, a) {
  switch (a.type) {
    case 'LOAD': return { ...defaultState, ...a.state, settings: { ...defaultState.settings, ...(a.state.settings || {}) } };
    case 'SET_SETTINGS': return { ...state, settings: { ...state.settings, ...a.patch } };
    case 'ADD_TX': return { ...state, transactions: [{ id: uid(), ...a.tx }, ...state.transactions] };
    case 'DELETE_TX': return { ...state, transactions: state.transactions.filter((t) => t.id !== a.id) };
    case 'UPSERT_RECURRING': return { ...state, recurring: upsert(state.recurring, { active: true, paid: [], ...a.item }) };
    case 'DELETE_RECURRING': return { ...state, recurring: state.recurring.filter((r) => r.id !== a.id) };
    case 'TOGGLE_PAID': return { ...state, recurring: state.recurring.map((r) => {
      if (r.id !== a.id) return r;
      const paid = r.paid || [];
      const has = paid.includes(a.monthKey);
      return { ...r, paid: has ? paid.filter((m) => m !== a.monthKey) : [...paid, a.monthKey] };
    }) };
    case 'UPSERT_GOAL': return { ...state, goals: upsert(state.goals, { saved: 0, ...a.item }) };
    case 'DELETE_GOAL': return { ...state, goals: state.goals.filter((g) => g.id !== a.id) };
    case 'ADD_TO_GOAL': return { ...state, goals: state.goals.map((g) => (g.id === a.id ? { ...g, saved: g.saved + a.amount } : g)) };
    case 'RESET': return { ...defaultState };
    default: return state;
  }
}

const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, defaultState);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((s) => { if (s) dispatch({ type: 'LOAD', state: JSON.parse(s) }); })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);
  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);
  return <StoreContext.Provider value={{ state, dispatch, ready }}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
