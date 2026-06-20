// RoutineX - Home Page JS

function loadHomePage() {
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

    // Name from settings — no hardcoding
    const name = settings.name || 'Friend';

    const greetEl = document.getElementById('homeGreeting');
    const dateEl  = document.getElementById('homeDate');

    if (greetEl) greetEl.textContent = `${greeting}, ${name} 👋`;
    if (dateEl) dateEl.textContent = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        day:     'numeric',
        month:   'long',
        year:    'numeric'
    });

    // Water circle
    const waterPct = water.goal > 0
        ? Math.min(Math.round((water.count / water.goal) * 100), 100)
        : 0;

    const waterCircle = document.getElementById('homeWaterCircle');
    const waterText   = document.getElementById('homeWaterText');

    if (waterCircle) {
        waterCircle.textContent = waterPct + '%';
        waterCircle.style.background = `conic-gradient(#06B6D4 ${waterPct}%, #E2E8F0 0%)`;
    }
    if (waterText) waterText.textContent = `${water.count} / ${water.goal} glasses`;

    // Streak
    const maxStreak = habits.length > 0
        ? Math.max(...habits.map(h => h.streak))
        : 0;
    const streakEl = document.getElementById('homeStreak');
    if (streakEl) streakEl.textContent = maxStreak;

    // Gym sessions this week
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekStr   = weekStart.toISOString().split('T')[0];
    const gymCount  = gymData.sessions.filter(s =>
        s.date >= weekStr && s.type !== 'rest'
    ).length;
    const gymEl = document.getElementById('homeGym');
    if (gymEl) gymEl.textContent = gymCount;

    // Habits circle
    const habitsDone = habits.filter(h =>
        h.lastDate === today && h.todayCount >= h.goal
    ).length;
    const habitTotal = habits.length;
    const habitPct   = habitTotal > 0
        ? Math.round((habitsDone / habitTotal) * 100)
        : 0;

    const habitCircle = document.getElementById('homeHabitCircle');
    const habitText   = document.getElementById('homeHabitText');

    if (habitCircle) {
        habitCircle.textContent = habitPct + '%';
        habitCircle.style.background = `conic-gradient(#F97316 ${habitPct}%, #E2E8F0 0%)`;
    }
    if (habitText) habitText.textContent = `${habitsDone} / ${habitTotal} done`;

    // Habits list preview
    renderHomeHabits(habits, today);

    // Reminders preview
    renderHomeReminders();

    // AI banner motivation
    const aiMsg = document.getElementById('aiBannerMsg');
    if (aiMsg && typeof getMotivationMessage === 'function') {
        aiMsg.textContent = getMotivationMessage();
    }
}

function renderHomeHabits(habits, today) {
    const list = document.getElementById('homeHabitsList');
    if (!list) return;

    if (habits.length === 0) {
        list.innerHTML = `<div class="empty-state">No habits yet. <a href="pages/habits.html" style="color:#F97316;">Add one!</a> 🎯</div>`;
        return;
    }

    list.innerHTML = habits.slice(0, 4).map(h => {
        const done = h.lastDate === today && h.todayCount >= h.goal;
        return `
        <div class="dash-habit-item" style="border-left-color:${done ? '#22C55E' : '#E2E8F0'}">
            <div>
                <h3>${h.icon} ${h.name}</h3>
                <p>${h.todayCount}/${h.goal} done · 🔥 ${h.streak} day streak</p>
            </div>
            <span class="dash-habit-check">${done ? '✅' : '⭕'}</span>
        </div>`;
    }).join('');

    if (habits.length > 4) {
        list.innerHTML += `
        <a href="pages/habits.html" style="
            display: block;
            text-align: center;
            padding: 12px;
            color: #F97316;
            font-weight: 700;
            font-size: 14px;
            text-decoration: none;
        ">View all ${habits.length} habits →</a>`;
    }
}

function renderHomeReminders() {
    const list = document.getElementById('homeRemindersList');
    if (!list) return;

    const reminders = getData('routinex_reminders', []);
    const enabled   = reminders
        .filter(r => r.enabled)
        .sort((a, b) => a.time.localeCompare(b.time))
        .slice(0, 3);

    if (enabled.length === 0) {
        list.innerHTML = `<div class="empty-state">No reminders set. <a href="pages/reminders.html" style="color:#F97316;">Add one!</a> ⏰</div>`;
        return;
    }

    list.innerHTML = enabled.map(r => `
        <div class="dash-reminder-item">
            <div>
                <h3>${r.name}</h3>
                <p>${r.repeat}</p>
            </div>
            <span class="dash-reminder-time">${formatTime(r.time)}</span>
        </div>
    `).join('');

    if (reminders.length > 3) {
        list.innerHTML += `
        <a href="pages/reminders.html" style="
            display: block;
            text-align: center;
            padding: 12px;
            color: #F97316;
            font-weight: 700;
            font-size: 14px;
            text-decoration: none;
        ">View all ${reminders.length} reminders →</a>`;
    }
}

// Format time to 12hr
function formatTime(time) {
    const [h, m] = time.split(':');
    const hour   = parseInt(h);
    const ampm   = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${m} ${ampm}`;
}

// Init
loadHomePage();