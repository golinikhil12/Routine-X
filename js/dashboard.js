// RoutineX - Dashboard JS

function loadDashboard() {
    const today    = todayStr();
    const habits   = getHabits();
    const water    = getWaterData();
    const gymData  = getData('routinex_gym', { sessions: [], streak: 0 });
    const settings = getData('routinex_settings', {});

    // Greeting based on time
    const hour     = new Date().getHours();
    const greeting = hour < 12
        ? 'Good Morning'
        : hour < 17
        ? 'Good Afternoon'
        : 'Good Evening';

    const name = settings.name || 'Nikhil';

    const greetEl = document.getElementById('dashGreeting');
    const dateEl  = document.getElementById('dashDate');

    if (greetEl) greetEl.textContent = `${greeting}, ${name}! 👋`;
    if (dateEl)  dateEl.textContent  = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        day:     'numeric',
        month:   'long',
        year:    'numeric'
    });

    // Streak
    let maxStreak = 0;
    habits.forEach(h => {
        if (h.streak > maxStreak) maxStreak = h.streak;
    });
    const streakEl = document.getElementById('dashStreak');
    if (streakEl) streakEl.textContent = maxStreak;

    // Water
    const waterEl = document.getElementById('dashWater');
    if (waterEl) waterEl.textContent = water.count || 0;

    // Gym sessions this week
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekStr   = weekStart.toISOString().split('T')[0];
    const gymCount  = gymData.sessions.filter(s =>
        s.date >= weekStr && s.type !== 'rest'
    ).length;
    const gymEl = document.getElementById('dashGym');
    if (gymEl) gymEl.textContent = gymCount;

    // Habits done today
    const habitsDone  = habits.filter(h =>
        h.lastDate === today && h.todayCount >= h.goal
    ).length;
    const habitsEl = document.getElementById('dashHabits');
    if (habitsEl) habitsEl.textContent = habitsDone;

    // Progress bars
    const waterPct  = water.goal > 0
        ? Math.min(Math.round((water.count / water.goal) * 100), 100)
        : 0;

    const habitPct  = habits.length > 0
        ? Math.round((habitsDone / habits.length) * 100)
        : 0;

    const gymTarget = 5; // goal: 5 sessions per week
    const gymPct    = Math.min(Math.round((gymCount / gymTarget) * 100), 100);

    setBar('waterBar',  'waterBarPct',  waterPct);
    setBar('habitBar',  'habitBarPct',  habitPct);
    setBar('gymBar',    'gymBarPct',    gymPct);

    // Reminders
    renderDashReminders();

    // Habits list
    renderDashHabits(habits, today);
}

function setBar(barId, pctId, pct) {
    const bar = document.getElementById(barId);
    const lbl = document.getElementById(pctId);
    if (bar) bar.style.width = pct + '%';
    if (lbl) lbl.textContent = pct + '%';
}

function renderDashReminders() {
    const list      = document.getElementById('dashReminders');
    if (!list) return;

    const reminders = getData('routinex_reminders', []);
    const enabled   = reminders.filter(r => r.enabled).slice(0, 5);

    if (enabled.length === 0) {
        list.innerHTML = '<div class="empty-state">No reminders set yet ⏰</div>';
        return;
    }

    // Sort by time
    enabled.sort((a, b) => a.time.localeCompare(b.time));

    list.innerHTML = enabled.map(r => `
        <div class="dash-reminder-item">
            <div>
                <h3>${r.name}</h3>
                <p>${r.repeat}</p>
            </div>
            <span class="dash-reminder-time">${formatTime(r.time)}</span>
        </div>
    `).join('');
}

function renderDashHabits(habits, today) {
    const list = document.getElementById('dashHabitsList');
    if (!list) return;

    if (habits.length === 0) {
        list.innerHTML = '<div class="empty-state">No habits yet. Add some! 🎯</div>';
        return;
    }

    list.innerHTML = habits.slice(0, 6).map(h => {
        const done = h.lastDate === today && h.todayCount >= h.goal;
        return `
        <div class="dash-habit-item" style="border-left-color:${done ? '#22C55E' : '#E2E8F0'}">
            <div>
                <h3>${h.icon} ${h.name}</h3>
                <p>${h.todayCount}/${h.goal} done · 🔥 ${h.streak} day streak</p>
            </div>
            <span class="dash-habit-check">${done ? '✅' : '⭕'}</span>
        </div>
        `;
    }).join('');
}

// Format time helper (reuse from reminders.js)
function formatTime(time) {
    const [h, m] = time.split(':');
    const hour   = parseInt(h);
    const ampm   = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${m} ${ampm}`;
}

// Init
loadDashboard();