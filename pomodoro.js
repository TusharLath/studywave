const timer = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const focusSessions = document.getElementById("focusSessions");
const focusBtn = document.getElementById("focusBtn");
const breakBtn = document.getElementById("breakBtn");
const breakSessions = document.getElementById("breakSessions");
const focusTime = document.getElementById("focusTime");

let sessionCount = 0;
let breakCount = 0;
let totalFocusMinutes = 0;

let timeLeft = 25 * 60; // 25 minutes
let interval = null;

function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

startBtn.addEventListener("click", () => {

    if (interval) return;

    interval = setInterval(() => {

        if (timeLeft > 0) {
            timeLeft--;
            updateTimer();
        } else {

    if (breakBtn.classList.contains("active-mode")) {

        breakCount++;
        breakSessions.textContent = breakCount;

    } else {

        sessionCount++;
        focusSessions.textContent = sessionCount;
        totalFocusMinutes += 25;
        let hours = Math.floor(totalFocusMinutes / 60);
        let minutes = totalFocusMinutes % 60;

        if(hours > 0){
        focusTime.textContent = `${hours}h ${minutes}m`;
        } else {
        focusTime.textContent = `${minutes}m`;
}
    }

    clearInterval(interval);
    interval = null;

    alert("🍅 Session Complete!");
}
    }, 1000);

});

pauseBtn.addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

});

resetBtn.addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

    timeLeft = 25 * 60;
    updateTimer();

});

updateTimer();
focusBtn.addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

    timeLeft = 25 * 60;
    updateTimer();

    focusBtn.classList.add("active-mode");
    breakBtn.classList.remove("active-mode");

});

breakBtn.addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

    timeLeft = 5 * 60; // break
    updateTimer();

    breakBtn.classList.add("active-mode");
    focusBtn.classList.remove("active-mode");

});