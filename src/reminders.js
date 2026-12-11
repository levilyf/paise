// PATH: src/reminders.js
// Local reminders for EMIs/subscriptions. Call syncReminders(recurring) on app open and whenever recurring items change.
// Rule: remind at 9:00 AM the day BEFORE the due date and again at 9:00 AM ON the due date, only for unpaid items.
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { recurringStatus, formatINR } from './logic';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

export async function syncReminders(recurring) {
  try {
    const perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return;
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('reminders', { name: 'Reminders', importance: Notifications.AndroidImportance.DEFAULT });
    }
    await Notifications.cancelAllScheduledNotificationsAsync();
    const now = new Date();
    for (const item of recurring.filter((r) => r.active !== false)) {
      const st = recurringStatus(item, now);
      if (st.state === 'paid') continue;
      const due = st.date;
      const before = new Date(due.getFullYear(), due.getMonth(), due.getDate() - 1, 9, 0);
      const on = new Date(due.getFullYear(), due.getMonth(), due.getDate(), 9, 0);
      const plan = [
        { when: before, title: `${item.name} is due tomorrow`, body: formatINR(item.amount) },
        { when: on, title: `${item.name} is due today`, body: formatINR(item.amount) },
      ];
      for (const p of plan) {
        if (p.when <= now) continue;
        await Notifications.scheduleNotificationAsync({
          content: { title: p.title, body: p.body },
          trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: p.when, channelId: 'reminders' },
        });
      }
    }
  } catch (e) {
    // reminders are optional; never crash the app
  }
}
