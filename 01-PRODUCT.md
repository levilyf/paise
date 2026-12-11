# 01 PRODUCT

**Paise** is a personal money manager for one person on a small monthly salary.
It answers one question: **"How much can I safely spend today?"**

## Works offline, no login
Version 1 stores everything on the phone. No account, no server. (Login and sync come later, not now.)

## Setup (first launch only)
The user enters: monthly salary (number), salary day (1 to 28). Savings is 20% and buffer is 10% by default (changeable in Settings). Then the app opens on Home.

## Features (v1, nothing more)
1. **Home**: big "Safe to spend today" number inside a ring, "Left this month", "Days to go", the next 3 dues, the last 5 transactions.
2. **Add (+ button)**: expense or income. Amount with a number pad, one category, Save. Two taps after typing the amount.
3. **Activity**: all transactions grouped by day, with a daily total. Long-press a row to delete (with a confirm).
4. **Plans** (two parts, switch at the top):
   - **Bills**: EMIs and subscriptions. Name, amount, due day (1 to 28), type (EMI or Subscription), for EMIs optional "months left". Mark paid for this month. Reminders.
   - **Goals**: name, target, saved so far. "Add money" button on each. A ring shows progress.
5. **Insights**: this month's spending by category (donut) and the last 7 days (bars).
6. **Settings** (sheet from the gear on Home): salary, salary day, savings %, buffer %, appearance (System, Light, Dark), export CSV, reset all data.
7. **Reminders**: notification at 9:00 AM the day before and on the due day, for unpaid bills.

## NOT in v1 (do not build)
Login, sync, cloud, UPI or SMS reading, multiple accounts, budgets per category, widgets, biometrics, notes on transactions, editing past transactions, languages other than English, tablets.

## Money rules in one paragraph
Each month (from salary day to the day before the next salary day) the salary is split: Bills (sum of all active EMIs and subscriptions), Savings (savings % of salary), Buffer (buffer % of salary). What is left is **Spendable**. Safe to spend today = (Spendable minus spending before today) divided by days left including today, minus what was already spent today. Details are in `05-LOGIC.md`.
