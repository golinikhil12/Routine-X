// RoutineX - Streaks & Habits JS

const HABITS_KEY = 'routinex_habits';

// Category emoji map
const catEmoji = {
    health:    '💪',
    fitness:   '🏃',
    mind:      '🧠',
    nutrition: '🥗',
    sleep:     '😴',
    custom:    '✨'
};

// Get habits
function getHabits() {
    return getData(HABITS_KEY, []);
}

// Save habits
function saveHabits(habits) {
    saveData(HABITS_KEY, habits);
}

// Add habit
function addHabit() {
    const name     = document.getElementById('habitName').value.trim();
    const category = document.getElementById('habitCategory').value;
    const goal     = parseInt(document.getElementById('habitGoal').value) || 1;
    const icon     = document.getElementById('habitIcon').value.trim() || catEmoji[category];

    if (!name) {
        showToast('Please enter a habit name! ✏️');
        return;
    }

    const habit = {
        id:       Date.now(),
        name,
        category,
        goal,
        icon,
        streak:   0,
        bestStreak: 0,
        todayCount: 0,
        lastDate: ''
    };

    const habits = getHabits();
    habits.push(habit);
    saveHabits(habits);

    // Clear form
    document.getElementById('habitName').value     = '';
    document.getElementById('habitGoal').value     = '';
    document.getElementById('habitIcon').value     = '';
    document.getElementById('habitCategory').value = 'health';

    showToast('Habit added! 🎯');
    renderHabits();
}

// Mark habit done (increment count)
function markDone(id) {
    const today  = todayStr();
    let habits   = getHabits();

    habits = habits.map(h => {
        if (h.id !== id) return h;

        // Reset count if new day
        if (h.lastDate !== today) {
            h.todayCount = 0;
        }

        if (h.todayCount < h.goal) {
            h.todayCount++;
            h.lastDate = today;

            // Update streak
            if (h.todayCount === h.goal) {
                h.streak++;
                if (h.streak > h.bestStreak) h.bestStreak = h.streak;
                showToast(`🔥 Streak: ${h.streak} days!`);
            } else {
                showToast(`✅ ${h.todayCount}/${h.goal} done!`);
            }
        } else {
            showToast('Already completed today! 🎉');
        }

        return h;
    });

    saveHabits(habits);
    renderHabits();
}

// Reset today's count for a habit
function resetHabit(id) {
    let habits = getHabits();
    habits = habits.map(h => {
        if (h.id === id) h.todayCount = 0;
        return h;
    });
    saveHabits(habits);
    showToast('Reset for today 🔄');
    renderHabits();
}

// Delete habit
function deleteHabit(id) {
    let habits = getHabits().filter(h => h.id !== id);
    saveHabits(habits);
    showToast('Habit deleted 🗑️');
    renderHabits();
}

// Render habits
function renderHabits() {
    const list   = document.getElementById('habitsList');
    const habits = getHabits();
    const today  = todayStr();

    if (!list) return;

    if (habits.length === 0) {
        list.innerHTML = '<div class="empty-state">No habits yet. Add one above! 🎯</div>';
        return;
    }

    list.innerHTML = habits.map(h => {
        // Reset count if new day
        if (h.lastDate !== today) h.todayCount = 0;

        const pct  = Math.min((h.todayCount / h.goal) * 100, 100);
        const done = h.todayCount >= h.goal;

        return `
        <div class="habit-item cat-${h.category}">
            <div class="habit-top">
                <h3>${h.icon} ${h.name}</h3>
                <button class="delete-btn" onclick="deleteHabit(${h.id})">🗑️</button>
            </div>
            <div class="habit-meta">
                ${catEmoji[h.category]} ${h.category} &nbsp;·&nbsp;
                🔥 Streak: ${h.streak} days &nbsp;·&nbsp;
                🏆 Best: ${h.bestStreak}
            </div>
            <div class="habit-progress-bar">
                <div class="habit-progress-fill" style="width:${pct}%"></div>
            </div>
            <p style="font-size:13px;color:#64748B;margin-bottom:10px;">
                ${h.todayCount} / ${h.goal} ${done ? '🎉 Completed!' : 'remaining'}
            </p>
            <div class="habit-actions">
                <button class="btn-done" onclick="markDone(${h.id})" ${done ? 'disabled' : ''}>
                    ${done ? '✅ Done!' : '➕ Mark Done'}
                </button>
                <button class="btn-reset" onclick="resetHabit(${h.id})">🔄 Reset</button>
            </div>
        </div>
        `;
    }).join('');
}

// Init
renderHabits();