// RoutineX - AI Features JS

const AI_KEY = 'routinex_ai';

// ─────────────────────────────────────────
// AI HABIT SUGGESTIONS
// ─────────────────────────────────────────

const habitSuggestions = {
    health: [
        { icon: '💊', name: 'Take Vitamins',        goal: 1, tip: 'Best taken after breakfast.' },
        { icon: '🧘', name: 'Meditate 10 mins',     goal: 1, tip: 'Start your day with calm.' },
        { icon: '🚶', name: 'Walk 10,000 Steps',    goal: 1, tip: 'Break it into 3 walks.' },
        { icon: '😴', name: 'Sleep 8 Hours',        goal: 1, tip: 'Sleep before 11 PM.' },
        { icon: '🌿', name: 'No Junk Food',         goal: 1, tip: 'Prep healthy snacks ahead.' }
    ],
    fitness: [
        { icon: '🏋️', name: 'Gym Session',          goal: 1, tip: 'Aim for 5 days a week.' },
        { icon: '🤸', name: 'Morning Stretching',   goal: 1, tip: '10 mins prevents injuries.' },
        { icon: '🏃', name: 'Run 5km',              goal: 1, tip: 'Track your pace weekly.' },
        { icon: '💪', name: 'Push-ups 50 reps',     goal: 1, tip: 'Split into 5 sets of 10.' },
        { icon: '🚴', name: 'Cycling 30 mins',      goal: 1, tip: 'Great low-impact cardio.' }
    ],
    mind: [
        { icon: '📚', name: 'Read 30 Mins',         goal: 1, tip: 'Read before bed.' },
        { icon: '✍️', name: 'Journal Writing',      goal: 1, tip: 'Write 3 things you\'re grateful for.' },
        { icon: '🧠', name: 'Learn Something New',  goal: 1, tip: 'Even 15 mins a day compounds.' },
        { icon: '📵', name: 'No Phone 1 Hour',      goal: 1, tip: 'Best in the morning.' },
        { icon: '🎯', name: 'Plan Tomorrow',        goal: 1, tip: 'Do it every evening.' }
    ],
    nutrition: [
        { icon: '🥗', name: 'Eat Vegetables',       goal: 3, tip: 'One with each meal.' },
        { icon: '🥤', name: 'Protein Shake',        goal: 1, tip: 'Post workout is ideal.' },
        { icon: '🍎', name: 'Eat 2 Fruits',         goal: 2, tip: 'Natural sugar is fine.' },
        { icon: '🚫', name: 'No Sugar Today',       goal: 1, tip: 'Replace with fruits.' },
        { icon: '🥜', name: 'Eat Healthy Fats',     goal: 1, tip: 'Nuts, avocado, olive oil.' }
    ],
    sleep: [
        { icon: '😴', name: 'Sleep by 11 PM',       goal: 1, tip: 'Set a recurring reminder.' },
        { icon: '📵', name: 'No Screen 30 Mins',    goal: 1, tip: 'Read a book instead.' },
        { icon: '🌙', name: 'Night Routine',        goal: 1, tip: 'Same time every night.' },
        { icon: '☕', name: 'No Caffeine After 6',  goal: 1, tip: 'Switch to herbal tea.' },
        { icon: '🛏️', name: 'Make Your Bed',        goal: 1, tip: 'Sets a productive tone.' }
    ]
};

// Get AI suggestions based on existing habits
function getAISuggestions() {
    const habits     = getData('routinex_habits', []);
    const habitNames = habits.map(h => h.name.toLowerCase());
    const suggestions = [];

    // Pick suggestions the user doesn't already have
    Object.values(habitSuggestions).forEach(category => {
        category.forEach(s => {
            if (!habitNames.includes(s.name.toLowerCase())) {
                suggestions.push(s);
            }
        });
    });

    // Shuffle and return top 5
    return suggestions
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);
}

// ─────────────────────────────────────────
// BEHAVIOR PATTERN ANALYSIS
// ─────────────────────────────────────────

function analyzePatterns() {
    const habits  = getData('routinex_habits', []);
    const gym     = getData('routinex_gym', { sessions: [], streak: 0 });
    const water   = getData('routinex_water', { count: 0, goal: 10 });
    const today   = todayStr();

    const insights = [];

    // Streak analysis
    const streaks = habits.map(h => h.streak);
    const maxStreak = Math.max(...streaks, 0);

    if (maxStreak >= 7) {
        insights.push({
            type:    'success',
            emoji:   '🔥',
            title:   'Streak Master!',
            message: `You have a ${maxStreak}-day streak! Keep it up.`
        });
    } else if (maxStreak >= 3) {
        insights.push({
            type:    'info',
            emoji:   '📈',
            title:   'Building Momentum',
            message: `${maxStreak} days in a row. Push to 7 for a strong habit!`
        });
    } else {
        insights.push({
            type:    'warning',
            emoji:   '💡',
            title:   'Start Your Streak',
            message: 'Complete habits daily to build a streak and stay consistent.'
        });
    }

    // Water analysis
    const waterPct = water.goal > 0
        ? Math.round((water.count / water.goal) * 100)
        : 0;

    if (waterPct >= 100) {
        insights.push({
            type:    'success',
            emoji:   '💧',
            title:   'Hydration Goal Met!',
            message: 'You\'ve hit your water goal today. Great job!'
        });
    } else if (waterPct >= 50) {
        insights.push({
            type:    'info',
            emoji:   '💧',
            title:   'Halfway Hydrated',
            message: `${water.count}/${water.goal} glasses done. Keep drinking!`
        });
    } else {
        insights.push({
            type:    'warning',
            emoji:   '💧',
            title:   'Drink More Water',
            message: 'You\'re behind on hydration. Drink a glass now!'
        });
    }

    // Gym analysis
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekStr   = weekStart.toISOString().split('T')[0];
    const gymCount  = gym.sessions.filter(s =>
        s.date >= weekStr && s.type !== 'rest'
    ).length;

    if (gymCount >= 5) {
        insights.push({
            type:    'success',
            emoji:   '💪',
            title:   'Gym Warrior!',
            message: `${gymCount} gym sessions this week. You\'re crushing it!`
        });
    } else if (gymCount >= 3) {
        insights.push({
            type:    'info',
            emoji:   '💪',
            title:   'Good Gym Week',
            message: `${gymCount} sessions done. Aim for 5 this week!`
        });
    } else {
        insights.push({
            type:    'warning',
            emoji:   '🏋️',
            title:   'Hit the Gym',
            message: 'Only ' + gymCount + ' session(s) this week. Time to get moving!'
        });
    }

    // Habit completion analysis
    const todayDone  = habits.filter(h =>
        h.lastDate === today && h.todayCount >= h.goal
    ).length;
    const totalHabits = habits.length;

    if (totalHabits === 0) {
        insights.push({
            type:    'info',
            emoji:   '🍎',
            title:   'Add Your First Habit',
            message: 'Start with 2-3 small habits for best results.'
        });
    } else if (todayDone === totalHabits) {
        insights.push({
            type:    'success',
            emoji:   '🏆',
            title:   'Perfect Day!',
            message: 'All habits completed today. You\'re on fire!'
        });
    } else {
        insights.push({
            type:    'warning',
            emoji:   '🎯',
            title:   'Habits Pending',
            message: `${todayDone}/${totalHabits} habits done. Finish strong today!`
        });
    }

    return insights;
}

// ─────────────────────────────────────────
// SMART ROUTINE RECOMMENDATIONS
// ─────────────────────────────────────────

function getRoutineRecommendations() {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 10) {
        return {
            title:   '🌅 Morning Routine',
            message: 'Best time for: hydration, exercise, meditation, and planning your day.',
            actions: ['💧 Drink water first', '🧘 Meditate 10 mins', '🏃 Morning walk', '📋 Review your habits']
        };
    } else if (hour >= 10 && hour < 14) {
        return {
            title:   '☀️ Peak Hours',
            message: 'Your brain is sharpest now. Best time for deep work and study.',
            actions: ['📚 Study or deep work', '🥗 Healthy lunch', '💊 Take vitamins', '💧 Stay hydrated']
        };
    } else if (hour >= 14 && hour < 18) {
        return {
            title:   '🌤️ Afternoon Boost',
            message: 'Great time for gym, creative work, or learning something new.',
            actions: ['🏋️ Gym session', '🎯 Complete pending habits', '💧 Drink water', '📵 Limit social media']
        };
    } else if (hour >= 18 && hour < 22) {
        return {
            title:   '🌆 Evening Wind Down',
            message: 'Time to reflect, plan tomorrow, and prepare for rest.',
            actions: ['✍️ Journal your day', '📋 Plan tomorrow', '📚 Read 30 mins', '😴 Limit screens']
        };
    } else {
        return {
            title:   '🌙 Night Mode',
            message: 'Time to rest. Good sleep is the foundation of all habits.',
            actions: ['😴 Sleep by 11 PM', '📵 No screens', '🧘 Deep breathing', '💤 Relax your mind']
        };
    }
}

// ─────────────────────────────────────────
// PERSONALIZED MOTIVATION MESSAGES
// ─────────────────────────────────────────

function getMotivationMessage() {
    const habits    = getData('routinex_habits', []);
    const maxStreak = Math.max(...habits.map(h => h.streak), 0);
    const today     = todayStr();
    const todayDone = habits.filter(h =>
        h.lastDate === today && h.todayCount >= h.goal
    ).length;
    const total = habits.length;

    if (total === 0) {
        return "Welcome to RoutineX! Add your first habit and start your journey. 🚀";
    }

    if (todayDone === total && total > 0) {
        return `Perfect day, Nikhil! All ${total} habits done. You're unstoppable! 🏆`;
    }

    if (maxStreak >= 30) {
        return `30+ day streak! You've built a real lifestyle change. Incredible! 🔥`;
    }

    if (maxStreak >= 7) {
        return `${maxStreak} days strong! Consistency is your superpower. Keep going! 💪`;
    }

    if (todayDone > 0) {
        return `${todayDone}/${total} habits done today. You're making progress! 🎯`;
    }

    return "Every expert was once a beginner. Start today and never stop! 🌟";
}

// ─────────────────────────────────────────
// RENDER AI PAGE (if on ai page)
// ─────────────────────────────────────────

function renderAIPage() {
    renderAISuggestions();
    renderInsights();
    renderRoutineCard();
    renderMotivation();
}

function renderAISuggestions() {
    const wrap = document.getElementById('aiSuggestions');
    if (!wrap) return;

    const suggestions = getAISuggestions();

    if (suggestions.length === 0) {
        wrap.innerHTML = '<div class="empty-state">You\'ve added all suggested habits! 🎉</div>';
        return;
    }

    wrap.innerHTML = suggestions.map(s => `
        <div class="ai-suggestion-item">
            <div class="ai-suggestion-info">
                <h3>${s.icon} ${s.name}</h3>
                <p>💡 ${s.tip}</p>
            </div>
            <button class="ai-add-btn" onclick="addSuggestedHabit(
                '${s.icon}',
                '${s.name.replace(/'/g, "\\'")}',
                ${s.goal}
            )">+ Add</button>
        </div>
    `).join('');
}

function addSuggestedHabit(icon, name, goal) {
    const habits = getData('routinex_habits', []);

    if (habits.find(h => h.name === name)) {
        showToast('Habit already added! ✅');
        return;
    }

    habits.push({
        id:         Date.now(),
        name,
        icon,
        category:   'health',
        goal,
        streak:     0,
        bestStreak: 0,
        todayCount: 0,
        lastDate:   ''
    });

    saveData('routinex_habits', habits);
    showToast(`${icon} ${name} added! 🎯`);
    renderAISuggestions();
}

function renderInsights() {
    const wrap = document.getElementById('aiInsights');
    if (!wrap) return;

    const insights = analyzePatterns();

    wrap.innerHTML = insights.map(i => `
        <div class="insight-item insight-${i.type}">
            <div class="insight-icon">${i.emoji}</div>
            <div class="insight-body">
                <h3>${i.title}</h3>
                <p>${i.message}</p>
            </div>
        </div>
    `).join('');
}

function renderRoutineCard() {
    const wrap = document.getElementById('routineCard');
    if (!wrap) return;

    const rec = getRoutineRecommendations();

    wrap.innerHTML = `
        <div class="routine-rec-card">
            <h3>${rec.title}</h3>
            <p>${rec.message}</p>
            <ul class="routine-actions-list">
                ${rec.actions.map(a => `<li>${a}</li>`).join('')}
            </ul>
        </div>
    `;
}

function renderMotivation() {
    const wrap = document.getElementById('aiMotivation');
    if (!wrap) return;
    wrap.textContent = getMotivationMessage();
}

// Auto-init if AI page elements exist
if (document.getElementById('aiSuggestions')) {
    renderAIPage();
}