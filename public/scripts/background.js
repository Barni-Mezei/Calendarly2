const canv = document.getElementById("background");
const context = canv.getContext("2d");

let points = [];

function _resize() {
    canv.width = canv.offsetWidth;
    canv.height = canv.offsetHeight;
}

window.addEventListener("resize", _resize);
_resize();


function randFloat(min, max) {
    return min + Math.random() * (max - min);
}

function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min));
}

window.addEventListener("mousemove", function (event) {
    if (Math.random() < 0.25) return;
    points.push({
        x: event.clientX + randFloat(-30, 30),
        y: event.clientY + randFloat(-30, 30),
        time: 1,
    });
});

window.addEventListener("mousedown", function (event) {
    for (let i = 0; i < 5; i++) {
        points.push({
            x: event.clientX + randFloat(-30, 30),
            y: event.clientY + randFloat(-30, 30),
            time: 0.5,
        });
    }
});


function backgroundLoop(elapsed) {
    context.clearRect(0, 0, canv.width, canv.height);

    // Draw points

    for (let p of points) {
        context.fillStyle = `rgba(255, 255, 255, ${p.time})`;

        context.fillRect(
            p.x + randFloat(-1, 1),
            p.y + randFloat(-1, 1),
            2, 2
        );

        // Decrease point life time
        p.time -= randFloat(0.005, 0.025);
    }

    // Remove faded points
    points = points.filter(p => p.time > 0);

    requestAnimationFrame(backgroundLoop);
}

backgroundLoop();
