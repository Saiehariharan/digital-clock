
const clock = document.getElementById("clock");
const period = document.getElementById("period");
const date = document.getElementById("date");
const formatBtn = document.getElementById("formatBtn");

let is24Hour = false;

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    period.textContent = hours >= 12 ? "PM" : "AM";

    if (!is24Hour) {
        hours = hours % 12 || 12;
    }

    const formattedHours = String(hours).padStart(2, "0");

    clock.textContent =
        `${formattedHours}:${minutes}:${seconds}`;

    date.textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function toggleFormat() {
    is24Hour = !is24Hour;

    formatBtn.textContent = is24Hour
        ? "Switch to 12 Hour"
        : "Switch to 24 Hour";

    updateClock();
}

updateClock();
setInterval(updateClock, 1000);
