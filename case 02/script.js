
const colorBoxes = document.querySelectorAll('.color-box');

const colorsQue = ['#9d1111', '#139113', '#074aa1', '#b8b827', '#de9ca6', '#d93ad9'];

let isStarted = false;
let interval = null;

function render() {
    colorBoxes.forEach((box, index) => {
        box.style.backgroundColor = colorsQue[index];
    });
}

function rotate() {
    if (!isStarted) return;
    colorsQue.unshift(colorsQue.pop());
    render();
}

function start() {
    if (isStarted) {
        return;
    }
    isStarted = true;
    interval = setInterval(rotate, 2000);
    const btnStart = document.getElementById("btn-start").style.display = "none";
    const btnStop = document.getElementById("btn-stop").style.display = "inline-block";
}

function stop() {
    isStarted = false;
    if (interval) {
        clearInterval(interval);
    }
    const btnStart = document.getElementById("btn-start").style.display = "inline-block";
    const btnStop = document.getElementById("btn-stop").style.display = "none";
}
