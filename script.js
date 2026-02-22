const startBtn = document.getElementById("startBtn");
const timersContainer = document.getElementById("timers");
const error = document.getElementById("error");

startBtn.addEventListener("click", function () {

  let h = parseInt(document.getElementById("hours").value) || 0;
  let m = parseInt(document.getElementById("minutes").value) || 0;
  let s = parseInt(document.getElementById("seconds").value) || 0;

  let totalSeconds = h * 3600 + m * 60 + s;

  if (totalSeconds <= 0) {
    error.textContent = "Enter valid time!";
    return;
  }

  error.textContent = "";

  let timerDiv = document.createElement("div");
  timerDiv.className = "timer";

  let timeSpan = document.createElement("span");
  timeSpan.textContent = formatTime(totalSeconds);

  let stopBtn = document.createElement("button");
  stopBtn.textContent = "Stop";

  timerDiv.appendChild(timeSpan);
  timerDiv.appendChild(stopBtn);
  timersContainer.appendChild(timerDiv);

  let interval = setInterval(function () {
    totalSeconds--;
    timeSpan.textContent = formatTime(totalSeconds);

    if (totalSeconds <= 0) {
      clearInterval(interval);
      timerDiv.classList.add("timer-ended");
      timeSpan.textContent = "Time's Up!";

      stopBtn.textContent = "Remove";
    }

  }, 1000);

  stopBtn.addEventListener("click", function () {
    clearInterval(interval);
    timerDiv.remove();
  });

});

function formatTime(total) {
  let hrs = Math.floor(total / 3600);
  let mins = Math.floor((total % 3600) / 60);
  let secs = total % 60;

  return (
    String(hrs).padStart(2, "0") + " : " +
    String(mins).padStart(2, "0") + " : " +
    String(secs).padStart(2, "0")
  );
}