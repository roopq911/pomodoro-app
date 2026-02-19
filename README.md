# 🍅 Pomodoro Productivity App

A modern, feature-rich web-based time management application implementing the Pomodoro Technique.

## 📋 Project Description

The Pomodoro Productivity App is a web-based time management tool developed using HTML, CSS, and JavaScript. It implements the Pomodoro Technique by providing focused work sessions followed by structured breaks. The application includes timer controls, session tracking, and mode switching functionality to enhance productivity and concentration.

## ✨ Features

### Core Features
- ⏱️ **Timer Modes**
  - Work Session: 25 minutes
  - Short Break: 5 minutes
  - Long Break: 15 minutes

- 🎮 **Timer Controls**
  - Start/Pause/Reset functionality
  - Keyboard shortcut (Space bar) for Start/Pause

- 📊 **Session Tracking**
  - Visual session counter (0-4)
  - Automatic long break after 4 work sessions
  - Session dots indicator

- 🔔 **Audio Alert**
  - Sound notification when timer completes

### Advanced Features
- 🌓 **Dark/Light Theme Toggle**
- 📈 **Progress Bar Animation**
- 💾 **Local Storage**
  - Saves current mode, time, and session count
  - Persists theme preference
- 🎨 **Dynamic Background Colors**
  - Different colors for each mode
- 📱 **Fully Responsive Design**
- ⌨️ **Keyboard Shortcuts**

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling (Flexbox, Animations, Transitions)
- **JavaScript (ES6)** - Timer logic, DOM manipulation, Local Storage
- **Google Fonts** - Poppins font family

## 📁 Project Structure

```
pomodoro-app/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and animations
├── script.js       # Timer logic and interactivity
└── README.md       # Project documentation
```

## 🚀 How to Use

1. **Open the App**: Open `index.html` in your web browser
2. **Select Mode**: Click on Work, Short Break, or Long Break
3. **Start Timer**: Click "Start" button or press Space bar
4. **Pause/Resume**: Click "Pause" or press Space bar again
5. **Reset**: Click "Reset" to restart the current timer
6. **Theme Toggle**: Click the moon/sun icon to switch themes

## 🎯 App Flow

1. User starts a 25-minute work session
2. Timer counts down to 0:00
3. Audio alert plays when complete
4. Session count increases
5. Automatically switches to 5-minute short break
6. After 4 work sessions, triggers 15-minute long break
7. Cycle repeats

## 💡 Key Features Explained

### Session Management
- Tracks completed Pomodoro sessions (max 4)
- Visual dots show progress
- Auto-switches to appropriate break mode

### Progress Bar
- Animated progress indicator
- Updates in real-time during countdown

### Local Storage
- Saves your progress automatically
- Resume where you left off
- Remembers theme preference

### Responsive Design
- Works on desktop, tablet, and mobile
- Adaptive layout for all screen sizes

## 🎨 Color Scheme

- **Work Mode**: Red gradient (#e74c3c)
- **Short Break**: Blue gradient (#3498db)
- **Long Break**: Purple gradient (#9b59b6)

## ⌨️ Keyboard Shortcuts

- `Space` - Start/Pause timer

## 🔧 Customization

You can easily customize timer durations in `script.js`:

```javascript
const TIMER_MODES = {
    work: 25 * 60,    // 25 minutes
    short: 5 * 60,    // 5 minutes
    long: 15 * 60     // 15 minutes
};
```

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 🎓 Learning Outcomes

This project demonstrates:
- DOM manipulation
- setInterval() for countdown timers
- Event handling
- Local Storage API
- CSS animations and transitions
- Responsive web design
- State management in vanilla JavaScript

## 📝 Future Enhancements

- Task list integration
- Statistics dashboard
- Custom timer durations
- Multiple timer presets
- Export session data
- Motivational quotes

## 👨‍💻 Author

Created as part of 25 Mini Projects series

## 📄 License

Free to use for educational purposes

---

**Enjoy your productive Pomodoro sessions! 🍅**
