// RoutineX - Main App JS

// Daily Motivational Quotes
const quotes = [
    "Small steps every day lead to big results. 🚀",
    "Discipline is the bridge between goals and achievement. 💪",
    "You don't have to be great to start, but you have to start to be great. 🌟",
    "Consistency is more important than perfection. 🔥",
    "Every day is a new chance to improve yourself. 🌅",
    "Success is the sum of small efforts repeated day in and day out. 📈",
    "Push yourself because no one else is going to do it for you. 💯",
    "Wake up with determination. Go to bed with satisfaction. 😴",
    "Your only limit is your mind. 🧠",
    "Make each day your masterpiece. 🎯"
];

// Show daily quote (changes each day)
function loadDailyQuote() {
    const el = document.getElementById('dailyQuote');
    if (!el) return;
    const dayIndex = new Date().getDay();
    el.textContent = quotes[dayIndex % quotes.length];
}

// Format date to readable string
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        weekday: 'short',
        day:     'numeric',
        month:   'short'
    });
}

// Get today's date string (YYYY-MM-DD)
function todayStr() {
    return new Date().toISOString().split('T')[0];
}

// Save data to localStorage
function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// Get data from localStorage
function getData(key, fallback = null) {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
}

// Show toast notification
function showToast(message) {
    let toast = document.getElementById('routinex-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'routinex-toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: #1E293B;
            color: white;
            padding: 12px 24px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 700;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
            font-family: 'Urbanist', sans-serif;
            white-space: nowrap;
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

// ─────────────────────────────────────────
// FIRST LAUNCH - Ask for name
// ─────────────────────────────────────────

function checkFirstLaunch() {
    const settings = getData('routinex_settings', {});
    if (!settings.name) {
        showNameModal();
    }
}

function showNameModal() {
    const modal = document.createElement('div');
    modal.id = 'nameModal';
    modal.style.cssText = `
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 99999;
        font-family: 'Urbanist', sans-serif;
        padding: 20px;
    `;

    modal.innerHTML = `
        <div style="
            background: white;
            border-radius: 25px;
            padding: 32px 24px;
            width: 100%;
            max-width: 360px;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0,0,0,0.2);
        ">
            <div style="font-size:52px; margin-bottom:12px;">👋</div>

            <h2 style="
                font-size: 24px;
                font-weight: 900;
                color: #1E293B;
                margin-bottom: 8px;
            ">Welcome to RoutineX!</h2>

            <p style="
                font-size: 14px;
                color: #64748B;
                font-weight: 600;
                margin-bottom: 24px;
            ">What should we call you?</p>

            <input
                type="text"
                id="nameInput"
                placeholder="Enter your name..."
                maxlength="20"
                style="
                    width: 100%;
                    padding: 14px;
                    border-radius: 14px;
                    border: 2px solid #E2E8F0;
                    outline: none;
                    font-size: 16px;
                    font-family: 'Urbanist', sans-serif;
                    font-weight: 600;
                    text-align: center;
                    margin-bottom: 16px;
                    box-sizing: border-box;
                "
            />

            <button
                onclick="saveName()"
                style="
                    width: 100%;
                    padding: 14px;
                    border-radius: 14px;
                    border: none;
                    background: linear-gradient(135deg, #F97316, #FB923C);
                    color: white;
                    font-size: 16px;
                    font-weight: 800;
                    cursor: pointer;
                    font-family: 'Urbanist', sans-serif;
                "
            >🚀 Let's Go!</button>
        </div>
    `;

    document.body.appendChild(modal);

    setTimeout(() => {
        const input = document.getElementById('nameInput');
        if (input) input.focus();
    }, 300);

    document.getElementById('nameInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') saveName();
    });
}

function saveName() {
    const input = document.getElementById('nameInput');
    const name  = input ? input.value.trim() : '';

    if (!name) {
        input.style.borderColor = '#EF4444';
        input.placeholder = 'Please enter your name!';
        return;
    }

    const settings = getData('routinex_settings', {});
    settings.name  = name;
    saveData('routinex_settings', settings);

    const modal = document.getElementById('nameModal');
    if (modal) modal.remove();

    if (typeof loadHomePage === 'function') loadHomePage();

    showToast(`Welcome to RoutineX, ${name}! 🎉`);
}

// ─────────────────────────────────────────
// INIT
// ─────────────────────────────────────────

loadDailyQuote();
checkFirstLaunch();