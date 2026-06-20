// RoutineX - Settings JS

const SETTINGS_KEY = 'routinex_settings';

// Load saved settings on page load
function loadSettings() {
    const s = getData(SETTINGS_KEY, {});

    if (s.name)       document.getElementById('userName').value       = s.name;
    if (s.age)        document.getElementById('userAge').value        = s.age;
    if (s.gender)     document.getElementById('userGender').value     = s.gender;
    if (s.wakeUp)     document.getElementById('prefWakeUp').value     = s.wakeUp;
    if (s.sleep)      document.getElementById('prefSleep').value      = s.sleep;
    if (s.waterGoal)  document.getElementById('prefWaterGoal').value  = s.waterGoal;

    // Notifications
    if (s.notif) {
        document.getElementById('notifReminders').checked = s.notif.reminders ?? true;
        document.getElementById('notifQuotes').checked    = s.notif.quotes    ?? true;
        document.getElementById('notifStreaks').checked   = s.notif.streaks   ?? true;
        document.getElementById('notifWater').checked     = s.notif.water     ?? false;
    }
}

// Save profile
function saveProfile() {
    const s      = getData(SETTINGS_KEY, {});
    s.name       = document.getElementById('userName').value.trim();
    s.age        = document.getElementById('userAge').value;
    s.gender     = document.getElementById('userGender').value;
    saveData(SETTINGS_KEY, s);
    showToast('Profile saved! 👤');
}

// Save notification settings
function saveNotifSettings() {
    const s = getData(SETTINGS_KEY, {});
    s.notif = {
        reminders: document.getElementById('notifReminders').checked,
        quotes:    document.getElementById('notifQuotes').checked,
        streaks:   document.getElementById('notifStreaks').checked,
        water:     document.getElementById('notifWater').checked
    };
    saveData(SETTINGS_KEY, s);
    showToast('Notification settings saved! 🔔');
}

// Save preferences
function savePreferences() {
    const s       = getData(SETTINGS_KEY, {});
    s.waterGoal   = document.getElementById('prefWaterGoal').value || 10;
    s.wakeUp      = document.getElementById('prefWakeUp').value;
    s.sleep       = document.getElementById('prefSleep').value;
    saveData(SETTINGS_KEY, s);
    showToast('Preferences saved! 🎨');
}

// Export all data as JSON
function exportData() {
    const allData = {
        settings:  getData(SETTINGS_KEY, {}),
        habits:    getData('routinex_habits', []),
        reminders: getData('routinex_reminders', []),
        water:     getData('routinex_water', {}),
        waterLog:  getData('routinex_water_log', {})
    };

    const blob = new Blob(
        [JSON.stringify(allData, null, 2)],
        { type: 'application/json' }
    );

    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'routinex-backup.json';
    a.click();
    URL.revokeObjectURL(url);

    showToast('Data exported! 📤');
}

// Clear all data
function clearAllData() {
    const confirm = window.confirm(
        '⚠️ Are you sure? This will delete ALL your habits, reminders and progress!'
    );

    if (!confirm) return;

    localStorage.removeItem('routinex_habits');
    localStorage.removeItem('routinex_reminders');
    localStorage.removeItem('routinex_water');
    localStorage.removeItem('routinex_water_log');
    localStorage.removeItem(SETTINGS_KEY);

    showToast('All data cleared 🗑️');

    setTimeout(() => {
        window.location.href = '../index.html';
    }, 1500);
}

// Init
loadSettings();