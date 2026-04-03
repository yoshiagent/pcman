'use strict';

const TILE = 20;
const COLS = 28;
const ROWS = 31;

// 0=empty, 1=wall, 2=dot, 3=power pellet, 4=ghost house door, 5=ghost house floor
const BASE_MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,3,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,5,5,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,5,5,5,5,5,5,1,0,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,0,2,0,0,0,1,5,5,5,5,5,5,1,0,0,0,2,0,0,0,0,0,0],
  [1,1,1,1,1,1,2,1,1,0,1,5,5,5,5,5,5,1,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,2,2,1,1,2,2,2,2,2,2,2,0,0,2,2,2,2,2,2,2,1,1,2,2,3,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

// Ghost house door row/col reference
const GHOST_HOUSE = { row: 12, col: 13, exitRow: 11, exitCol: 13 };
const PACMAN_START = { col: 13, row: 23 };
const GHOST_STARTS = [
  { col: 13, row: 14, color: '#FF0000', name: 'Blinky' },
  { col: 13, row: 15, color: '#FFB8FF', name: 'Pinky' },
  { col: 11, row: 15, color: '#00FFFF', name: 'Inky' },
  { col: 15, row: 15, color: '#FFB852', name: 'Clyde' },
];

const DIR = { UP: 0, DOWN: 1, LEFT: 2, RIGHT: 3 };
const DX = [0, 0, -1, 1];
const DY = [-1, 1, 0, 0];

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = COLS * TILE;
canvas.height = ROWS * TILE;

const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('high-score');
const livesEl = document.getElementById('lives');
const overlay = document.getElementById('overlay');
const overlayContent = document.getElementById('overlay-content');
const startBtn = document.getElementById('start-btn');

let map, pacman, ghosts, score, highScore, lives, gameRunning, animFrame;
let frightenedTimer = 0;
let FRIGHTENED_DURATION = 300; // frames
let eatGhostScore = 200;
let mouthAngle = 0.25;
let mouthDir = 1;

highScore = parseInt(localStorage.getItem('pacman_hi') || '0');
highScoreEl.textContent = highScore;

function cloneMap() {
  return BASE_MAP.map(r => [...r]);
}

function countDots(m) {
  let c = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c2 = 0; c2 < COLS; c2++)
      if (m[r][c2] === 2 || m[r][c2] === 3) c++;
  return c;
}

function initGame() {
  map = cloneMap();
  score = 0;
  lives = 3;
  frightenedTimer = 0;
  eatGhostScore = 200;
  updateHUD();

  pacman = {
    col: PACMAN_START.col,
    row: PACMAN_START.row,
    x: PACMAN_START.col * TILE + TILE / 2,
    y: PACMAN_START.row * TILE + TILE / 2,
    dir: DIR.LEFT,
    nextDir: DIR.LEFT,
    speed: 2,
    moving: false,
    dead: false,
  };

  ghosts = GHOST_STARTS.map((gs, i) => ({
    col: gs.col,
    row: gs.row,
    x: gs.col * TILE + TILE / 2,
    y: gs.row * TILE + TILE / 2,
    color: gs.color,
    name: gs.name,
    dir: DIR.UP,
    speed: 1.8,
    frightened: false,
    eaten: false,
    inHouse: true,
    releaseTimer: i * 120,
  }));
}

function updateHUD() {
  scoreEl.textContent = score;
  highScoreEl.textContent = highScore;
  livesEl.textContent = '❤'.repeat(lives);
}

function tileAt(col, row) {
  if (row < 0 || row >= ROWS) return 0;
  let c = ((col % COLS) + COLS) % COLS; // wrap horizontally
  return map[row][c];
}

function isWall(col, row) {
  let t = tileAt(col, row);
  return t === 1;
}

function canMove(col, row, dir) {
  let nc = col + DX[dir];
  let nr = row + DY[dir];
  nc = ((nc % COLS) + COLS) % COLS;
  return !isWall(nc, nr);
}

function canGhostMove(col, row, dir, inHouse) {
  let nc = col + DX[dir];
  let nr = row + DY[dir];
  nc = ((nc % COLS) + COLS) % COLS;
  let t = tileAt(nc, nr);
  if (t === 1) return false;
  if (!inHouse && t === 5) return false; // can't re-enter house
  return true;
}

// Pac-Man pixel movement
function movePacman() {
  const cx = pacman.col * TILE + TILE / 2;
  const cy = pacman.row * TILE + TILE / 2;
  const atCenter = Math.abs(pacman.x - cx) < pacman.speed + 0.5 && Math.abs(pacman.y - cy) < pacman.speed + 0.5;

  if (atCenter) {
    pacman.x = cx;
    pacman.y = cy;
    // Try next direction first
    if (canMove(pacman.col, pacman.row, pacman.nextDir)) {
      pacman.dir = pacman.nextDir;
    }
    if (!canMove(pacman.col, pacman.row, pacman.dir)) {
      pacman.moving = false;
      return;
    }
    pacman.col = ((pacman.col + DX[pacman.dir]) % COLS + COLS) % COLS;
    pacman.row = pacman.row + DY[pacman.dir];
  }

  const tx = pacman.col * TILE + TILE / 2;
  const ty = pacman.row * TILE + TILE / 2;
  const dx = tx - pacman.x;
  const dy = ty - pacman.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist <= pacman.speed) {
    pacman.x = tx; pacman.y = ty;
  } else {
    pacman.x += (dx / dist) * pacman.speed;
    pacman.y += (dy / dist) * pacman.speed;
  }
  pacman.moving = true;

  // Eat dot/pellet at current tile
  const t = tileAt(pacman.col, pacman.row);
  if (t === 2) {
    map[pacman.row][pacman.col] = 0;
    score += 10;
  } else if (t === 3) {
    map[pacman.row][pacman.col] = 0;
    score += 50;
    frightenedTimer = FRIGHTENED_DURATION;
    eatGhostScore = 200;
    ghosts.forEach(g => { if (!g.eaten) g.frightened = true; });
  }
  if (score > highScore) { highScore = score; localStorage.setItem('pacman_hi', highScore); }
  updateHUD();
}

function chooseGhostDir(g) {
  // Don't reverse (unless frightened)
  const opposite = [DIR.DOWN, DIR.UP, DIR.RIGHT, DIR.LEFT];
  let options = [DIR.UP, DIR.DOWN, DIR.LEFT, DIR.RIGHT].filter(d => {
    if (d === opposite[g.dir]) return false;
    return canGhostMove(g.col, g.row, d, g.inHouse);
  });
  if (options.length === 0) options = [opposite[g.dir]].filter(d => canGhostMove(g.col, g.row, d, g.inHouse));
  if (options.length === 0) return g.dir;

  if (g.frightened) {
    return options[Math.floor(Math.random() * options.length)];
  }

  // Chase: pick direction that minimizes distance to target
  let target = { col: pacman.col, row: pacman.row };
  let best = options[0];
  let bestDist = Infinity;
  options.forEach(d => {
    let nc = ((g.col + DX[d]) % COLS + COLS) % COLS;
    let nr = g.row + DY[d];
    let dist = (nc - target.col) ** 2 + (nr - target.row) ** 2;
    if (dist < bestDist) { bestDist = dist; best = d; }
  });
  return best;
}

function moveGhost(g) {
  if (g.eaten) {
    // Return to house
    const cx = g.col * TILE + TILE / 2;
    const cy = g.row * TILE + TILE / 2;
    const atCenter = Math.abs(g.x - cx) < g.speed + 0.5 && Math.abs(g.y - cy) < g.speed + 0.5;
    if (atCenter) {
      g.x = cx; g.y = cy;
      if (g.col === GHOST_STARTS[0].col && g.row === GHOST_STARTS[0].row) {
        g.eaten = false; g.frightened = false; g.inHouse = true; g.releaseTimer = 80;
        return;
      }
      // Navigate back to house
      let options = [DIR.UP, DIR.DOWN, DIR.LEFT, DIR.RIGHT].filter(d => {
        let nc = ((g.col + DX[d]) % COLS + COLS) % COLS;
        let nr = g.row + DY[d];
        return map[nr] && map[nr][nc] !== 1;
      });
      let target = { col: GHOST_STARTS[0].col, row: GHOST_STARTS[0].row };
      let best = options[0];
      let bestDist = Infinity;
      options.forEach(d => {
        let nc = ((g.col + DX[d]) % COLS + COLS) % COLS;
        let nr = g.row + DY[d];
        let dist = (nc - target.col) ** 2 + (nr - target.row) ** 2;
        if (dist < bestDist) { bestDist = dist; best = d; }
      });
      g.dir = best;
      g.col = ((g.col + DX[g.dir]) % COLS + COLS) % COLS;
      g.row += DY[g.dir];
    }
    const tx = g.col * TILE + TILE / 2;
    const ty = g.row * TILE + TILE / 2;
    const dx = tx - g.x, dy = ty - g.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist <= g.speed * 2) { g.x = tx; g.y = ty; }
    else { g.x += (dx / dist) * g.speed * 2; g.y += (dy / dist) * g.speed * 2; }
    return;
  }

  if (g.inHouse) {
    g.releaseTimer--;
    if (g.releaseTimer <= 0) {
      g.inHouse = false;
      g.col = GHOST_HOUSE.exitCol;
      g.row = GHOST_HOUSE.exitRow;
      g.x = g.col * TILE + TILE / 2;
      g.y = g.row * TILE + TILE / 2;
      g.dir = DIR.LEFT;
    }
    return;
  }

  const cx = g.col * TILE + TILE / 2;
  const cy = g.row * TILE + TILE / 2;
  const atCenter = Math.abs(g.x - cx) < g.speed + 0.5 && Math.abs(g.y - cy) < g.speed + 0.5;

  if (atCenter) {
    g.x = cx; g.y = cy;
    g.dir = chooseGhostDir(g);
    g.col = ((g.col + DX[g.dir]) % COLS + COLS) % COLS;
    g.row += DY[g.dir];
  }

  const tx = g.col * TILE + TILE / 2;
  const ty = g.row * TILE + TILE / 2;
  const dx = tx - g.x, dy = ty - g.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const spd = g.frightened ? g.speed * 0.6 : g.speed;
  if (dist <= spd) { g.x = tx; g.y = ty; }
  else { g.x += (dx / dist) * spd; g.y += (dy / dist) * spd; }
}

function checkCollisions() {
  ghosts.forEach(g => {
    if (g.inHouse || g.eaten) return;
    const dx = g.x - pacman.x, dy = g.y - pacman.y;
    if (Math.sqrt(dx * dx + dy * dy) < TILE * 0.75) {
      if (g.frightened) {
        g.eaten = true;
        g.frightened = false;
        score += eatGhostScore;
        eatGhostScore = Math.min(eatGhostScore * 2, 1600);
        updateHUD();
      } else {
        pacmanDie();
      }
    }
  });
}

function pacmanDie() {
  lives--;
  updateHUD();
  if (lives <= 0) {
    endGame(false);
  } else {
    resetPositions();
  }
}

function resetPositions() {
  pacman.col = PACMAN_START.col;
  pacman.row = PACMAN_START.row;
  pacman.x = pacman.col * TILE + TILE / 2;
  pacman.y = pacman.row * TILE + TILE / 2;
  pacman.dir = DIR.LEFT;
  pacman.nextDir = DIR.LEFT;
  frightenedTimer = 0;
  ghosts.forEach((g, i) => {
    g.col = GHOST_STARTS[i].col;
    g.row = GHOST_STARTS[i].row;
    g.x = g.col * TILE + TILE / 2;
    g.y = g.row * TILE + TILE / 2;
    g.dir = DIR.UP;
    g.frightened = false;
    g.eaten = false;
    g.inHouse = true;
    g.releaseTimer = i * 120;
  });
}

// Drawing
function drawMaze() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const t = map[r][c];
      const x = c * TILE, y = r * TILE;
      if (t === 1) {
        ctx.fillStyle = '#1a1aff';
        ctx.fillRect(x, y, TILE, TILE);
        // Inner wall highlight
        ctx.strokeStyle = '#4444ff';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 1, y + 1, TILE - 2, TILE - 2);
      } else if (t === 2) {
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(x + TILE / 2, y + TILE / 2, 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (t === 3) {
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(x + TILE / 2, y + TILE / 2, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (t === 5) {
        ctx.fillStyle = '#111';
        ctx.fillRect(x, y, TILE, TILE);
      }
    }
  }
}

function drawPacman() {
  const r = TILE / 2 - 1;
  const open = mouthAngle * Math.PI;
  let angle = 0;
  if (pacman.dir === DIR.RIGHT) angle = 0;
  else if (pacman.dir === DIR.LEFT) angle = Math.PI;
  else if (pacman.dir === DIR.UP) angle = -Math.PI / 2;
  else if (pacman.dir === DIR.DOWN) angle = Math.PI / 2;

  ctx.fillStyle = '#FFD700';
  ctx.beginPath();
  ctx.moveTo(pacman.x, pacman.y);
  ctx.arc(pacman.x, pacman.y, r, angle + open, angle + Math.PI * 2 - open);
  ctx.closePath();
  ctx.fill();
}

function drawGhost(g) {
  const x = g.x, y = g.y;
  const r = TILE / 2 - 1;

  let color = g.color;
  if (g.eaten) color = 'transparent';
  else if (g.frightened) {
    color = frightenedTimer < 80 && Math.floor(frightenedTimer / 10) % 2 === 0 ? '#fff' : '#0000FF';
  }

  if (!g.eaten) {
    // Body
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y - 2, r, Math.PI, 0);
    ctx.lineTo(x + r, y + r);
    // Wavy bottom
    const waves = 3;
    const ww = (r * 2) / waves;
    for (let i = waves - 1; i >= 0; i--) {
      ctx.arc(x - r + ww * i + ww / 2, y + r, ww / 2, 0, Math.PI, true);
    }
    ctx.lineTo(x - r, y - 2);
    ctx.closePath();
    ctx.fill();
  }

  if (!g.frightened && !g.eaten) {
    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(x - 4, y - 3, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 4, y - 3, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00f';
    ctx.beginPath(); ctx.arc(x - 3, y - 3, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y - 3, 1.5, 0, Math.PI * 2); ctx.fill();
  } else if (g.frightened && !g.eaten) {
    // Scared face
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 5, y + 1); ctx.lineTo(x - 3, y - 1);
    ctx.lineTo(x - 1, y + 1); ctx.lineTo(x + 1, y - 1);
    ctx.lineTo(x + 3, y + 1); ctx.lineTo(x + 5, y - 1);
    ctx.stroke();
  } else {
    // Eaten: just eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(x - 4, y - 3, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 4, y - 3, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00f';
    ctx.beginPath(); ctx.arc(x - 3, y - 3, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, y - 3, 1.5, 0, Math.PI * 2); ctx.fill();
  }
}

function endGame(won) {
  gameRunning = false;
  cancelAnimationFrame(animFrame);
  overlayContent.innerHTML = `
    <div class="result" style="color:${won ? '#0f0' : '#f00'}">${won ? '你贏了！' : '遊戲結束'}</div>
    <p>分數: ${score}</p>
    <button id="start-btn">再玩一次</button>
  `;
  overlay.classList.add('visible');
  document.getElementById('start-btn').addEventListener('click', startGame);
}

function gameLoop() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawMaze();

  // Mouth animation
  if (pacman.moving) {
    mouthAngle += 0.05 * mouthDir;
    if (mouthAngle >= 0.25) mouthDir = -1;
    if (mouthAngle <= 0) mouthDir = 1;
  }

  movePacman();
  if (frightenedTimer > 0) {
    frightenedTimer--;
    if (frightenedTimer === 0) {
      ghosts.forEach(g => { g.frightened = false; });
    }
  }
  ghosts.forEach(moveGhost);
  checkCollisions();

  drawPacman();
  ghosts.forEach(drawGhost);

  if (countDots(map) === 0) { endGame(true); return; }
  if (gameRunning) animFrame = requestAnimationFrame(gameLoop);
}

function startGame() {
  overlay.classList.remove('visible');
  initGame();
  gameRunning = true;
  animFrame = requestAnimationFrame(gameLoop);
}

// Input
const keys = {};
document.addEventListener('keydown', e => {
  keys[e.key] = true;
  const map2 = {
    'ArrowUp': DIR.UP, 'w': DIR.UP, 'W': DIR.UP,
    'ArrowDown': DIR.DOWN, 's': DIR.DOWN, 'S': DIR.DOWN,
    'ArrowLeft': DIR.LEFT, 'a': DIR.LEFT, 'A': DIR.LEFT,
    'ArrowRight': DIR.RIGHT, 'd': DIR.RIGHT, 'D': DIR.RIGHT,
  };
  if (map2[e.key] !== undefined) {
    pacman.nextDir = map2[e.key];
    e.preventDefault();
  }
});

startBtn.addEventListener('click', startGame);
