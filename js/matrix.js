const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

let skull = "☠";
let fontSize = 22;
let columns = canvas.width / fontSize;
let drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

let rainActive = true;

function drawRain() {
    if (!rainActive) return;

    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ffcc";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        ctx.fillText(skull, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.97)
            drops[i] = 0;

        drops[i]++;
    }
}

let rainInterval = setInterval(drawRain, 50);

// Stop rain after 5 seconds
setTimeout(() => {
    rainActive = false;
    clearInterval(rainInterval);
    drawSkullPattern();
}, 5000);

function drawSkullPattern() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(0,255,204,0.08)";
    ctx.font = "18px monospace";

    const skullArt = [
        "           ☠☠☠☠☠           ",
        "        ☠☠☠☠☠☠☠☠☠        ",
        "      ☠☠☠        ☠☠☠      ",
        "     ☠☠              ☠☠     ",
        "    ☠☠    ☠      ☠    ☠☠    ",
        "    ☠☠                    ☠☠    ",
        "     ☠☠     ☠☠☠☠☠☠     ☠☠     ",
        "      ☠☠      ☠☠☠      ☠☠      ",
        "        ☠☠☠☠☠☠☠☠☠☠☠☠        ",
        "           ☠☠☠☠☠☠           "
    ];

    let startY = canvas.height / 2 - 120;

    skullArt.forEach((line, index) => {
        ctx.fillText(line, canvas.width / 2 - 180, startY + index * 25);
    });
}