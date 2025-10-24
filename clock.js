// ==================== Tab Switching ====================
const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// ==================== Digital Clock ====================
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12 || 12; // convert to 12-hour format
  const formattedTime = 
    `${hours.toString().padStart(2, '0')}:${minutes
      .toString().padStart(2, '0')}:${seconds
      .toString().padStart(2, '0')} ${ampm}`;

  document.getElementById('digital-clock').textContent = formattedTime;
}
setInterval(updateClock, 1000);
updateClock();

// ==================== Stopwatch ====================
let stopwatchInterval;
let stopwatchRunning = false;
let elapsedTime = 0; // in milliseconds

const stopwatchDisplay = document.getElementById('stopwatch-display');
const startStopwatch = document.getElementById('start-stopwatch');
const stopStopwatch = document.getElementById('stop-stopwatch');
const resetStopwatch = document.getElementById('reset-stopwatch');

function updateStopwatchDisplay() {
  const totalSeconds = Math.floor(elapsedTime / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = Math.floor((elapsedTime % 1000) / 10);

  stopwatchDisplay.textContent = 
    `${minutes.toString().padStart(2, '0')}:${seconds
      .toString().padStart(2, '0')}:${milliseconds
      .toString().padStart(2, '0')}`;
}

startStopwatch.addEventListener('click', () => {
  if (stopwatchRunning) return;
  stopwatchRunning = true;
  let lastTime = Date.now();
  stopwatchInterval = setInterval(() => {
    const now = Date.now();
    elapsedTime += now - lastTime;
    lastTime = now;
    updateStopwatchDisplay();
  }, 10);
});

stopStopwatch.addEventListener('click', () => {
  stopwatchRunning = false;
  clearInterval(stopwatchInterval);
});

resetStopwatch.addEventListener('click', () => {
  stopwatchRunning = false;
  clearInterval(stopwatchInterval);
  elapsedTime = 0;
  updateStopwatchDisplay();
});

updateStopwatchDisplay();

// ==================== Timer ====================
let timerInterval;
let timerRunning = false;
let remainingTime = 0;

const timerDisplay = document.getElementById('timer-display');
const startTimer = document.getElementById('start-timer');
const pauseTimer = document.getElementById('pause-timer');
const resetTimer = document.getElementById('reset-timer');
const minInput = document.getElementById('minutes');
const secInput = document.getElementById('seconds');

function updateTimerDisplay() {
  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;
  timerDisplay.textContent = 
    `${minutes.toString().padStart(2, '0')}:${seconds
      .toString().padStart(2, '0')}`;
}

startTimer.addEventListener('click', () => {
  if (timerRunning) return;

  if (remainingTime === 0) {
    const mins = parseInt(minInput.value) || 0;
    const secs = parseInt(secInput.value) || 0;
    remainingTime = mins * 60 + secs;
    if (remainingTime <= 0) return;
  }

  timerRunning = true;
  timerInterval = setInterval(() => {
    if (remainingTime > 0) {
      remainingTime--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      timerRunning = false;
      alert('Time’s up!');
    }
  }, 1000);
});

pauseTimer.addEventListener('click', () => {
  timerRunning = false;
  clearInterval(timerInterval);
});

resetTimer.addEventListener('click', () => {
  timerRunning = false;
  clearInterval(timerInterval);
  remainingTime = 0;
  timerDisplay.textContent = "00:00";
  minInput.value = "";
  secInput.value = "";
});

updateTimerDisplay();
