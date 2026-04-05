const men = [
    document.getElementById("a"),
    document.getElementById("b"),
    document.getElementById("c"),
    document.getElementById("d"),
    document.getElementById("e"),
    document.getElementById("f")
];

let queue = ["F", "A", "B", "C", "D", "E"];
let isStarted = false;
let interval = null;


function render() {
        for (let i = 0; i < men.length; i++) {
            men[i].textContent = queue[i];
        }
}

function rotate() {
    if (!isStarted) return;
    queue.unshift(queue.pop());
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


