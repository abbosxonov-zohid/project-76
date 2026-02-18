const input = document.getElementById("input");
const startBtn = document.getElementById("start-btn");
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const message = document.getElementById("message");

let interval;

startBtn.addEventListener("click", () => {
  clearInterval(interval); 

  const targetTime = new Date(input.value);

  if (!input.value) {
    message.textContent = "Iltimos, sana tanlang!";
    return;
  }

  interval = setInterval(() => {
    const now = new Date();
    const difference = targetTime - now;

    if (difference <= 0) {
      clearInterval(interval);
      days.textContent = 0;
      hours.textContent = 0;
      minutes.textContent = 0;
      seconds.textContent = 0;
      message.textContent = "Time is up!";
      return;
    }

    const daysValue = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hoursValue = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutesValue = Math.floor(
      (difference % (1000 * 60 * 60)) / (1000 * 60),
    );
    const secondsValue = Math.floor((difference % (1000 * 60)) / 1000);

    days.textContent = daysValue;
    hours.textContent = hoursValue;
    minutes.textContent = minutesValue;
    seconds.textContent = secondsValue;
    message.textContent = ""; 
  }, 1000);
});
