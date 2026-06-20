// RoutineX - Notifications JS

// Register Service Worker
async function registerSW() {
    if (!('serviceWorker' in navigator)) {
        console.log('Service Worker not supported');
        return;
    }

    try {
        const reg = await navigator.serviceWorker.register('/sw.js');
        console.log('RoutineX SW registered:', reg.scope);
        await requestNotificationPermission();
        scheduleAllReminders();
    } catch (err) {
        console.error('SW registration failed:', err);
    }
}

// Request notification permission
async function requestNotificationPermission() {
    if (!('Notification' in window)) return;

    if (Notification.permission === 'default') {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
            showToast('🔔 Notifications enabled!');
        }
    }
}

// Schedule all reminders as notifications
function scheduleAllReminders() {
    if (Notification.permission !== 'granted') return;

    const reminders = getData('routinex_reminders', []);
    const now       = new Date();

    reminders
        .filter(r => r.enabled)
        .forEach(r => {
            const [hour, min] = r.time.split(':').map(Number);

            // Calculate next trigger time
            const next = new Date();
            next.setHours(hour, min, 0, 0);

            // If time already passed today, schedule for tomorrow
            if (next <= now) {
                next.setDate(next.getDate() + 1);
            }

            const delay = next.getTime() - now.getTime();

            // Send to service worker
            navigator.serviceWorker.ready.then(reg => {
                reg.active.postMessage({
                    type:  'SCHEDULE_NOTIFICATION',
                    title: `⏰ RoutineX Reminder`,
                    body:  `Time for: ${r.name}`,
                    delay
                });
            });
        });
}

// Send instant notification
function sendInstantNotification(title, body) {
    if (Notification.permission !== 'granted') return;

    navigator.serviceWorker.ready.then(reg => {
        reg.showNotification(title, {
            body,
            icon:    '/assets/icons/icon-192.png',
            badge:   '/assets/icons/icon-192.png',
            vibrate: [200, 100, 200],
            tag:     'routinex-instant'
        });
    });
}

// Water reminder every hour
function scheduleWaterReminder() {
    if (Notification.permission !== 'granted') return;

    const settings = getData('routinex_settings', {});
    if (!settings.notif || !settings.notif.water) return;

    const water = getData('routinex_water', { count: 0, goal: 10 });
    if (water.count >= water.goal) return;

    // Schedule every 60 minutes
    const oneHour = 60 * 60 * 1000;

    navigator.serviceWorker.ready.then(reg => {
        reg.active.postMessage({
            type:  'SCHEDULE_NOTIFICATION',
            title: '💧 Hydration Reminder',
            body:  `You've had ${water.count}/${water.goal} glasses. Drink water now!`,
            delay: oneHour
        });
    });
}

// Streak reminder — warn before midnight if not done
function checkStreakReminder() {
    if (Notification.permission !== 'granted') return;

    const now   = new Date();
    const hour  = now.getHours();

    // Only warn between 8 PM and 11 PM
    if (hour < 20 || hour >= 23) return;

    const habits  = getData('routinex_habits', []);
    const today   = todayStr();
    const pending = habits.filter(h =>
        !(h.lastDate === today && h.todayCount >= h.goal)
    );

    if (pending.length === 0) return;

    sendInstantNotification(
        '🔥 Don\'t Break Your Streak!',
        `${pending.length} habit(s) not done yet today. Complete them before midnight!`
    );
}

// Init
registerSW();

// Check streak reminder every hour
setInterval(checkStreakReminder, 60 * 60 * 1000);

// Schedule water reminder
scheduleWaterReminder();