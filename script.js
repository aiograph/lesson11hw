//task1
const timer = document.createElement('p');
let time = 60; //minutes
const halftime = time / 2;

timer.textContent = time;

document.body.append(timer);

setInterval(() => {
    if(Number(timer.textContent) === halftime){
        console.log("Task1: Залишилось менше половини!");
    }

    if(Number(timer.textContent) > 0){
        time--;
        timer.textContent = time;
    }
}, 60000);

//task2
const timert = document.createElement('p');
const startBtn = document.createElement('button');

const t = 30;

let timet = t; //seconds

timert.textContent = timet.toFixed(3);
startBtn.textContent = 'startTimer';

document.body.append(timert);
document.body.append(startBtn);

startBtn.addEventListener('click', (e) => {
    e.preventDefault();
    timet = t;

    startBtn.disabled = true;
    
    const interval = setInterval(() => {
        if(timet > 0){
            timet = timet - 0.0034; //в джаваскрипті сетінтервал з інтервалом 1 мс якось каряво працює тому на око в МЕНЕ на пк значання 0.0034 виглядає приблизно норм
            timert.textContent = timet.toFixed(3);
            if(timet < 10){
                timert.style.color = 'red'; //вибачте але дуже не хочу писати кейфрейми і робити анімацію ....(
            }
        } else{
            timert.textContent = 0;
            startBtn.disabled = false;
            clearInterval(interval);
        }
    }, 1);
});