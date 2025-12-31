let hours = 0;
let minutes = 0;
let seconds = 0;
let timer = null;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("stopBtn").addEventListener("click", stop);
document.getElementById("resetBtn").addEventListener("click", reset);
document.getElementById("lapBtn").addEventListener("click", lap);

function updateTime() {
    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    display.textContent =
        String(hours).padStart(2, "0") + " : " +
        String(minutes).padStart(2, "0") + " : " +
        String(seconds).padStart(2, "0");
}

function start() {
    if (timer === null) {
        timer = setInterval(updateTime, 1000);
    }
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    clearInterval(timer);
    timer = null;

    hours = 0;
    minutes = 0;
    seconds = 0;

    display.textContent = "00 : 00 : 00";
    lapList.innerHTML = "";
}

function lap() {
    if (timer === null) return;

    const li = document.createElement("li");
    li.textContent =
        "Lap " + (lapList.children.length + 1) + " ➜ " +
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    lapList.appendChild(li);
}
