// RoutineX - Water Tracker JS

const WATER_KEY = 'routinex_water';

function getWaterData() {
    const data  = getData(WATER_KEY, { count: 0, goal: 10, date: '' });
    const today = todayStr();

    // Reset if new day
    if (data.date !== today) {
        data.count = 0;
        data.date  = today;
        saveData(WATER_KEY, data);
    }

    return data;
}

function addWater() {
    const data = getWaterData();

    if (data.count >= data.goal) {
        showToast('Daily water goal reached! 🎉');
        return;
    }

    data.count++;
    saveData(WATER_KEY, data);
    showToast(`💧 ${data.count}/${data.goal} glasses!`);
    renderWater();
}

function removeWater() {
    const data = getWaterData();
    if (data.count <= 0) return;
    data.count--;
    saveData(WATER_KEY, data);
    renderWater();
}

function setWaterGoal(goal) {
    const data = getWaterData();
    data.goal  = parseInt(goal) || 10;
    saveData(WATER_KEY, data);
    renderWater();
}

function renderWater() {
    const data = getWaterData();
    const pct  = Math.min((data.count / data.goal) * 100, 100);

    const countEl = document.getElementById('waterCount');
    const goalEl  = document.getElementById('waterGoal');
    const fillEl  = document.getElementById('waterFill');
    const pctEl   = document.getElementById('waterPct');

    if (countEl) countEl.textContent = data.count;
    if (goalEl)  goalEl.textContent  = data.goal;
    if (fillEl)  fillEl.style.height = pct + '%';
    if (pctEl)   pctEl.textContent   = Math.round(pct) + '%';
}