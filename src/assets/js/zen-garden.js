// assets/js/zen-garden.js

let gardenCanvas, gardenCtx;
let stones = [];
let isDrawing = false;
let drawPath = [];
let draggingStone = null;
let dragOffset = { x: 0, y: 0 };

function randomColor() {
  const colors = ['#d3e7ca', '#b1ccb4', '#e0dfd5', '#b4b1a3'];
  return colors[Math.floor(Math.random() * colors.length)];
}

window.startZenGarden = function (canvasId) {
  gardenCanvas = document.getElementById(canvasId);
  gardenCtx = gardenCanvas.getContext('2d');
  stones = [
    { x: 140, y: 180, r: 36, color: randomColor() },
    { x: 350, y: 120, r: 30, color: randomColor() },
    { x: 480, y: 260, r: 25, color: randomColor() },
  ];
  drawPath = [];
  draggingStone = null;

  gardenCanvas.onmousedown = function (e) {
    const rect = gardenCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    draggingStone = null;

    // Taş sürükleme
    for (let stone of stones) {
      if (Math.hypot(stone.x - mx, stone.y - my) < stone.r) {
        draggingStone = stone;
        dragOffset.x = mx - stone.x;
        dragOffset.y = my - stone.y;
        return;
      }
    }
    // Çizim başlatma
    isDrawing = true;
    drawPath.push([{ x: mx, y: my }]);
    drawGarden();
  };

  gardenCanvas.onmousemove = function (e) {
    const rect = gardenCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    if (draggingStone) {
      draggingStone.x = mx - dragOffset.x;
      draggingStone.y = my - dragOffset.y;
      drawGarden();
      return;
    }
    if (isDrawing && drawPath.length > 0) {
      drawPath[drawPath.length - 1].push({ x: mx, y: my });
      drawGarden();
    }
  };

  gardenCanvas.onmouseup = function () {
    draggingStone = null;
    isDrawing = false;
  };
  gardenCanvas.onmouseleave = function () {
    draggingStone = null;
    isDrawing = false;
  };

  drawGarden();
};

function drawGarden() {
  if (!gardenCtx || !gardenCanvas) return;
  // Background
  gardenCtx.clearRect(0, 0, gardenCanvas.width, gardenCanvas.height);
  gardenCtx.fillStyle = '#e9ede5';
  gardenCtx.fillRect(0, 0, gardenCanvas.width, gardenCanvas.height);

  // Kum çizgileri (paths)
  for (let path of drawPath) {
    gardenCtx.beginPath();
    gardenCtx.moveTo(path[0].x, path[0].y);
    for (let pt of path) gardenCtx.lineTo(pt.x, pt.y);
    gardenCtx.strokeStyle = '#b7bb9d';
    gardenCtx.lineWidth = 3.4;
    gardenCtx.globalAlpha = 0.7;
    gardenCtx.lineCap = 'round';
    gardenCtx.stroke();
    gardenCtx.globalAlpha = 1;
  }

  // Taşlar (stones)
  for (let stone of stones) {
    gardenCtx.save();
    gardenCtx.shadowColor = "#b3bca5";
    gardenCtx.shadowBlur = 18;
    gardenCtx.beginPath();
    gardenCtx.arc(stone.x, stone.y, stone.r, 0, 2 * Math.PI);
    gardenCtx.fillStyle = stone.color;
    gardenCtx.fill();
    gardenCtx.strokeStyle = "#a9bca5";
    gardenCtx.lineWidth = 2.3;
    gardenCtx.stroke();
    gardenCtx.restore();
  }
}

// Temizlik için:
window.stopZenGarden = function () {
  if (!gardenCanvas) return;
  gardenCanvas.onmousedown = null;
  gardenCanvas.onmousemove = null;
  gardenCanvas.onmouseup = null;
  gardenCanvas.onmouseleave = null;
  gardenCanvas = null;
  gardenCtx = null;
};
