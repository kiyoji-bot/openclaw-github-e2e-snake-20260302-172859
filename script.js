const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');

const grid = 20;
const tiles = canvas.width / grid;
let snake, food, dir, nextDir, score, best, over, loop;

function reset() {
  snake = [{x: 10, y: 10}];
  dir = {x: 1, y: 0};
  nextDir = {...dir};
  score = 0;
  over = false;
  placeFood();
  scoreEl.textContent = score;
  best = Math.max(best || 0, Number(localStorage.getItem('snake_best') || 0));
  bestEl.textContent = best;
}

function placeFood() {
  do {
    food = { x: Math.floor(Math.random()*tiles), y: Math.floor(Math.random()*tiles) };
  } while (snake?.some(s => s.x === food.x && s.y === food.y));
}

function step() {
  if (over) return draw();
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

  if (head.x < 0 || head.y < 0 || head.x >= tiles || head.y >= tiles || snake.some(s => s.x === head.x && s.y === head.y)) {
    over = true;
    return draw();
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    if (score > best) {
      best = score;
      localStorage.setItem('snake_best', String(best));
      bestEl.textContent = best;
    }
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(food.x*grid, food.y*grid, grid-1, grid-1);

  ctx.fillStyle = '#22c55e';
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? '#4ade80' : '#22c55e';
    ctx.fillRect(s.x*grid, s.y*grid, grid-1, grid-1);
  });

  if (over) {
    ctx.fillStyle = 'rgba(2,6,23,.7)';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Game Over', canvas.width/2, canvas.height/2 - 10);
    ctx.font = '16px sans-serif';
    ctx.fillText('Press Space to restart', canvas.width/2, canvas.height/2 + 22);
  }
}

window.addEventListener('keydown', (e) => {
  const {x,y} = dir;
  if (e.key === 'ArrowUp' && y !== 1) nextDir = {x:0,y:-1};
  if (e.key === 'ArrowDown' && y !== -1) nextDir = {x:0,y:1};
  if (e.key === 'ArrowLeft' && x !== 1) nextDir = {x:-1,y:0};
  if (e.key === 'ArrowRight' && x !== -1) nextDir = {x:1,y:0};
  if (e.code === 'Space' && over) reset();
});

best = 0;
reset();
draw();
const SPEED_MS = 90;
loop = setInterval(step, SPEED_MS);
