// RoutineX - Reminders JS

const REMINDERS_KEY = 'routinex_reminders';

// Load reminders from localStorage
function getReminders() {
    return JSON.parse(localStorage.getItem(REMINDERS_KEY)) || [];
}

// Save reminders to localStorage
function saveReminders(reminders) {
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
}

// Add a new reminder
function addReminder() {
    const type    = document.getElementById('reminderType').value;
    const name    = document.getElementById('reminderName').value.trim();
    const time    = document.getElementById('reminderTime').value;
    const repeat  = document.getElementById('reminderRepeat').value;
    const note    = document.getElementById('reminderNote').value.trim();

    if (!name) {
        alert('Please enter a reminder name.');
        return;
    }

    if (!time) {
        alert('Please select a time.');
        return;
    }

    const reminder = {
        id: Date.now(),
        type,
        name,
        time,
        repeat,
        note,
        enabled: true
    };

    const reminders = getReminders();
    reminders.push(reminder);
    saveReminders(reminders);

    // Clear form
    document.getElementById('reminderType').value  = '';
    document.getElementById('reminderName').value  = '';
    document.getElementById('reminderTime').value  = '';
    document.getElementById('reminderRepeat').value = 'daily';
    document.getElementById('reminderNote').value  = '';

    renderReminders();
}

// Delete a reminder
function deleteReminder(id) {
    let reminders = getReminders();
    reminders = reminders.filter(r => r.id !== id);
    saveReminders(reminders);
    renderReminders();
}

// Toggle reminder on/off
function toggleReminder(id) {
    let reminders = getReminders();
    reminders = reminders.map(r => {
        if (r.id === id) r.enabled = !r.enabled;
        return r;
    });
    saveReminders(reminders);
    renderReminders();
}

// Emoji map for types
const typeEmoji = {
    water:    '💧',
    gym:      '💪',
    protein:  '🥤',
    study:    '📚',
    medicine: '💊',
    sleep:    '😴',
    custom:   '🍎'
};

// Render reminders list
function renderReminders() {
    const list = document.getElementById('remindersList');
    const reminders = getReminders();

    if (reminders.length === 0) {
        list.innerHTML = '<div class="empty-state">No reminders yet. Add one above! 🎯</div>';
        return;
    }

    list.innerHTML = reminders.map(r => `
        <div class="reminder-item" style="opacity:${r.enabled ? '1' : '0.5'}">
            <div class="reminder-info">
                <h3>${typeEmoji[r.type] || '🔔'} ${r.name}</h3>
                <p>${r.repeat} ${r.note ? '· ' + r.note : ''}</p>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
                <span class="reminder-time">${formatTime(r.time)}</span>
                <button class="delete-btn" onclick="toggleReminder(${r.id})">${r.enabled ? '🔔' : '🔕'}</button>
                <button class="delete-btn" onclick="deleteReminder(${r.id})">🗑️</button>
            </div>
        </div>
    `).join('');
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
renderReminders();