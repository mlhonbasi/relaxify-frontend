console.log("✅ sand-game.js yüklendi");

if (!window.sketch) {
  window.sketch = new p5((p) => {
    let grid;
    let velocityGrid;
    let w = window.innerWidth < 600 ? 4 : 2;
    let cols, rows;
    let hueValue = 200;
    let gravity = 0.1;
    let isDrawing = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    function make2DArray(cols, rows) {
      let arr = new Array(cols);
      for (let i = 0; i < arr.length; i++) {
        arr[i] = new Array(rows).fill(0);
      }
      return arr;
    }

    function withinCols(i) {
      return i >= 0 && i < cols;
    }

    function withinRows(j) {
      return j >= 0 && j < rows;
    }

    function addSand(x, y) {
      let mouseCol = p.floor(x / w);
      let mouseRow = p.floor(y / w);
      let matrix = 5;
      let extent = p.floor(matrix / 2);

      for (let i = -extent; i <= extent; i++) {
        for (let j = -extent; j <= extent; j++) {
          if (p.random(1) < 0.75) {
            let col = mouseCol + i;
            let row = mouseRow + j;
            if (withinCols(col) && withinRows(row)) {
              let hueToUse = window.sandHue ?? hueValue;
              grid[col][row] = hueToUse;
              velocityGrid[col][row] = 1;
            }
          }
        }
      }

      hueValue += 0.5;
      if (hueValue > 360) hueValue = 1;
    }

    p.setup = function () {
      console.log("🚀 setup() çalıştı");
      let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
      canvas.parent('game-container');
      p.colorMode(p.HSB, 360, 255, 255);
      p.background(255, 245, 245);
      p.frameRate(30);

      cols = p.floor(p.width / w);
      rows = p.floor(p.height / w);
      grid = make2DArray(cols, rows);
      velocityGrid = make2DArray(cols, rows);

      // Touch olaylarını engelle
      canvas.elt.addEventListener('touchstart', function(e) {
        e.preventDefault();
      }, { passive: false });
      
      canvas.elt.addEventListener('touchmove', function(e) {
        e.preventDefault();
      }, { passive: false });
      
      canvas.elt.addEventListener('touchend', function(e) {
        e.preventDefault();
      }, { passive: false });
    };

    p.draw = function () {
      if (window.sandGameModalOpen || window.justClosedModal) return;
      p.background(0);

      // Mouse veya touch ile çizim
      if (p.mouseIsPressed || isDrawing) {
        addSand(p.mouseX, p.mouseY);
      }

      // Touch olayları için sürekli çizim (mobil için)
      if (isDrawing && (p.mouseX !== lastMouseX || p.mouseY !== lastMouseY)) {
        addSand(p.mouseX, p.mouseY);
        lastMouseX = p.mouseX;
        lastMouseY = p.mouseY;
      }

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          if (grid[i][j] > 0) {
            p.noStroke();
            p.fill(grid[i][j], 255, 255);
            p.square(i * w, j * w, w);
          }
        }
      }

      const nextGrid = make2DArray(cols, rows);
      const nextVelocityGrid = make2DArray(cols, rows);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let state = grid[i][j];
          let velocity = velocityGrid[i][j];
          let moved = false;

          if (state > 0) {
            let newPos = p.int(j + velocity);
            for (let y = newPos; y > j; y--) {
              let below = grid[i][y];
              let dir = 1;
              if (p.random(1) < 0.5) dir *= -1;

              let belowA = -1, belowB = -1;
              if (withinCols(i + dir)) belowA = grid[i + dir][y];
              if (withinCols(i - dir)) belowB = grid[i - dir][y];

              if (below === 0) {
                nextGrid[i][y] = state;
                nextVelocityGrid[i][y] = velocity + gravity;
                moved = true;
                break;
              } else if (belowA === 0) {
                nextGrid[i + dir][y] = state;
                nextVelocityGrid[i + dir][y] = velocity + gravity;
                moved = true;
                break;
              } else if (belowB === 0) {
                nextGrid[i - dir][y] = state;
                nextVelocityGrid[i - dir][y] = velocity + gravity;
                moved = true;
                break;
              }
            }
          }

          if (state > 0 && !moved) {
            nextGrid[i][j] = grid[i][j];
            nextVelocityGrid[i][j] = velocityGrid[i][j] + gravity;
          }
        }
      }

      grid = nextGrid;
      velocityGrid = nextVelocityGrid;
    };

    // Touch olayları için
    p.touchStarted = function() {
      if (window.sandGameModalOpen || window.justClosedModal) return false;
      isDrawing = true;
      lastMouseX = p.mouseX;
      lastMouseY = p.mouseY;
      return false; // Varsayılan davranışı engelle
    };

    p.touchMoved = function() {
      if (window.sandGameModalOpen || window.justClosedModal) return false;
      isDrawing = true;
      return false; // Varsayılan davranışı engelle
    };

    p.touchEnded = function() {
      if (window.sandGameModalOpen || window.justClosedModal) return false;
      isDrawing = false;
      return false; // Varsayılan davranışı engelle
    };

    p.windowResized = function () {
      p.resizeCanvas(p.windowWidth, p.windowHeight);
      cols = p.floor(p.width / w);
      rows = p.floor(p.height / w);
      grid = make2DArray(cols, rows);
      velocityGrid = make2DArray(cols, rows);
    };
  });
}

// ✅ Angular tarafı bu fonksiyonu kullanır
window.saveCanvas = () => {
  const now = new Date();
  const filename = `kum_sanati_${now.toISOString().slice(0, 19).replace(/[:T]/g, '-')}`;
  if (window.sketch) {
    window.sketch.saveCanvas(filename, 'png');
  }
};
