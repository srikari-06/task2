let s = 0;
let m = 0;
let h = 0;
let x = null;

function d() {
    t.innerHTML =
        String(h).padStart(2, '0') + ":" +
        String(m).padStart(2, '0') + ":" +
        String(s).padStart(2, '0');
}

function run() {
    s++;

    if (s == 60) {
        s = 0;
        m++;
    }

    if (m == 60) {
        m = 0;
        h++;
    }

    d();
}

function start() {
    if (!x) {
        x = setInterval(run, 1000);
    }
}

function pause() {
    clearInterval(x);
    x = null;
}

function resetWatch() {
    pause();
    s = 0;
    m = 0;
    h = 0;
    d();
    laps.innerHTML = "";
}

function lap() {
    let li = document.createElement("li");
    li.innerHTML = t.innerHTML;
    laps.appendChild(li);
}

d();