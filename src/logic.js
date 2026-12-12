// PATH: src/logic.js
// ALL the money maths lives here. Screens only call these functions. Do not re-implement maths in screens.

export const CATEGORIES = [
  { key: 'food', label: 'Food', icon: 'fast-food-outline' },
  { key: 'transport', label: 'Transport', icon: 'bus-outline' },
  { key: 'shopping', label: 'Shopping', icon: 'bag-outline' },
  { key: 'bills', label: 'Bills', icon: 'receipt-outline' },
  { key: 'fun', label: 'Fun', icon: 'game-controller-outline' },
  { key: 'health', label: 'Health', icon: 'heart-outline' },
  { key: 'education', label: 'Education', icon: 'school-outline' },
  { key: 'other', label: 'Other', icon: 'ellipsis-horizontal' },
];
export const catOf = (key) => CATEGORIES.find((c) => c.key === key) || CATEGORIES[CATEGORIES.length - 1];

// ---------- formatting ----------
export function formatNumber(n) {
  const neg = n < 0;
  const s = String(Math.round(Math.abs(n)));
  const last3 = s.slice(-3);
  let rest = s.slice(0, -3);
  if (rest) rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return (neg ? '\u2212' : '') + (rest ? rest + ',' + last3 : last3);
}
export const formatINR = (n) => (n < 0 ? '\u2212' : '') + '\u20B9' + formatNumber(Math.abs(n));

// ---------- dates ----------
const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const monthKey = (d) => dayKey(d).slice(0, 7);
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const clampDay = (n) => Math.min(28, Math.max(1, Math.round(n) || 1));
const DAY_MS = 86400000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const shortDate = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]}`;

// The "month" runs from salaryDay to the day before the next salaryDay.
export function getCycle(now, salaryDay) {
  const sd = clampDay(salaryDay);
  const today = startOfDay(now);
  let start = new Date(today.getFullYear(), today.getMonth(), sd);
  if (today < start) start = new Date(today.getFullYear(), today.getMonth() - 1, sd);
  const nextStart = new Date(start.getFullYear(), start.getMonth() + 1, sd);
  const daysTotal = Math.round((nextStart - start) / DAY_MS);
  const dayIndex = Math.round((today - start) / DAY_MS);
  const daysLeft = daysTotal - dayIndex; // includes today
  return { start, nextStart, daysTotal, dayIndex, daysLeft };
}
export const inCycle = (tx, cycle) => {
  const t = new Date(tx.date);
  return t >= cycle.start && t < cycle.nextStart;
};

const sum = (arr) => arr.reduce((s, x) => s + x, 0);

// ---------- the main budget numbers ----------
export function computeBudget(state, now = new Date()) {
  const { settings, transactions, recurring } = state;
  const cycle = getCycle(now, settings.salaryDay);
  const txs = transactions.filter((t) => inCycle(t, cycle));
  const expenses = txs.filter((t) => t.type !== 'income');
  const spent = sum(expenses.map((t) => t.amount));
  const extraIncome = sum(txs.filter((t) => t.type === 'income').map((t) => t.amount));
  const bills = sum(recurring.filter((r) => r.active !== false).map((r) => r.amount));
  const savings = Math.round((settings.salary * settings.savingsPct) / 100);
  const buffer = Math.round((settings.salary * settings.bufferPct) / 100);
  const spendable = Math.max(0, settings.salary + extraIncome - bills - savings - buffer);
  const todayKey = dayKey(now);
  const spentToday = sum(expenses.filter((t) => dayKey(new Date(t.date)) === todayKey).map((t) => t.amount));
  const remainingBeforeToday = spendable - (spent - spentToday);
  const allowance = Math.max(0, Math.floor(remainingBeforeToday / cycle.daysLeft)); // today's fixed budget
  const leftToday = allowance - spentToday;           // the BIG number (can be negative)
  const remaining = spendable - spent;                 // left for the whole month
  return {
    cycle, salary: settings.salary, bills, savings, buffer, spendable,
    spent, spentToday, allowance, leftToday, remaining,
    ringProgress: allowance > 0 ? Math.min(1, Math.max(0, leftToday / allowance)) : 0, // drains as you spend
  };
}

// ---------- recurring (EMIs & subscriptions) ----------
// item = { id, name, amount, dueDay, kind: 'emi' | 'sub', monthsLeft: number | null, active, paid: ['YYYY-MM'] }
export function recurringStatus(item, now = new Date()) {
  const today = startOfDay(now);
  const dd = clampDay(item.dueDay);
  const thisDue = new Date(today.getFullYear(), today.getMonth(), dd);
  const paid = (item.paid || []).includes(monthKey(thisDue));
  if (!paid) {
    const days = Math.round((thisDue - today) / DAY_MS);
    return { state: days < 0 ? 'overdue' : 'due', date: thisDue, days, monthKey: monthKey(thisDue) };
  }
  const next = new Date(today.getFullYear(), today.getMonth() + 1, dd);
  return { state: 'paid', date: next, days: Math.round((next - today) / DAY_MS), monthKey: monthKey(thisDue) };
}
export function dueText(st) {
  if (st.state === 'paid') return 'Paid \u00B7 next ' + shortDate(st.date);
  if (st.days < 0) return `${-st.days} day${st.days === -1 ? '' : 's'} overdue`;
  if (st.days === 0) return 'Due today';
  if (st.days === 1) return 'Due tomorrow';
  return `Due in ${st.days} days`;
}
export function upcoming(recurring, now = new Date(), limit = 3) {
  return recurring
    .filter((r) => r.active !== false)
    .map((r) => ({ item: r, st: recurringStatus(r, now) }))
    .filter((x) => x.st.state !== 'paid')
    .sort((a, b) => a.st.days - b.st.days)
    .slice(0, limit);
}

// ---------- insights ----------
export function categoryTotals(txs) {
  const m = {};
  txs.filter((t) => t.type !== 'income').forEach((t) => { m[t.category] = (m[t.category] || 0) + t.amount; });
  return Object.keys(m).map((k) => ({ key: k, total: m[k] })).sort((a, b) => b.total - a.total);
}
export function last7Days(txs, now = new Date()) {
  const L = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const k = dayKey(d);
    const total = sum(txs.filter((t) => t.type !== 'income' && dayKey(new Date(t.date)) === k).map((t) => t.amount));
    out.push({ label: L[d.getDay()], total, isToday: i === 0 });
  }
  return out;
}
export function groupByDay(txs, now = new Date()) {
  const todayK = dayKey(now);
  const yK = dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
  const groups = {};
  [...txs].sort((a, b) => new Date(b.date) - new Date(a.date)).forEach((t) => {
    const d = new Date(t.date); const k = dayKey(d);
    if (!groups[k]) groups[k] = { key: k, title: k === todayK ? 'Today' : k === yK ? 'Yesterday' : shortDate(d), total: 0, items: [] };
    groups[k].items.push(t);
    if (t.type !== 'income') groups[k].total += t.amount;
  });
  return Object.values(groups).sort((a, b) => (a.key < b.key ? 1 : -1));
}
export function toCSV(txs) {
  const rows = [['date', 'type', 'category', 'amount']];
  [...txs].sort((a, b) => new Date(a.date) - new Date(b.date))
    .forEach((t) => rows.push([dayKey(new Date(t.date)), t.type || 'expense', t.category, t.amount]));
  return rows.map((r) => r.join(',')).join('\n');
}
export const goalProgress = (g) => {
  if (!g || typeof g.target !== 'number' || typeof g.saved !== 'number') return 0;
  return g.target > 0 ? Math.min(1, g.saved / g.target) : 0;
};
