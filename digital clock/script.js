let clock = document.querySelector("#clock");

setInterval(function(){
    let time = new Date();

    let Hours = time.getHours();
    let Minutes = time.getMinutes();
    let Seconds = time.getSeconds();
    let ampm = "AM";

    if (Hours >= 12) {
        ampm = "PM";
    }
    if (Hours > 12) {
        Hours = Hours - 12;
    }

    if (Hours === 0) {
        Hours = 12;
    }

    Hours = Hours.toString().padStart(2, "0");
    Minutes = Minutes.toString().padStart(2, "0");
    Seconds = Seconds.toString().padStart(2, "0");


    clock.innerText = `${Hours}:${Minutes}:${Seconds} ${ampm}`;
}, 1000);