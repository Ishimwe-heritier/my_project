// 💾 High Score
let highScore = localStorage.getItem("highScore") || 0;

// 🔊 Sounds
let eatSound = new Audio("eat.mp3");
let gameOverSound = new Audio("gameover.mp3");

// 🎮 Canvas
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;

// 🎯 Game variables
let score = 0;
let level = 1;
let speed = 150;
let direction = "RIGHT";

// 🐍 Snake
let snake = [{ x: 9 * box, y: 10 * box }];

// 🍎 Food
let foodType = "normal";
let food = generateFood();

// 📱 Touch controls
let touchX = 0;
let touchY = 0;

// UI
document.getElementById("highScore").textContent = highScore;

// 🎮 Controls
document.addEventListener("keydown", changeDirection);

document.addEventListener("touchstart", (e) => {
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
});

document.addEventListener("touchend", (e) => {
  let dx = e.changedTouches[0].clientX - touchX;
  let dy = e.changedTouches[0].clientY - touchY;

  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 0 && direction !== "LEFT") direction = "RIGHT";
    else if (dx < 0 && direction !== "RIGHT") direction = "LEFT";
  } else {
    if (dy > 0 && direction !== "UP") direction = "DOWN";
    else if (dy < 0 && direction !== "DOWN") direction = "UP";
  }
});

function changeDirection(event) {
  if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  else if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
}

// 🍎 Food generator
function generateFood() {
  let rand = Math.random();

  if (rand < 0.7) foodType = "normal";
  else if (rand < 0.9) foodType = "bonus";
  else foodType = "slow";

  return {
    x: Math.floor(Math.random() * 19) * box,
    y: Math.floor(Math.random() * 19) * box
  };
}

// 🎮 Game loop
function drawGame() {

  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 400, 400);

  // 🐍 snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // 🍎 food colors
  if (foodType === "bonus") ctx.fillStyle = "gold";
  else if (foodType === "slow") ctx.fillStyle = "blue";
  else ctx.fillStyle = "red";

  ctx.fillRect(food.x, food.y, box, box);

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  // 🍎 eating
  if (snakeX === food.x && snakeY === food.y) {

    eatSound.currentTime = 0;
    eatSound.play();

    if (foodType === "normal") score++;
    if (foodType === "bonus") score += 3;
    if (foodType === "slow") speed += 20;

    document.getElementById("score").textContent = score;

    food = generateFood();

    // ⚡ level system
    if (score % 5 === 0) {
      level++;
      document.getElementById("level").textContent = level;

      clearInterval(game);
      speed -= 10;
      game = setInterval(drawGame, speed);
    }

  } else {
    snake.pop();
  }

  let newHead = { x: snakeX, y: snakeY };

  // 💀 GAME OVER
  if (
    snakeX < 0 || snakeY < 0 ||
    snakeX >= 400 || snakeY >= 400 ||
    collision(newHead, snake)
  ) {

    document.body.style.background = "red";
    setTimeout(() => document.body.style.background = "", 300);

    gameOverSound.currentTime = 0;
    gameOverSound.play();

    // 💾 HIGH SCORE
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
    }

    document.getElementById("finalScore").textContent = score;
    document.getElementById("finalHighScore").textContent = highScore;
    document.getElementById("highScore").textContent = highScore;

    document.getElementById("gameOverScreen").classList.remove("hidden");

    clearInterval(game);
  }

  snake.unshift(newHead);
}

// 💥 collision
function collision(head, array) {
  return array.some(seg => head.x === seg.x && head.y === seg.y);
}

// 🔄 restart
function restartGame() {

  document.getElementById("gameOverScreen").classList.add("hidden");

  clearInterval(game);

  score = 0;
  level = 1;
  speed = 150;
  direction = "RIGHT";

  snake = [{ x: 9 * box, y: 10 * box }];
  food = generateFood();

  document.getElementById("score").textContent = score;
  document.getElementById("level").textContent = level;

  game = setInterval(drawGame, speed);
}

// 🚀 start game
let game = setInterval(drawGame, speed);