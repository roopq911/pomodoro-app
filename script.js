// Timer Configuration
const TIMER_MODES = {
    work: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
};

// State Variables
let currentMode = 'work';
let timeLeft = TIMER_MODES.work;
let timerInterval = null;
let isRunning = false;
let sessionCount = 0;
let totalTime = TIMER_MODES.work;

// DOM Elements
const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const modeButtons = document.querySelectorAll('.mode-btn');
const sessionCountDisplay = document.getElementById('sessionCount');
const sessionDots = document.querySelectorAll('.dot');
const alertSound = document.getElementById('alertSound');
const themeToggle = document.getElementById('themeToggle');
const progressBar = document.getElementById('progressBar');

// Initialize
init();

function init() {
    loadFromLocalStorage();
    updateDisplay();
    updateSessionDisplay();
    setupEventListeners();
}

// Event Listeners
function setupEventListeners() {
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);
    themeToggle.addEventListener('click', toggleTheme);
    
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            isRunning ? pauseTimer() : startTimer();
        }
    });
}

// Timer Functions
function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    timerDisplay.classList.add('pulse');
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();
        updateProgressBar();
        
        if (timeLeft <= 0) {
            timerComplete();
        }
    }, 1000);
}

function pauseTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    timerDisplay.classList.remove('pulse');
    saveToLocalStorage();
}

function resetTimer() {
    pauseTimer();
    timeLeft = TIMER_MODES[currentMode];
    totalTime = timeLeft;
    updateDisplay();
    updateProgressBar();
    saveToLocalStorage();
}

function timerComplete() {
    pauseTimer();
    alertSound.play();
    
    if (currentMode === 'work') {
        sessionCount++;
        updateSessionDisplay();
        
        if (sessionCount >= 4) {
            switchMode('long');
            sessionCount = 0;
        } else {
            switchMode('short');
        }
    } else {
        switchMode('work');
    }
    
    saveToLocalStorage();
}

// Mode Switching
function switchMode(mode) {
    if (isRunning) pauseTimer();
    
    currentMode = mode;
    timeLeft = TIMER_MODES[mode];
    totalTime = timeLeft;
    
    // Update UI
    modeButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    
    document.body.className = document.body.classList.contains('dark-theme') 
        ? `dark-theme ${mode}-mode` 
        : `${mode}-mode`;
    
    updateDisplay();
    updateProgressBar();
    saveToLocalStorage();
}

// Display Updates
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateProgressBar() {
    const progress = (timeLeft / totalTime) * 100;
    progressBar.style.width = `${progress}%`;
}

function updateSessionDisplay() {
    sessionCountDisplay.textContent = sessionCount;
    
    sessionDots.forEach((dot, index) => {
        dot.classList.toggle('completed', index < sessionCount);
    });
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const icon = themeToggle.querySelector('.theme-icon');
    icon.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    
    // Maintain mode class
    const modeClass = `${currentMode}-mode`;
    if (!document.body.classList.contains(modeClass)) {
        document.body.classList.add(modeClass);
    }
    
    saveToLocalStorage();
}

// Local Storage
function saveToLocalStorage() {
    const data = {
        currentMode,
        timeLeft,
        sessionCount,
        isDarkTheme: document.body.classList.contains('dark-theme')
    };
    localStorage.setItem('pomodoroData', JSON.stringify(data));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('pomodoroData');
    if (saved) {
        const data = JSON.parse(saved);
        currentMode = data.currentMode || 'work';
        timeLeft = data.timeLeft || TIMER_MODES.work;
        sessionCount = data.sessionCount || 0;
        totalTime = TIMER_MODES[currentMode];
        
        if (data.isDarkTheme) {
            document.body.classList.add('dark-theme');
            themeToggle.querySelector('.theme-icon').textContent = '☀️';
        }
        
        // Set active mode button
        modeButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === currentMode);
        });
        
        document.body.classList.add(`${currentMode}-mode`);
    }
}

// Notification Permission (Optional)
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// Show browser notification when timer completes
function showNotification() {
    if ('Notification' in window && Notification.permission === 'granted') {
        const title = currentMode === 'work' ? 'Work Session Complete!' : 'Break Time Over!';
        const body = currentMode === 'work' 
            ? 'Great job! Time for a break.' 
            : 'Break is over. Ready to focus?';
        
        new Notification(title, {
            body,
            icon: '🍅'
        });
    }
}
