// RoutineX - Service Worker

const CACHE_NAME = 'routinex-v1';

const ASSETS = [
    '/',
    '/index.html',
    '/css/style.css',
    '/css/dashboard.css',
    '/js/app.js',
    '/js/home.js',
    '/js/reminders.js',
    '/js/streaks.js',
    '/js/water.js',
    '/js/water-page.js',
    '/js/progress.js',
    '/js/gym.js',
    '/js/dashboard.js',
    '/js/settings.js',
    '/js/ai.js',
    '/pages/reminders.html',
    '/pages/habits.html',
    '/pages/progress.html',
    '/pages/water.html',
    '/pages/gym.html',
    '/pages/dashboard.html',
    '/pages/settings.html'
];

// Install — cache all assets
self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log('RoutineX: Caching assets');
            return cache.addAll(ASSETS);
        })
    );
    self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(k => k !== CACHE_NAME)
                    .map(k => caches.delete(k))
            )
        )
    );
    self.clients.claim();
});

// Fetch — serve from cache first
self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(cached => {
            return cached || fetch(e.request).catch(() => {
                return caches.match('/index.html');
            });
        })
    );
});

// ─────────────────────────────────────────
// PUSH NOTIFICATIONS
// ─────────────────────────────────────────

self.addEventListener('notificationclick', e => {
    e.notification.close();
    e.waitUntil(
        clients.openWindow('/')
    );
});

// Background notification trigger
self.addEventListener('message', e => {
    if (e.data && e.data.type === 'SCHEDULE_NOTIFICATION') {
        const { title, body, delay } = e.data;
        setTimeout(() => {
            self.registration.showNotification(title, {
                body,
                icon:   '/assets/icons/icon-192.png',
                badge:  '/assets/icons/icon-192.png',
                vibrate: [200, 100, 200],
                tag:    'routinex-reminder',
                renotify: true,
                actions: [
                    { action: 'done',   title: '✅ Done' },
                    { action: 'snooze', title: '⏰ Snooze' }
                ]
            });
        }, delay);
    }
});