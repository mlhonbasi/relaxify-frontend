// assets/js/bubble-game.js

let bubbles = [];
let ctx, canvas, animationId, isRunning = false;
let popSound;

function randomBubble() {
  return {
    x: Math.random() * (canvas.width - 50) + 25,
    y: canvas.height + 30,
    r: Math.random() * 18 + 22,
    speed: Math.random() * 1.3 + 0.7,
    color: randomColor(),
    alive: true,
    popping: false,
    popFrame: 0
  };
}

function randomColor() {
  // Pastel renkler
  const colors = ['#B2F7EF', '#EDF798', '#FFA5A5', '#B5FFD9', '#B28DFF', '#FFD6E0'];
  return colors[Math.floor(Math.random() * colors.length)];
}

function drawBubbles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bubbles.forEach(bubble => {
    if (!bubble.alive) return;
    if (bubble.popping) {
      drawPopAnimation(bubble);
      return;
    }
    ctx.beginPath();
    ctx.arc(bubble.x, bubble.y, bubble.r, 0, 2 * Math.PI);
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = bubble.color;
    ctx.shadowColor = "#fff";
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#fff";
    ctx.stroke();
    ctx.shadowBlur = 0;
  });
}

function drawPopAnimation(bubble) {
  // Basit genişleyen çember animasyonu
  ctx.save();
  ctx.beginPath();
  ctx.arc(bubble.x, bubble.y, bubble.r + bubble.popFrame * 2, 0, 2 * Math.PI);
  ctx.strokeStyle = bubble.color;
  ctx.globalAlpha = 1 - bubble.popFrame / 8;
  ctx.lineWidth = 2 + bubble.popFrame;
  ctx.stroke();
  ctx.restore();
  bubble.popFrame++;
  if (bubble.popFrame > 7) {
    bubble.alive = false;
  }
}

function updateBubbles() {
  // Yukarı doğru hareket
  bubbles.forEach(bubble => {
    if (bubble.alive && !bubble.popping) bubble.y -= bubble.speed;
  });
  // Sona gelenleri öldür
  bubbles.forEach(bubble => {
    if (bubble.y < -30) bubble.alive = false;
  });
  // Temizle
  bubbles = bubbles.filter(b => b.alive);
  // Sürekli yeni bubble ekle (en fazla 18 olsun)
  if (bubbles.length < 18 && isRunning) {
    if (Math.random() < 0.04) {
      bubbles.push(randomBubble());
    }
  }
}

function gameLoop() {
  if (!isRunning) return;
  updateBubbles();
  drawBubbles();
  animationId = requestAnimationFrame(gameLoop);
}

function onBubbleClick(event) {
  const rect = canvas.getBoundingClientRect();
  const mx = event.clientX - rect.left;
  const my = event.clientY - rect.top;
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const bubble = bubbles[i];
    if (bubble.alive && !bubble.popping) {
      const dx = mx - bubble.x;
      const dy = my - bubble.y;
      if (Math.sqrt(dx * dx + dy * dy) < bubble.r) {
        bubble.popping = true;
        bubble.popFrame = 0;
        if (popSound) {
          popSound.currentTime = 0;
          popSound.play();
        }
        break;
      }
    }
  }
}

window.startBubbleGame  = function(canvasId) {
  canvas = document.getElementById(canvasId);
  if (!canvas) return;
  ctx = canvas.getContext("2d");
  bubbles = Array.from({ length: 12 }, randomBubble);
  if (!popSound) {
    popSound = new Audio('/assets/sounds/pop.mp3');
    popSound.volume = 0.3;
  }
  canvas.addEventListener("click", onBubbleClick);
  isRunning = true;
  gameLoop();
}

window.stopBubbleGame = function () {
  isRunning = false;
  if (canvas) canvas.removeEventListener("click", onBubbleClick);
  cancelAnimationFrame(animationId);
}
