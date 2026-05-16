/**
 * Timer.js - Pomodoro Timer Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const timerDisplay = document.getElementById('timer-display');
    const timerProgress = document.getElementById('timer-progress');
    const startBtn = document.getElementById('timer-start');
    const resetBtn = document.getElementById('timer-reset');
    const sessionCountDisplay = document.getElementById('session-count');
    const timerLabel = document.getElementById('timer-label');

    let timeLeft = 25 * 60; // 25 minutes in seconds
    let timerId = null;
    let isWorkSession = true;
    let sessionCount = Storage.getSessionCount();

    sessionCountDisplay.innerText = sessionCount;

    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerDisplay.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        const total = isWorkSession ? 25 * 60 : 5 * 60;
        const progress = ((total - timeLeft) / total) * 100;
        timerProgress.style.width = `${progress}%`;
    }

    function startTimer() {
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
            startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
            return;
        }

        startBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();

            if (timeLeft <= 0) {
                clearInterval(timerId);
                timerId = null;
                handleSessionComplete();
            }
        }, 1000);
    }

    function handleSessionComplete() {
        if (isWorkSession) {
            sessionCount++;
            Storage.saveSessionCount(sessionCount);
            sessionCountDisplay.innerText = sessionCount;
            alert('Great work! Time for a 5-minute break.');
            isWorkSession = false;
            timeLeft = 5 * 60;
            timerLabel.innerText = 'Break Time';
            timerLabel.className = 'badge badge-accent';
        } else {
            alert('Break is over. Back to focus!');
            isWorkSession = true;
            timeLeft = 25 * 60;
            timerLabel.innerText = 'Focus Session';
            timerLabel.className = 'badge badge-primary';
        }
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
        updateDisplay();
    }

    function resetTimer() {
        clearInterval(timerId);
        timerId = null;
        isWorkSession = true;
        timeLeft = 25 * 60;
        timerLabel.innerText = 'Focus Session';
        timerLabel.className = 'badge badge-primary';
        startBtn.innerHTML = '<i class="fas fa-play"></i> Start';
        updateDisplay();
    }

    if (startBtn) startBtn.addEventListener('click', startTimer);
    if (resetBtn) resetBtn.addEventListener('click', resetTimer);

    updateDisplay();
});
