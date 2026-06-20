// RoutineX - Gym Tracker JS

const GYM_KEY = 'routinex_gym';

const workoutEmoji = {
    chest:     '🏋️ Chest Day',
    back:      '💪 Back Day',
    legs:      '🦵 Leg Day',
    shoulders: '🏔️ Shoulders',
    arms:      '💪 Arms',
    cardio:    '🏃 Cardio',
    fullbody:  '🔥 Full Body',
    rest:      '😴 Rest Day'
};

// Get gym data
function getGymData() {
    return getData(GYM_KEY, {
        sessions: [],
        streak:   0,
        lastDate: ''
    });
}

// Save gym data
function saveGymData(data) {
    saveData(GYM_KEY, data);
}

// Log a workout
function logWorkout() {
    const type     = document.getElementById('workoutType').value;
    const duration = document.getElementById('workoutDuration').value;
    const calories = document.getElementById('workoutCalories').value;
    const notes    = document.getElementById('workoutNotes').value.trim();

    if (!duration) {
        showToast('Please enter workout duration! ⏱️');
        return;
    }

    const today = todayStr();
    const data  = getGymData();

    const session = {
        id:       Date.now(),
        type,
        duration: parseInt(duration),
        calories: parseInt(calories) || 0,
        notes,
        date:     today,
        time:     new Date().toLocaleTimeString('en-IN', {
            hour:   '2-digit',
            minute: '2-digit'
        })
    };

    // Update streak
    if (data.lastDate !== today && type !== 'rest') {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yStr = yesterday.toISOString().split('T')[0];

        if (data.lastDate === yStr) {
            data.streak++;
        } else if (data.lastDate !== today) {
            data.streak = 1;
        }

        data.lastDate = today;
    }

    data.sessions.unshift(session);
    saveGymData(data);

    // Clear form
    document.getElementById('workoutDuration').value = '';
    document.getElementById('workoutCalories').value = '';
    document.getElementById('workoutNotes').value    = '';

    showToast(`💪 Workout logged! Streak: ${data.streak} days`);
    renderGym();
}

// Delete a workout session
function deleteSession(id) {
    const data     = getGymData();
    data.sessions  = data.sessions.filter(s => s.id !== id);
    saveGymData(data);
    showToast('Session removed 🗑️');
    renderGym();
}

// Render gym page
function renderGym() {
    const data    = getGymData();
    const today   = new Date();
    const todayDay = today.getDay();

    // Stats
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - todayDay);
    const weekStr   = weekStart.toISOString().split('T')[0];

    const weeklySessions = data.sessions.filter(s =>
        s.date >= weekStr && s.type !== 'rest'
    );

    const sessionEl = document.getElementById('gymSessions');
    const streakEl  = document.getElementById('gymStreak');

    if (sessionEl) sessionEl.textContent = weeklySessions.length;
    if (streakEl)  streakEl.textContent  = data.streak;

    // Highlight today in weekly plan
    for (let i = 0; i <= 6; i++) {
        const el = document.getElementById(`day-${i}`);
        if (!el) continue;
        el.classList.remove('today', 'done');
        if (i === todayDay) el.classList.add('today');
    }

    // Mark done days this week
    weeklySessions.forEach(s => {
        const d   = new Date(s.date);
        const day = d.getDay();
        const el  = document.getElementById(`day-${day}`);
        if (el) el.classList.add('done');
    });

    // History list
    const list = document.getElementById('gymHistory');
    if (!list) return;

    if (data.sessions.length === 0) {
        list.innerHTML = '<div class="empty-state">No workouts logged yet. Let\'s go! 💪</div>';
        return;
    }

    list.innerHTML = data.sessions.slice(0, 20).map(s => `
        <div class="gym-item">
            <div class="gym-item-top">
                <h3>${workoutEmoji[s.type] || s.type}</h3>
                <button class="delete-btn" onclick="deleteSession(${s.id})">🗑️</button>
            </div>
            <div class="gym-item-meta">
                <span class="gym-meta-tag">📅 ${s.date}</span>
                <span class="gym-meta-tag">⏱️ ${s.duration} min</span>
                ${s.calories ? `<span class="gym-meta-tag">🔥 ${s.calories} cal</span>` : ''}
                ${s.notes    ? `<span class="gym-meta-tag">📝 ${s.notes}</span>`         : ''}
            </div>
        </div>
    `).join('');
}

// Init
renderGym();