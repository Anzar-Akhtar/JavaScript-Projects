let timer = document.querySelector("#timer");
let startBtn = document.querySelector("#startBtn");
let stopBtn = document.querySelector("#stopBtn");
let resetBtn = document.querySelector("#resetBtn");

let hours = 0;
let minutes = 0;
let seconds = 0;

let interval = null;

startBtn.addEventListener("click", () => {
    if (interval !== null) {
        return;
    }
    interval = setInterval(() => {
        seconds++;
        if(seconds === 60){
            seconds = 0;
            minutes++;
        }
        if(minutes === 60){
            minutes = 0;
            hours ++;
        }

        let h = hours.toString().padStart(2, "0");
        let m = minutes.toString().padStart(2, "0");
        let s = seconds.toString().padStart(2, "0");

        timer.innerText = `${h}:${m}:${s}`;
    }, 1000);
});


stopBtn.addEventListener("click", ()=>{
    clearInterval(interval);
    interval = null;
});

resetBtn.addEventListener("click", ()=>{
    clearInterval(interval);
    interval = null;
    hours = 0;
    minutes = 0;
    seconds = 0;
    timer.innerText = "00:00:00";
});