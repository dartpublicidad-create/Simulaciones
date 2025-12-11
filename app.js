// ELEMENTOS
const startBtn = document.getElementById("start-btn");
const next1Btn = document.getElementById("next-1");
const finishBtn = document.getElementById("finish-btn");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modal-text");
const modalClose = document.getElementById("modal-close");

// EVENTOS
startBtn.addEventListener("click", () => showModule(1));
next1Btn.addEventListener("click", () => showModule(2));
finishBtn.addEventListener("click", finishMission);
modalClose.addEventListener("click", () => modal.classList.add("hidden"));

// FUNCIÓN PRINCIPAL PARA MOSTRAR MÓDULOS
function showModule(num) {
    document.getElementById("main-screen").style.display = "none";

    document.querySelectorAll(".module")
        .forEach(m => m.classList.remove("active"));

    const module = document.getElementById(`module-${num}`);
    module.classList.add("active");

    // Dibujar gráficos cuando aparezca el módulo
    if (num === 1) setTimeout(drawLinearGraph, 100);
    if (num === 2) setTimeout(drawQuadraticGraph, 100);
}

// GRÁFICO LINEAL
function drawLinearGraph() {
    const cv = document.getElementById("linear-canvas");
    const ctx = cv.getContext("2d");

    ctx.clearRect(0, 0, cv.width, cv.height);

    ctx.strokeStyle = "#1e90ff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(50, 350);
    ctx.lineTo(450, 50);
    ctx.stroke();
}

// GRÁFICO CUADRÁTICO
function drawQuadraticGraph() {
    const cv = document.getElementById("quadratic-canvas");
    const ctx = cv.getContext("2d");

    ctx.clearRect(0, 0, cv.width, cv.height);

    ctx.strokeStyle = "#ffcc00";
    ctx.lineWidth = 3;
    ctx.beginPath();

    for (let x = -10; x <= 10; x += 0.1) {
        let y = x * x;
        let px = 250 + x * 20;
        let py = 350 - y * 5;

        if (x === -10) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }

    ctx.stroke();
}

// FINAL DE MISIÓN
function finishMission() {
    modalText.textContent = "🎉 ¡Misión completada! Has aprendido funciones lineales y cuadráticas.";
    modal.classList.remove("hidden");
}
