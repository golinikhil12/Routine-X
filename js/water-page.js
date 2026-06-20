// RoutineX - Water Page JS

const WATER_LOG_KEY = 'routinex_water_log';

// Get today's water log entries
function getWaterLog() {
    const today = todayStr();
    const log   = getData(WATER_LOG_KEY, { date: '', entries: [] });

    if (log.date !== today) {
        return { date: today, entries: [] };
    }

    return log;
}

// Save water log
function saveWaterLog(log) {
    saveData(WATER_LOG_KEY, log);
}

// Override addWater to also log entry time
const _origAddWater = addWater;

function addWater() {
    const data = getWaterData();

    if (data.count >= data.goal) {
        showToast('Daily water goal reached! 🎉');
        return;
    }

    data.count++;
    saveData(WATER_KEY, data);

    // Log entry
    const log = getWaterLog();
    log.entries.push({
        glass: data.count,
        time:  new Date().toLocaleTimeString('en-IN', {
            hour:   '2-digit',
            minute: '2-digit'
        })
    });
    saveWaterLog(log);

    showToast(`💧 ${data.count}/${data.goal} glasses!`);
    renderWater();
    renderWaterLog();
}

// Override removeWater to also remove last log entry
function removeWater() {
    const data = getWaterData();
    if (data.count <= 0) return;

    data.count--;
    saveData(WATER_KEY, data);

    // Remove last log entry
    const log = getWaterLog();
    log.entries.pop();
    saveWaterLog(log);

    showToast('Removed one glass 🔄');
    renderWater();
    renderWaterLog();
}

// Render water log list
function renderWaterLog() {
    const list = document.getElementById('waterLog');
    if (!list) return;

    const log = getWaterLog();

    if (log.entries.length === 0) {
        list.innerHTML = '<div class="empty-state">No water logged yet. Stay hydrated! 💧</div>';
        return;
    }

    list.innerHTML = [...log.entries].reverse().map((e, i) => `
        <div class="water-log-item">
            <span>💧 Glass ${log.entries.length - i}</span>
            <small>🕐 ${e.time}</small>
        </div>
    `).join('');
}

// Init page
renderWater();
renderWaterLog();