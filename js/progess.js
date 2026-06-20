// RoutineX - Progress JS

function loadProgress() {
    const habits  = getHabits();
    const today   = todayStr();
    const water   = getWaterData();

    // Habits done today
    let done  = 0;
    let total = habits.length;
    let maxStreak = 0;
    let bestStreak = 0;

    habits.forEach(h => {
        if (h.lastDate === today && h.todayCount >= h.goal) done++;
        if (h.streak > maxStreak) maxStreak = h.streak;
        if (h.bestStreak > bestStreak) bestStreak = h.bestStreak;
    });

    // Update stat cards
    document.getElementById('totalStreak').textContent  = maxStreak;
    document.getElementById('habitsDone').textContent   = done;
    document.getElementById('habitsTotal').textContent  = total;
    document.getElementById('waterCount').textContent   = water.count || 0;
    document.getElementById('bestStreak').textContent   = bestStreak;

    // Completion ring
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const circumference = 314;
    const offset = circumference - (pct / 100) * circumference;

    document.getElementById('ringProgress').style.strokeDashoffset = offset;
    document.getElementById('ringPct').textContent = pct + '%';

    // Ring message
    const msg = pct === 100
        ? 'Perfect day! You crushed it! 🏆'
        : pct >= 70
        ? 'Almost there! Keep pushing 💪'
        : pct >= 40
        ? 'Good progress! Stay consistent 🔥'
        : 'Keep going! You can do it 💪';

    document.getElementById('ringMessage').textContent = msg;

    // Weekly report
    renderWeeklyReport(habits);

    // Missed today
    renderMissed(habits, today);
}

function renderWeeklyReport(habits) {
    const days    = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today   = new Date();
    const wrap    = document.getElementById('weeklyReport');

    if (!wrap) return;

    // Build last 7 days
    let rows = '';
    for (let i = 6; i >= 0; i--) {
        const d    = new Date(today);
        d.setDate(today.getDate() - i);
        const dStr = d.toISOString().split('T')[0];
        const name = days[d.getDay()];

        // Count completed habits that day
        // (We track only today accurately; past days show streak estimate)
        const isToday = i === 0;
        const total   = habits.length;
        const done    = isToday
            ? habits.filter(h => h.lastDate === dStr && h.todayCount >= h.goal).length
            : 0; // future: implement full history

        const pct = total > 0 ? Math.round((done / total) * 100) : 0;

        rows += `
        <div class="weekly-row">
            <span class="day-name">${name} ${isToday ? '(Today)' : ''}</span>
            <div class="weekly-bar-wrap">
                <div class="weekly-bar-fill" style="width:${isToday ? pct : 0}%"></div>
            </div>
            <span class="day-pct">${isToday ? pct + '%' : '--'}</span>
        </div>`;
    }

    wrap.innerHTML = rows;
}

function renderMissed(habits, today) {
    const list   = document.getElementById('missedList');
    if (!list) return;

    const missed = habits.filter(h => {
        const resetDay = h.lastDate !== today;
        const notDone  = h.todayCount < h.goal;
        return resetDay || notDone;
    });

    if (missed.length === 0) {
        list.innerHTML = '<div class="empty-state">Nothing missed today! 🎉</div>';
        return;
    }

    list.innerHTML = missed.map(h => `
        <div class="reminder-item" style="border-left-color:#EF4444;">
            <div class="reminder-info">
                <h3>${h.icon} ${h.name}</h3>
                <p>${h.todayCount}/${h.goal} done today</p>
            </div>
            <span style="font-size:22px;">⚠️</span>
        </div>
    `).join('');
}

// Init
loadProgress();