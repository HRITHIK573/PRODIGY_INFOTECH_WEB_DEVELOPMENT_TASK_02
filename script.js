let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;
let lapCount = 0;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function formatTime(time) {
    let hours = Math.floor(time / 3600000);
    let minutes = Math.floor((time % 3600000) / 60000);
    let seconds = Math.floor((time % 60000) / 1000);
    let milliseconds = Math.floor((time % 1000) / 10);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0")
    );
}

function updateDisplay() {
    let currentTime = elapsedTime;

    if (running) {
        currentTime += performance.now() - startTime;
    }

    display.textContent = formatTime(currentTime);
}

// Start button
document.getElementById("startBtn").addEventListener("click", function() {
    if (!running) {
        startTime = performance.now();
        running = true;

        timerInterval = setInterval(updateDisplay, 10);
    }
});

// Pause button
document.getElementById("pauseBtn").addEventListener("click", function() {
    if (running) {
        elapsedTime += performance.now() - startTime;
        running = false;

        clearInterval(timerInterval);
        updateDisplay();
    }
});

// Reset button
document.getElementById("resetBtn").addEventListener("click", function() {
    running = false;
    clearInterval(timerInterval);

    elapsedTime = 0;
    startTime = 0;
    lapCount = 0;

    display.textContent = "00:00:00.00";
    laps.innerHTML = "";
});

// Lap button
document.getElementById("lapBtn").addEventListener("click", function() {
    if (running) {
        lapCount++;

        let currentTime = elapsedTime +
            (performance.now() - startTime);

        let lap = document.createElement("li");

        lap.textContent =
            "Lap " + lapCount + " - " + formatTime(currentTime);

        laps.prepend(lap);
    }
});