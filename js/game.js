/**
 * Mars Runner Game - ADVANCED Edition
 * Features: Double Jump, Ducking, Power-ups, Combos, Particles
 */

(function () {
  "use strict";

  // ============ SOUND EFFECTS ============
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new AudioContext();
    }
  }

  function playSound(type) {
    if (!audioCtx) return;

    switch (type) {
      case "jump": {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(180, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          450,
          audioCtx.currentTime + 0.06,
        );
        osc.frequency.exponentialRampToValueAtTime(
          300,
          audioCtx.currentTime + 0.1,
        );
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.01,
          audioCtx.currentTime + 0.1,
        );
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.1);
        break;
      }

      case "doubleJump": {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          800,
          audioCtx.currentTime + 0.08,
        );
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.01,
          audioCtx.currentTime + 0.08,
        );
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.08);
        break;
      }

      case "duck": {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(100, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.01,
          audioCtx.currentTime + 0.05,
        );
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.05);
        break;
      }

      case "powerup": {
        [523, 659, 784, 1047].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.05);
          gain.gain.setValueAtTime(0.15, audioCtx.currentTime + i * 0.05);
          gain.gain.exponentialRampToValueAtTime(
            0.01,
            audioCtx.currentTime + i * 0.05 + 0.1,
          );
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(audioCtx.currentTime + i * 0.05);
          osc.stop(audioCtx.currentTime + i * 0.05 + 0.1);
        });
        break;
      }

      case "shield": {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.01,
          audioCtx.currentTime + 0.15,
        );
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.15);
        break;
      }

      case "hit": {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(220, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          40,
          audioCtx.currentTime + 0.25,
        );
        gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.01,
          audioCtx.currentTime + 0.25,
        );
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.25);
        break;
      }

      case "milestone": {
        const notes = [262, 330, 392, 523, 659];
        notes.forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.06);
          gain.gain.setValueAtTime(0.12, audioCtx.currentTime + i * 0.06);
          gain.gain.exponentialRampToValueAtTime(
            0.01,
            audioCtx.currentTime + i * 0.06 + 0.08,
          );
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(audioCtx.currentTime + i * 0.06);
          osc.stop(audioCtx.currentTime + i * 0.06 + 0.08);
        });
        break;
      }

      case "combo": {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          900,
          audioCtx.currentTime + 0.05,
        );
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.01,
          audioCtx.currentTime + 0.05,
        );
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.05);
        break;
      }
    }
  }

  // ============ GAME STATE ============
  const game = {
    isRunning: false,
    isStarted: false,
    score: 0,
    highScore: parseInt(localStorage.getItem("marsRunnerHighScore")) || 0,
    speed: 4.5,
    baseSpeed: 4.5,
    maxSpeed: 12,
    gravity: 0.6,
    jumpForce: -10,
    groundY: 28,
    lastObstacleTime: 0,
    lastPowerUpTime: 0,
    minObstacleInterval: 1500,
    frameCount: 0,
    animationId: null,
    combo: 0,
    comboTimer: 0,
    difficulty: 1,
    nightMode: false,
    nightTimer: 0,
  };

  const player = {
    x: 60,
    y: 0,
    width: 40,
    height: 44,
    duckHeight: 28,
    velocityY: 0,
    isJumping: false,
    isDucking: false,
    canDoubleJump: true,
    hasShield: false,
    shieldTimer: 0,
    isSlowMo: false,
    slowMoTimer: 0,
  };

  let obstacles = [];
  let powerUps = [];
  let particles = [];

  // ============ DOM ELEMENTS ============
  const gameContainer = document.getElementById("game");
  const playerEl = document.getElementById("player");
  const playerVisual = playerEl.querySelector(".player-visual"); // New wrapper
  const scoreEl = document.getElementById("score");
  const highScoreEl = document.getElementById("high-score");
  const startScreen = document.getElementById("start-screen");
  const gameOverScreen = document.getElementById("game-over");
  const finalScoreEl = document.getElementById("final-score");
  const restartBtn = document.getElementById("restart-btn");
  const jumpBtn = document.getElementById("jump-btn");
  const ground = document.getElementById("ground");

  // Create combo display
  const comboEl = document.createElement("div");
  comboEl.id = "combo-display";
  comboEl.style.cssText = `
    position: absolute;
    top: 40px;
    right: 16px;
    font-family: 'Press Start 2P', monospace;
    font-size: 10px;
    color: #ff6b6b;
    text-shadow: 2px 2px 0 #000;
    opacity: 0;
    transition: opacity 0.2s;
    z-index: 20;
  `;
  gameContainer.appendChild(comboEl);

  // Create power-up indicator
  const powerUpIndicator = document.createElement("div");
  powerUpIndicator.id = "powerup-indicator";
  powerUpIndicator.style.cssText = `
    position: absolute;
    top: 12px;
    left: 16px;
    font-family: 'Press Start 2P', monospace;
    font-size: 8px;
    color: #6EFFFC;
    z-index: 20;
    display: flex;
    gap: 8px;
  `;
  gameContainer.appendChild(powerUpIndicator);

  // ============ OBSTACLE TEMPLATES ============
  function createAlienSlime() {
    const el = document.createElement("div");
    el.className = "obstacle slime-type";
    el.innerHTML = `<div class="pixel-slime">
      <div class="slime-frame1"></div>
      <div class="slime-frame2"></div>
    </div>`;
    el.style.right = "-50px";
    return {
      el,
      type: "slime",
      width: 32,
      height: 24,
      y: game.groundY,
      canDuck: false,
    };
  }

  function createUFO() {
    const el = document.createElement("div");
    el.className = "obstacle ufo-type";
    el.innerHTML = '<div class="pixel-ufo"></div>';
    el.style.right = "-60px";
    return {
      el,
      type: "ufo",
      width: 40,
      height: 24,
      y: game.groundY + 44,
      canDuck: true,
    };
  }

  function createMeteor() {
    const el = document.createElement("div");
    el.className = "obstacle meteor-type";
    el.style.cssText = `
      position: absolute;
      bottom: ${game.groundY + 60}px;
      width: 20px;
      height: 20px;
      z-index: 5;
    `;
    el.innerHTML = `<div style="
      width: 20px;
      height: 20px;
      position: relative;
    "><div style="
      position: absolute;
      width: 4px;
      height: 4px;
      background: #ff6b6b;
      box-shadow:
        4px 0 0 #ff6b6b, 8px 0 0 #ff6b6b,
        0 4px 0 #ff6b6b, 4px 4px 0 #ff8844, 8px 4px 0 #ff6b6b, 12px 4px 0 #ff6b6b,
        0 8px 0 #ff6b6b, 4px 8px 0 #ff8844, 8px 8px 0 #ff8844, 12px 8px 0 #ff6b6b,
        4px 12px 0 #ff6b6b, 8px 12px 0 #ff6b6b;
      filter: drop-shadow(0 0 6px rgba(255, 107, 107, 0.8));
      animation: meteorSpin 0.3s steps(4) infinite;
    "></div></div>`;
    el.style.right = "-30px";
    return {
      el,
      type: "meteor",
      width: 16,
      height: 16,
      y: game.groundY + 60,
      canDuck: true,
    };
  }

  function createTallAlien() {
    const el = document.createElement("div");
    el.className = "obstacle tall-alien-type";
    el.style.cssText = `
      position: absolute;
      bottom: ${game.groundY}px;
      width: 24px;
      height: 48px;
      z-index: 5;
    `;
    el.innerHTML = `<div style="
      width: 24px;
      height: 48px;
      position: relative;
    "><div style="
      position: absolute;
      width: 4px;
      height: 4px;
      background: #ff00ff;
      box-shadow:
        8px 0 0 #ff00ff,
        4px 4px 0 #ff00ff, 8px 4px 0 #ff00ff, 12px 4px 0 #ff00ff,
        4px 8px 0 #ff00ff, 8px 8px 0 #fff, 12px 8px 0 #ff00ff,
        4px 12px 0 #ff00ff, 8px 12px 0 #ff00ff, 12px 12px 0 #ff00ff,
        4px 16px 0 #ff00ff, 8px 16px 0 #ff00ff, 12px 16px 0 #ff00ff,
        0 20px 0 #ff00ff, 4px 20px 0 #ff00ff, 8px 20px 0 #ff00ff, 12px 20px 0 #ff00ff, 16px 20px 0 #ff00ff,
        4px 24px 0 #ff00ff, 8px 24px 0 #ff00ff, 12px 24px 0 #ff00ff,
        4px 28px 0 #ff00ff, 8px 28px 0 #ff00ff, 12px 28px 0 #ff00ff,
        4px 32px 0 #ff00ff, 12px 32px 0 #ff00ff,
        4px 36px 0 #ff00ff, 12px 36px 0 #ff00ff,
        0 40px 0 #ff00ff, 4px 40px 0 #ff00ff, 12px 40px 0 #ff00ff, 16px 40px 0 #ff00ff;
      filter: drop-shadow(0 0 6px rgba(255, 0, 255, 0.8));
    "></div></div>`;
    el.style.right = "-30px";
    return {
      el,
      type: "tallAlien",
      width: 20,
      height: 44,
      y: game.groundY,
      canDuck: false,
    };
  }

  // ============ POWER-UP TEMPLATES ============
  function createShieldPowerUp() {
    const el = document.createElement("div");
    el.className = "powerup shield-powerup";
    el.style.cssText = `
      position: absolute;
      bottom: ${game.groundY + 50}px;
      width: 24px;
      height: 24px;
      z-index: 6;
      animation: floatPowerUp 0.5s ease-in-out infinite alternate;
    `;
    el.innerHTML = `<div style="
      width: 24px;
      height: 24px;
      position: relative;
    "><div style="
      position: absolute;
      width: 4px;
      height: 4px;
      background: #6EFFFC;
      box-shadow:
        8px 0 0 #6EFFFC,
        4px 4px 0 #6EFFFC, 8px 4px 0 #6EFFFC, 12px 4px 0 #6EFFFC,
        0 8px 0 #6EFFFC, 4px 8px 0 #fff, 8px 8px 0 #6EFFFC, 12px 8px 0 #6EFFFC, 16px 8px 0 #6EFFFC,
        0 12px 0 #6EFFFC, 4px 12px 0 #6EFFFC, 8px 12px 0 #6EFFFC, 12px 12px 0 #6EFFFC, 16px 12px 0 #6EFFFC,
        4px 16px 0 #6EFFFC, 8px 16px 0 #6EFFFC, 12px 16px 0 #6EFFFC,
        8px 20px 0 #6EFFFC;
      filter: drop-shadow(0 0 8px rgba(110, 255, 252, 0.9));
    "></div></div>`;
    el.style.right = "-30px";
    return { el, type: "shield", width: 24, height: 24, y: game.groundY + 50 };
  }

  function createSlowMoPowerUp() {
    const el = document.createElement("div");
    el.className = "powerup slowmo-powerup";
    el.style.cssText = `
      position: absolute;
      bottom: ${game.groundY + 50}px;
      width: 24px;
      height: 24px;
      z-index: 6;
      animation: floatPowerUp 0.5s ease-in-out infinite alternate;
    `;
    el.innerHTML = `<div style="
      width: 24px;
      height: 24px;
      position: relative;
    "><div style="
      position: absolute;
      width: 4px;
      height: 4px;
      background: #ffff00;
      box-shadow:
        4px 0 0 #ffff00, 8px 0 0 #ffff00, 12px 0 0 #ffff00,
        0 4px 0 #ffff00, 16px 4px 0 #ffff00,
        0 8px 0 #ffff00, 8px 8px 0 #fff, 16px 8px 0 #ffff00,
        0 12px 0 #ffff00, 4px 12px 0 #ffff00, 8px 12px 0 #ffff00, 12px 12px 0 #ffff00, 16px 12px 0 #ffff00,
        4px 16px 0 #ffff00, 8px 16px 0 #ffff00, 12px 16px 0 #ffff00;
      filter: drop-shadow(0 0 8px rgba(255, 255, 0, 0.9));
    "></div></div>`;
    el.style.right = "-30px";
    return { el, type: "slowmo", width: 24, height: 24, y: game.groundY + 50 };
  }

  function createDoublePointsPowerUp() {
    const el = document.createElement("div");
    el.className = "powerup points-powerup";
    el.style.cssText = `
      position: absolute;
      bottom: ${game.groundY + 30}px;
      width: 20px;
      height: 20px;
      z-index: 6;
      animation: floatPowerUp 0.5s ease-in-out infinite alternate;
    `;
    el.innerHTML = `<div style="
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ffd700, #ff8c00);
      border: 2px solid #fff;
      box-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Press Start 2P', monospace;
      font-size: 8px;
      color: #000;
    ">2x</div>`;
    el.style.right = "-30px";
    return {
      el,
      type: "doublePoints",
      width: 20,
      height: 20,
      y: game.groundY + 30,
    };
  }

  // ============ PARTICLES ============
  function createDustParticle(x, y) {
    const el = document.createElement("div");
    el.style.cssText = `
      position: absolute;
      left: ${x}px;
      bottom: ${y}px;
      width: 4px;
      height: 4px;
      background: rgba(160, 82, 45, 0.8);
      border-radius: 50%;
      pointer-events: none;
      z-index: 3;
    `;
    gameContainer.appendChild(el);
    return {
      el,
      x,
      y,
      vx: -2 - Math.random() * 2,
      vy: Math.random() * 3,
      life: 20,
    };
  }

  function createJumpParticle(x, y) {
    const el = document.createElement("div");
    el.style.cssText = `
      position: absolute;
      left: ${x}px;
      bottom: ${y}px;
      width: 6px;
      height: 6px;
      background: rgba(110, 255, 252, 0.8);
      border-radius: 50%;
      pointer-events: none;
      z-index: 3;
    `;
    gameContainer.appendChild(el);
    return {
      el,
      x,
      y,
      vx: (Math.random() - 0.5) * 4,
      vy: -Math.random() * 4,
      life: 15,
    };
  }

  function updateParticles() {
    particles = particles.filter((p) => {
      p.life--;
      p.x += p.vx;
      p.y += p.vy;
      p.vy -= 0.2;
      p.el.style.left = `${p.x}px`;
      p.el.style.bottom = `${p.y}px`;
      p.el.style.opacity = p.life / 20;

      if (p.life <= 0) {
        p.el.remove();
        return false;
      }
      return true;
    });
  }

  // ============ HELPER FUNCTIONS ============
  function formatScore(score) {
    return String(score).padStart(5, "0");
  }

  function getActualSpeed() {
    return player.isSlowMo ? game.speed * 0.5 : game.speed;
  }

  // ============ GAME FUNCTIONS ============
  function init() {
    highScoreEl.textContent = `HI ${formatScore(game.highScore)}`;
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }

    // Add CSS for animations
    const style = document.createElement("style");
    style.textContent = `
      @keyframes floatPowerUp {
        from { transform: translateY(0); }
        to { transform: translateY(-8px); }
      }
      @keyframes meteorSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      .shield-active {
        filter: drop-shadow(0 0 15px rgba(110, 255, 252, 0.9)) !important;
      }
      .slowmo-active {
        filter: hue-rotate(60deg) saturate(1.5);
      }
    `;
    document.head.appendChild(style);
  }

  function startGame() {
    initAudio();
    game.isStarted = true;
    game.isRunning = true;
    game.score = 0;
    game.speed = game.baseSpeed;
    game.lastObstacleTime = Date.now();
    game.lastPowerUpTime = Date.now();
    game.frameCount = 0;
    game.combo = 0;
    game.difficulty = 1;
    game.nightMode = false;
    game.nightTimer = 0;

    player.y = 0;
    player.velocityY = 0;
    player.isJumping = false;
    player.isDucking = false;
    player.canDoubleJump = true;
    player.hasShield = false;
    player.shieldTimer = 0;
    player.isSlowMo = false;
    player.slowMoTimer = 0;

    // Clear all
    obstacles.forEach((o) => o.el.remove());
    obstacles = [];
    powerUps.forEach((p) => p.el.remove());
    powerUps = [];
    particles.forEach((p) => p.el.remove());
    particles = [];

    const remainingObstacles = gameContainer.querySelectorAll(
      ".obstacle, .powerup",
    );
    remainingObstacles.forEach((el) => el.remove());

    // Update UI
    startScreen.classList.add("hidden");
    gameOverScreen.classList.remove("active");
    playerEl.classList.add("running");
    playerEl.classList.remove("jumping", "ducking", "shield-active");
    gameContainer.classList.remove("slowmo-active");
    comboEl.style.opacity = "0";
    powerUpIndicator.innerHTML = "";

    updateScore();
    gameLoop();
  }

  function gameOver() {
    game.isRunning = false;
    cancelAnimationFrame(game.animationId);
    playerEl.classList.remove("running", "jumping", "ducking", "shield-active");
    gameContainer.classList.remove("slowmo-active");

    playSound("hit");

    if (game.score > game.highScore) {
      game.highScore = game.score;
      localStorage.setItem("marsRunnerHighScore", game.highScore);
      highScoreEl.textContent = `HI ${formatScore(game.highScore)}`;
    }

    finalScoreEl.textContent = `SCORE: ${formatScore(game.score)}`;
    gameOverScreen.classList.add("active");
    gameContainer.classList.add("shake-effect");
    setTimeout(() => gameContainer.classList.remove("shake-effect"), 400);
  }

  function jump() {
    if (!game.isStarted) {
      startGame();
      return;
    }

    if (!game.isRunning) return;
    if (player.isDucking) return;

    if (!player.isJumping) {
      // First jump
      player.velocityY = game.jumpForce;
      player.isJumping = true;
      player.canDoubleJump = true;
      playerEl.classList.add("jumping");
      playerEl.classList.remove("running", "ducking", "landing");

      createJumpParticle(player.x + 20, game.groundY);
      playSound("jump");
    } else if (player.canDoubleJump) {
      playSound("jump");

      // Create jump particles
      for (let i = 0; i < 5; i++) {
        particles.push(createJumpParticle(player.x + 20, game.groundY));
      }
    } else if (player.canDoubleJump) {
      // Double jump
      player.velocityY = game.jumpForce * 0.85;
      player.canDoubleJump = false;
      playSound("doubleJump");

      // More particles for double jump
      for (let i = 0; i < 8; i++) {
        particles.push(
          createJumpParticle(player.x + 20, game.groundY - player.y + 20),
        );
      }
    }
  }

  function duck(start) {
    if (!game.isRunning || player.isJumping) return;

    if (start && !player.isDucking) {
      player.isDucking = true;
      playerEl.classList.add("ducking");
      playerEl.classList.remove("running");
      playSound("duck");
    } else if (!start && player.isDucking) {
      player.isDucking = false;
      playerEl.classList.remove("ducking");
      playerEl.classList.add("running");
    }
  }

  function updatePlayer() {
    player.velocityY += game.gravity;
    player.y += player.velocityY;

    if (player.y >= 0) {
      player.y = 0;
      player.velocityY = 0;

      if (player.isJumping) {
        player.isJumping = false;
        player.canDoubleJump = true;
        playerEl.classList.remove("jumping");

        // Squash effect
        playerEl.classList.add("landing");
        setTimeout(() => playerEl.classList.remove("landing"), 150);

        if (!player.isDucking) {
          playerEl.classList.add("running");
        }

        // Landing dust & sound
        createJumpParticle(player.x + 20, game.groundY);
        playSound("hit");
      }
    }

    playerEl.style.bottom = `${game.groundY - player.y}px`;

    // Update power-up timers
    if (player.hasShield) {
      player.shieldTimer--;
      if (player.shieldTimer <= 0) {
        player.hasShield = false;
        playerEl.classList.remove("shield-active");
      }
    }

    if (player.isSlowMo) {
      player.slowMoTimer--;
      if (player.slowMoTimer <= 0) {
        player.isSlowMo = false;
        gameContainer.classList.remove("slowmo-active");
      }
    }

    // Update power-up indicator
    let indicators = [];
    if (player.hasShield)
      indicators.push(`🛡️${Math.ceil(player.shieldTimer / 60)}s`);
    if (player.isSlowMo)
      indicators.push(`⏱️${Math.ceil(player.slowMoTimer / 60)}s`);
    powerUpIndicator.textContent = indicators.join(" ");
  }

  function spawnObstacle() {
    const now = Date.now();
    const interval = Math.max(700, game.minObstacleInterval - game.score * 2);

    if (now - game.lastObstacleTime > interval) {
      let obstacle;
      const rand = Math.random();

      // More variety at higher difficulty
      if (game.difficulty >= 3 && rand < 0.15) {
        obstacle = createTallAlien();
      } else if (game.difficulty >= 2 && rand < 0.25) {
        obstacle = createMeteor();
      } else if (rand < 0.35) {
        obstacle = createUFO();
      } else {
        obstacle = createAlienSlime();
      }

      gameContainer.appendChild(obstacle.el);
      obstacle.x = gameContainer.offsetWidth;
      obstacles.push(obstacle);

      game.lastObstacleTime = now;
    }
  }

  function spawnPowerUp() {
    const now = Date.now();
    if (now - game.lastPowerUpTime > 8000 + Math.random() * 7000) {
      let powerUp;
      const rand = Math.random();

      if (rand < 0.4) {
        powerUp = createShieldPowerUp();
      } else if (rand < 0.7) {
        powerUp = createSlowMoPowerUp();
      } else {
        powerUp = createDoublePointsPowerUp();
      }

      gameContainer.appendChild(powerUp.el);
      powerUp.x = gameContainer.offsetWidth;
      powerUps.push(powerUp);

      game.lastPowerUpTime = now;
    }
  }

  function updateObstacles() {
    const playerBottom = game.groundY - player.y;
    const currentHeight = player.isDucking ? player.duckHeight : player.height;
    const playerTop = playerBottom + currentHeight;
    const playerLeft = player.x;
    const playerRight = player.x + player.width;
    const speed = getActualSpeed();

    obstacles = obstacles.filter((obstacle) => {
      obstacle.x -= speed;
      obstacle.el.style.right = `${gameContainer.offsetWidth - obstacle.x - obstacle.width}px`;

      if (obstacle.x < -70) {
        obstacle.el.remove();
        // Increase combo for passing obstacles
        game.combo++;
        game.comboTimer = 60;
        if (game.combo >= 5) {
          comboEl.textContent = `COMBO x${game.combo}`;
          comboEl.style.opacity = "1";
          if (game.combo % 5 === 0) playSound("combo");
        }
        return false;
      }

      // Collision detection
      const padding = 8;
      const obsBottom = obstacle.y;
      const obsTop = obstacle.y + obstacle.height;
      const obsLeft = obstacle.x + padding;
      const obsRight = obstacle.x + obstacle.width - padding;

      const horizontalCollision =
        playerRight > obsLeft && playerLeft < obsRight;

      // Check if ducking can avoid UFOs/meteors
      let verticalCollision;
      if (player.isDucking && obstacle.canDuck) {
        verticalCollision = false; // Ducking avoids high obstacles
      } else {
        verticalCollision =
          playerTop > obsBottom + padding && playerBottom < obsTop - padding;
      }

      if (horizontalCollision && verticalCollision) {
        if (player.hasShield) {
          player.hasShield = false;
          playerEl.classList.remove("shield-active");
          obstacle.el.remove();
          playSound("shield");
          return false;
        }
        obstacle.el.remove();
        gameOver();
        return false;
      }

      return true;
    });
  }

  function updatePowerUps() {
    const playerBottom = game.groundY - player.y;
    const playerTop = playerBottom + player.height;
    const playerLeft = player.x;
    const playerRight = player.x + player.width;
    const speed = getActualSpeed();

    powerUps = powerUps.filter((powerUp) => {
      powerUp.x -= speed;
      powerUp.el.style.right = `${gameContainer.offsetWidth - powerUp.x - powerUp.width}px`;

      if (powerUp.x < -30) {
        powerUp.el.remove();
        return false;
      }

      // Collection detection
      const puBottom = powerUp.y;
      const puTop = powerUp.y + powerUp.height;
      const puLeft = powerUp.x;
      const puRight = powerUp.x + powerUp.width;

      if (
        playerRight > puLeft &&
        playerLeft < puRight &&
        playerTop > puBottom &&
        playerBottom < puTop
      ) {
        // Collected!
        powerUp.el.remove();
        playSound("powerup");

        switch (powerUp.type) {
          case "shield":
            player.hasShield = true;
            player.shieldTimer = 300; // 5 seconds
            playerEl.classList.add("shield-active");
            break;
          case "slowmo":
            player.isSlowMo = true;
            player.slowMoTimer = 180; // 3 seconds
            gameContainer.classList.add("slowmo-active");
            break;
          case "doublePoints":
            game.score += 50;
            break;
        }
        return false;
      }

      return true;
    });
  }

  function updateScore() {
    scoreEl.textContent = formatScore(game.score);

    if (game.score > 0 && game.score % 100 === 0) {
      playSound("milestone");
      game.difficulty = Math.min(5, Math.floor(game.score / 100) + 1);
    }

    // Combo timer
    if (game.comboTimer > 0) {
      game.comboTimer--;
      if (game.comboTimer <= 0) {
        game.combo = 0;
        comboEl.style.opacity = "0";
      }
    }
  }

  function updateGround() {
    const speed = getActualSpeed();
    const currentPos = parseFloat(ground.style.left) || 0;
    ground.style.left = `${(currentPos - speed) % gameContainer.offsetWidth}px`;
  }

  function gameLoop() {
    if (!game.isRunning) return;

    game.frameCount++;

    // Running dust particles
    if (!player.isJumping && game.frameCount % 8 === 0) {
      particles.push(createDustParticle(player.x + 10, game.groundY + 4));
    }

    updatePlayer();
    updateParticles();
    spawnObstacle();
    spawnPowerUp();
    updateObstacles();
    updatePowerUps();
    updateGround();

    // Update score
    if (game.frameCount % 5 === 0) {
      const bonus = game.combo >= 5 ? Math.floor(game.combo / 5) : 0;
      game.score += 1 + bonus;
      updateScore();

      if (game.score % 100 === 0) {
        game.speed = Math.min(game.maxSpeed, game.speed + 0.3);
      }
    }

    game.animationId = requestAnimationFrame(gameLoop);
  }

  // ============ EVENT LISTENERS ============
  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "ArrowUp") {
      e.preventDefault();
      jump();
    }
    if (e.code === "ArrowDown") {
      e.preventDefault();
      duck(true);
    }
  });

  document.addEventListener("keyup", (e) => {
    if (e.code === "ArrowDown") {
      duck(false);
    }
  });

  gameContainer.addEventListener("click", jump);

  if (jumpBtn) {
    jumpBtn.addEventListener("touchstart", (e) => {
      e.preventDefault();
      jump();
    });
    jumpBtn.addEventListener("click", jump);
  }

  restartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    startGame();
  });

  // ============ INIT ============
  init();
})();
