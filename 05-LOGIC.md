# 05 LOGIC (all of it is already coded and tested in `src/logic.js`)

Call these. Do not rewrite them.

| Function | Gives you |
|---|---|
| `computeBudget(state)` | `{ salary, bills, savings, buffer, spendable, spent, spentToday, allowance, leftToday, remaining, ringProgress, cycle }` |
| `getCycle(now, salaryDay)` | `{ start, nextStart, daysTotal, dayIndex, daysLeft }` |
| `inCycle(tx, cycle)` | true if the transaction is in the current month |
| `recurringStatus(item)` | `{ state: 'due'|'overdue'|'paid', date, days, monthKey }` |
| `dueText(status)` | "Due in 6 days", "Due tomorrow", "3 days overdue", "Paid · next 5 Jan" |
| `upcoming(recurring, now, limit)` | the next unpaid bills, soonest first |
| `categoryTotals(txs)` | `[{ key, total }]` biggest first (expenses only) |
| `last7Days(txs)` | 7 items `{ label, total, isToday }` |
| `groupByDay(txs)` | `[{ key, title, total, items }]` newest first |
| `toCSV(txs)` | CSV text |
| `goalProgress(goal)` | 0 to 1 |
| `formatINR(n)`, `formatNumber(n)` | "₹12,34,567" with Indian commas |
| `CATEGORIES`, `catOf(key)` | the 8 categories with icon names |

## The rules behind them
1. **Month** = salary day to the day before the next salary day. Salary day is 1 to 28.
2. **Bills** = sum of all active EMIs and subscriptions. They are reserved up front. Marking a bill paid does NOT create an expense (it is already reserved).
3. **Savings** = salary x savings%. **Buffer** = salary x buffer%.
4. **Spendable** = salary + extra income this month - bills - savings - buffer (never below 0).
5. **Today's allowance** = floor((Spendable - spent before today) / days left including today).
6. **Safe to spend today** (`leftToday`) = allowance - spent today. It can go negative; show it with a minus sign.
7. **Ring** shows `leftToday / allowance` and drains as you spend.
8. **Goals**: "Add money" only raises the goal's saved amount. It does not touch the budget (savings are already reserved by rule 3).
9. **Reminders**: 9:00 AM the day before and on the due day, for unpaid bills. `syncReminders(recurring)` already does this.

## Worked example (salary 10,000, savings 20%, buffer 10%, bills 1,699, day 11 of 31, 200 spent, 80 of it today)
Savings 2,000. Buffer 1,000. Spendable 10,000 - 1,699 - 2,000 - 1,000 = 5,301. Spent before today 120, so 5,181 left, 21 days left, allowance 246. Left today 246 - 80 = **166**. Left this month 5,301 - 200 = **5,101**.
If your numbers do not match this example, you broke something.
