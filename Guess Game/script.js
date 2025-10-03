let randomNumber, attempts, timer, countdown, maxRange;

function startGame() {
  const level = document.getElementById("level").value;

  if (level === "easy") { 
    maxRange = 10; 
    attempts = 5; 
    timer = 30; 
  } 
  else if (level === "medium") { 
    maxRange = 50; 
    attempts = 7; 
    timer = 50; 
  } 
  else { 
    maxRange = 100; 
    attempts = 10; 
    timer = 60; 
  }

  randomNumber = Math.floor(Math.random() * maxRange) + 1;
  console.log("Secret:", randomNumber); // For testing (remove in final)

  document.getElementById("message").textContent = 
    `Game started! Guess a number between 1 and ${maxRange}`;
  
  updateHearts();

  // Timer start
  clearInterval(countdown);
  document.getElementById("timer").textContent = `⏳ Time: ${timer}s`;
  countdown = setInterval(() => {
    timer--;
    document.getElementById("timer").textContent = `⏳ Time: ${timer}s`;
    if (timer <= 0) {
      clearInterval(countdown);
      endGame(false, "⏰ Time’s up! The number was " + randomNumber);
    }
  }, 1000);
}

function updateHearts() {
  document.getElementById("hearts").textContent = "❤️".repeat(attempts);
}

function checkGuess() {
  const guess = Number(document.getElementById("guess").value);
  const msg = document.getElementById("message");

  if (!guess) {
    msg.textContent = "⚠️ Enter a number!";
    return;
  }

  if (guess === randomNumber) {
    endGame(true, `🎉 Correct! The number was ${randomNumber}`);
    launchConfetti();
  } else {
    attempts--;
    updateHearts();

    if (attempts <= 0) {
      endGame(false, `💔 No attempts left! The number was ${randomNumber}`);
    } else {
      if (guess > randomNumber) {
        document.body.style.background = "#ff4d4d"; // too high
        msg.textContent = `📉 Too high! Hint: ${giveHint()}`;
      } else {
        document.body.style.background = "#4da6ff"; // too low
        msg.textContent = `📈 Too low! Hint: ${giveHint()}`;
      }
    }
  }
}

function giveHint() {
  if (randomNumber % 2 === 0) return "It’s an even number.";
  if (randomNumber % 5 === 0) return "Divisible by 5.";
  return "It’s an odd number.";
}

function endGame(win, text) {
  clearInterval(countdown);
  document.getElementById("message").textContent = text;
  document.getElementById("guess").disabled = true;
  if (win) document.body.style.background = "#4dff88"; // green
}

function restartGame() {
  location.reload();
}

/* 🎉 Confetti Animation */
function launchConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let pieces = [];
  for (let i = 0; i < 100; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 10,
      h: 10,
      color: `hsl(${Math.random() * 360},100%,50%)`,
      speed: Math.random() * 3 + 2
    });
  }

  function update() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p => {
      p.y += p.speed;
      if (p.y > canvas.height) p.y = -10;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.w, p.h);
    });
    requestAnimationFrame(update);
  }
  update();
}
