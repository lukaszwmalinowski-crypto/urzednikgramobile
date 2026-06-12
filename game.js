const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const scoreEl = document.querySelector("#score");
const livesEl = document.querySelector("#lives");
const timeEl = document.querySelector("#time");
const stageEl = document.querySelector("#stage");
const overlay = document.querySelector("#overlay");
const startButton = document.querySelector("#startButton");

const W = canvas.width;
const H = canvas.height;
const keys = new Set();
const touchInput = {
  left: false,
  right: false,
  jump: false,
};
const projectiles = [];
const projectileTypes = ["document", "stapler", "briefcase"];

const levels = [
  {
    name: "Parter",
    theme: "city",
    length: 3300,
    timeLimit: 90,
    gravity: 0.72,
    platforms: [
      { x: 0, y: 500, w: 3300, h: 48 },
      { x: 430, y: 405, w: 210, h: 22 },
      { x: 810, y: 350, w: 190, h: 22 },
      { x: 1210, y: 390, w: 250, h: 22 },
      { x: 1670, y: 326, w: 200, h: 22 },
      { x: 2070, y: 386, w: 250, h: 22 },
      { x: 2395, y: 424, w: 160, h: 22 },
      { x: 2540, y: 344, w: 250, h: 22 },
    ],
    stamps: [
      { x: 500, y: 360 },
      { x: 875, y: 304 },
      { x: 1305, y: 344 },
      { x: 1760, y: 278 },
      { x: 2150, y: 340 },
      { x: 2655, y: 298 },
      { x: 3095, y: 428 },
    ],
    hazards: [
      { x: 680, y: 452, w: 54, h: 48, type: "forms" },
      { x: 1090, y: 452, w: 64, h: 48, type: "queue" },
      { x: 1510, y: 452, w: 54, h: 48, type: "forms" },
      { x: 1945, y: 452, w: 64, h: 48, type: "queue" },
      { x: 2385, y: 452, w: 54, h: 48, type: "forms" },
      { x: 2860, y: 452, w: 64, h: 48, type: "queue" },
    ],
    enemies: [
      { x: 585, y: 458, w: 34, h: 42, min: 500, max: 760, vx: 1.15, type: "auditor" },
      { x: 1335, y: 348, w: 34, h: 42, min: 1225, max: 1420, vx: -0.9, type: "clerk" },
      { x: 2195, y: 344, w: 34, h: 42, min: 2090, max: 2290, vx: 1, type: "guard" },
      { x: 2665, y: 302, w: 34, h: 42, min: 2560, max: 2760, vx: -0.95, type: "petitioner" },
      { x: 3020, y: 458, w: 34, h: 42, min: 2920, max: 3130, vx: 1.1, type: "manager" },
    ],
    finish: { x: 3185, y: 370, w: 70, h: 130 },
  },
  {
    name: "Archiwum",
    theme: "archive",
    length: 3500,
    timeLimit: 100,
    gravity: 0.72,
    platforms: [
      { x: 0, y: 500, w: 3500, h: 48 },
      { x: 360, y: 420, w: 180, h: 22 },
      { x: 710, y: 368, w: 210, h: 22 },
      { x: 1080, y: 305, w: 170, h: 22 },
      { x: 1450, y: 390, w: 250, h: 22 },
      { x: 1880, y: 340, w: 210, h: 22 },
      { x: 2300, y: 410, w: 190, h: 22 },
      { x: 2665, y: 355, w: 210, h: 22 },
      { x: 3010, y: 395, w: 190, h: 22 },
    ],
    stamps: [
      { x: 445, y: 374 },
      { x: 810, y: 322 },
      { x: 1160, y: 258 },
      { x: 1565, y: 344 },
      { x: 1975, y: 294 },
      { x: 2395, y: 364 },
      { x: 2765, y: 310 },
      { x: 3290, y: 428 },
    ],
    hazards: [
      { x: 610, y: 452, w: 54, h: 48, type: "forms" },
      { x: 980, y: 452, w: 64, h: 48, type: "queue" },
      { x: 1325, y: 452, w: 54, h: 48, type: "forms" },
      { x: 1780, y: 452, w: 64, h: 48, type: "queue" },
      { x: 2190, y: 452, w: 54, h: 48, type: "forms" },
      { x: 2925, y: 452, w: 54, h: 48, type: "forms" },
    ],
    enemies: [
      { x: 760, y: 326, w: 34, h: 42, min: 730, max: 900, vx: 1.15, type: "clerk" },
      { x: 1510, y: 348, w: 34, h: 42, min: 1460, max: 1660, vx: -1.1, type: "guard" },
      { x: 1930, y: 298, w: 34, h: 42, min: 1890, max: 2060, vx: 0.95, type: "auditor" },
      { x: 2705, y: 313, w: 34, h: 42, min: 2680, max: 2850, vx: -1.2, type: "manager" },
      { x: 3140, y: 458, w: 34, h: 42, min: 3020, max: 3350, vx: 1.25, type: "petitioner" },
    ],
    finish: { x: 3375, y: 370, w: 70, h: 130 },
  },
  {
    name: "Okienko główne",
    theme: "hall",
    length: 3700,
    timeLimit: 110,
    gravity: 0.72,
    platforms: [
      { x: 0, y: 500, w: 3700, h: 48 },
      { x: 390, y: 392, w: 190, h: 22 },
      { x: 725, y: 326, w: 190, h: 22 },
      { x: 1040, y: 420, w: 180, h: 22 },
      { x: 1340, y: 352, w: 200, h: 22 },
      { x: 1710, y: 300, w: 190, h: 22 },
      { x: 2090, y: 385, w: 230, h: 22 },
      { x: 2505, y: 330, w: 210, h: 22 },
      { x: 2910, y: 405, w: 190, h: 22 },
      { x: 3230, y: 346, w: 230, h: 22 },
    ],
    stamps: [
      { x: 480, y: 346 },
      { x: 815, y: 280 },
      { x: 1130, y: 374 },
      { x: 1435, y: 306 },
      { x: 1800, y: 254 },
      { x: 2195, y: 338 },
      { x: 2615, y: 284 },
      { x: 3010, y: 360 },
      { x: 3370, y: 300 },
    ],
    hazards: [
      { x: 635, y: 452, w: 64, h: 48, type: "queue" },
      { x: 960, y: 452, w: 54, h: 48, type: "forms" },
      { x: 1260, y: 452, w: 64, h: 48, type: "queue" },
      { x: 1600, y: 452, w: 54, h: 48, type: "forms" },
      { x: 1990, y: 452, w: 64, h: 48, type: "queue" },
      { x: 2390, y: 452, w: 54, h: 48, type: "forms" },
      { x: 2805, y: 452, w: 64, h: 48, type: "queue" },
      { x: 3490, y: 452, w: 54, h: 48, type: "forms" },
    ],
    enemies: [
      { x: 420, y: 350, w: 34, h: 42, min: 400, max: 550, vx: 1.1, type: "guard" },
      { x: 765, y: 284, w: 34, h: 42, min: 740, max: 890, vx: -1.15, type: "manager" },
      { x: 1385, y: 310, w: 34, h: 42, min: 1360, max: 1510, vx: 1.1, type: "clerk" },
      { x: 2150, y: 343, w: 34, h: 42, min: 2110, max: 2290, vx: -1.25, type: "auditor" },
      { x: 2565, y: 288, w: 34, h: 42, min: 2520, max: 2690, vx: 1.2, type: "guard" },
      { x: 3260, y: 304, w: 34, h: 42, min: 3240, max: 3430, vx: -1.15, type: "petitioner" },
    ],
    finish: { x: 3585, y: 370, w: 70, h: 130 },
  },
];

let level = levels[0];

const state = {
  mode: "intro",
  score: 0,
  lives: 3,
  levelIndex: 0,
  time: 90,
  camera: 0,
  lastTick: 0,
  invincible: 0,
  shotCooldown: 0,
  message: "",
  messageTimer: 0,
};

const player = {
  x: 80,
  y: 420,
  w: 42,
  h: 62,
  vx: 0,
  vy: 0,
  onGround: false,
  facing: 1,
};

function resetGame() {
  state.mode = "playing";
  state.lives = 3;
  state.levelIndex = 0;
  state.lastTick = performance.now();
  state.invincible = 0;
  state.shotCooldown = 0;
  loadLevel(0, "Dzień dobry, proszę zebrać pieczątki do wniosku!");
  overlay.classList.add("hidden");
  updateHud();
}

function loadLevel(index, message) {
  state.levelIndex = index;
  level = levels[index];
  state.score = 0;
  state.time = level.timeLimit;
  state.camera = 0;
  state.invincible = 0;
  state.shotCooldown = 0;
  state.message = message || `${level.name}: kompletujemy wniosek.`;
  state.messageTimer = 2.2;
  player.x = 80;
  player.y = 420;
  player.vx = 0;
  player.vy = 0;
  level.stamps.forEach((stamp) => (stamp.collected = false));
  level.enemies.forEach((enemy) => {
    enemy.active = true;
    enemy.x = enemy.startX ?? enemy.x;
    enemy.vx = enemy.startVx ?? enemy.vx;
    enemy.startX = enemy.x;
    enemy.startVx = enemy.vx;
  });
  projectiles.length = 0;
}

function updateHud() {
  scoreEl.textContent = `${state.score}/${level.stamps.length}`;
  livesEl.textContent = state.lives;
  timeEl.textContent = Math.max(0, Math.ceil(state.time));
  stageEl.textContent = `${state.levelIndex + 1}/${levels.length}`;
}

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function update(dt) {
  if (state.mode !== "playing") return;

  const left = keys.has("ArrowLeft") || keys.has("a") || touchInput.left;
  const right = keys.has("ArrowRight") || keys.has("d") || touchInput.right;
  const jump = keys.has(" ") || keys.has("w") || keys.has("ArrowUp") || touchInput.jump;

  const target = right ? 5.2 : left ? -5.2 : 0;
  player.vx += (target - player.vx) * 0.22;
  if (Math.abs(player.vx) < 0.05) player.vx = 0;
  if (right) player.facing = 1;
  if (left) player.facing = -1;

  if (jump && player.onGround) {
    player.vy = -14.5;
    player.onGround = false;
  }

  player.vy += level.gravity;
  player.vy = Math.min(player.vy, 16);

  moveAndCollide(player.vx, 0);
  moveAndCollide(0, player.vy);

  player.x = Math.max(20, Math.min(level.length - player.w - 20, player.x));
  state.camera = Math.max(0, Math.min(level.length - W, player.x - W * 0.42));

  collectStamps();
  updateEnemies();
  updateProjectiles(dt);
  checkHazards();
  checkEnemies();
  checkFinish();

  state.time -= dt;
  state.invincible = Math.max(0, state.invincible - dt);
  state.shotCooldown = Math.max(0, state.shotCooldown - dt);
  state.messageTimer = Math.max(0, state.messageTimer - dt);

  if (state.time <= 0) loseLife("Koniec godzin pracy!");
  updateHud();
}

function shoot() {
  if (state.mode !== "playing" || state.shotCooldown > 0) return;
  state.shotCooldown = 0.28;
  projectiles.push({
    x: player.x + player.w / 2 + player.facing * 18,
    y: player.y + 35,
    w: 24,
    h: 14,
    vx: player.facing * 9,
    ttl: 1.2,
    type: projectileTypes[Math.floor(Math.random() * projectileTypes.length)],
  });
}

function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const shot = projectiles[i];
    shot.x += shot.vx;
    shot.ttl -= dt;

    let hit = false;
    for (const enemy of level.enemies) {
      if (!enemy.active || !rectsOverlap(shot, enemy)) continue;
      const acceptedNames = {
        document: "dokument",
        stapler: "zszywacz",
        briefcase: "teczkę",
      };
      const hitNames = {
        document: "dokumentem",
        stapler: "zszywaczem",
        briefcase: "teczką",
      };
      defeatEnemy(
        enemy,
        getEnemyHitMessage(enemy, acceptedNames[shot.type], hitNames[shot.type]),
      );
      hit = true;
      break;
    }

    if (hit || shot.ttl <= 0 || shot.x < state.camera - 80 || shot.x > state.camera + W + 80) {
      projectiles.splice(i, 1);
    }
  }
}

function updateEnemies() {
  for (const enemy of level.enemies) {
    if (!enemy.active) continue;
    enemy.x += enemy.vx;
    if (enemy.x < enemy.min || enemy.x + enemy.w > enemy.max) {
      enemy.vx *= -1;
      enemy.x = Math.max(enemy.min, Math.min(enemy.max - enemy.w, enemy.x));
    }
  }
}

function moveAndCollide(dx, dy) {
  player.x += dx;
  player.y += dy;
  if (dy !== 0) player.onGround = false;

  for (const platform of level.platforms) {
    if (!rectsOverlap(player, platform)) continue;

    if (dy > 0) {
      player.y = platform.y - player.h;
      player.vy = 0;
      player.onGround = true;
    } else if (dy < 0) {
      player.y = platform.y + platform.h;
      player.vy = 0;
    } else if (dx > 0) {
      player.x = platform.x - player.w;
      player.vx = 0;
    } else if (dx < 0) {
      player.x = platform.x + platform.w;
      player.vx = 0;
    }
  }
}

function collectStamps() {
  for (const stamp of level.stamps) {
    if (stamp.collected) continue;
    const hitbox = { x: stamp.x - 18, y: stamp.y - 18, w: 36, h: 36 };
    if (rectsOverlap(player, hitbox)) {
      stamp.collected = true;
      state.score += 1;
      state.message = state.score % 2 ? "Przybito!" : "Jeszcze tylko trzy podpisy.";
      state.messageTimer = 1.4;
    }
  }
}

function checkHazards() {
  if (state.invincible > 0) return;
  for (const hazard of level.hazards) {
    if (rectsOverlap(player, hazard)) {
      loseLife(hazard.type === "queue" ? "Kolejka bez numerka!" : "Lawina formularzy!");
      return;
    }
  }
}

function checkEnemies() {
  if (state.invincible > 0) return;
  for (const enemy of level.enemies) {
    if (!enemy.active || !rectsOverlap(player, enemy)) continue;

    const playerWasAbove = player.y + player.h - player.vy <= enemy.y + 10;
    if (player.vy > 0 && playerWasAbove) {
      defeatEnemy(enemy, "Przeszkadzacz wbity w segregator!");
      player.y = enemy.y - player.h;
      player.vy = -10.5;
      player.onGround = false;
      return;
    }

    loseLife(getEnemyBumpMessage(enemy));
    return;
  }
}

function defeatEnemy(enemy, message) {
  enemy.active = false;
  state.message = message;
  state.messageTimer = 1.2;
}

function getEnemyHitMessage(enemy, acceptedName, hitName) {
  const messages = {
    guard: `Ochrona przyjęła ${acceptedName}!`,
    auditor: `Kontrola oberwała ${hitName}!`,
    clerk: `Urzędnik z pokoju obok dostał ${hitName}!`,
    petitioner: `Petent zgubił numerek po trafieniu ${hitName}!`,
    manager: `Kierownik przerwał naradę po trafieniu ${hitName}!`,
  };
  return messages[enemy.type] || `Przeszkadzacz oberwał ${hitName}!`;
}

function getEnemyBumpMessage(enemy) {
  const messages = {
    guard: "Ochrona sprawdza przepustkę!",
    auditor: "Kontrola wewnętrzna!",
    clerk: "Urzędnik odsyła do innego okienka!",
    petitioner: "Petent blokuje przejście!",
    manager: "Kierownik wzywa na rozmowę!",
  };
  return messages[enemy.type] || "Przeszkadzacz blokuje przejście!";
}

function checkFinish() {
  if (!rectsOverlap(player, level.finish)) return;
  if (state.score >= level.stamps.length) {
    if (state.levelIndex >= levels.length - 1) {
      endGame(
        "Wygrana! Wniosek złożony.",
        "Złóż kolejny wniosek",
        "Komplet pieczątek trafił do wniosku. Sprawa przyjęta do rozpatrzenia.",
      );
      return;
    }

    const nextIndex = state.levelIndex + 1;
    loadLevel(nextIndex, `Plansza ${nextIndex + 1}: wniosek idzie dalej.`);
  } else {
    state.message = "Brakuje pieczątek do złożenia wniosku.";
    state.messageTimer = 1.4;
  }
}

function loseLife(message) {
  state.lives -= 1;
  state.message = message;
  state.messageTimer = 1.7;
  if (state.lives <= 0) {
    endGame("Przegrałeś. Sprawa wraca do uzupełnienia.", "Spróbuj ponownie", "Wniosek wraca do poprawy w pokoju numer 404.");
    return;
  }

  state.invincible = 1.4;
  player.x = Math.max(70, player.x - 150);
  player.y = 390;
  player.vx = -2;
  player.vy = -8;
}

function endGame(title, button, description) {
  state.mode = "ended";
  overlay.querySelector("h1").textContent = title;
  overlay.querySelector("p").textContent = description || `Dotarłeś do planszy ${state.levelIndex + 1}/${levels.length}.`;
  startButton.textContent = button;
  overlay.classList.remove("hidden");
}

function draw() {
  drawBackground();
  ctx.save();
  ctx.translate(-state.camera, 0);
  drawLevel();
  drawStamps();
  drawHazards();
  drawEnemies();
  drawProjectiles();
  drawFinish();
  drawPlayer();
  ctx.restore();
  drawMessage();
}

function drawProjectiles() {
  for (const shot of projectiles) {
    ctx.save();
    ctx.translate(shot.x, shot.y);
    if (shot.type === "stapler") drawStaplerShot(shot);
    else if (shot.type === "briefcase") drawBriefcaseShot(shot);
    else drawDocumentShot(shot);
    ctx.restore();
  }
}

function drawDocumentShot(shot) {
  ctx.fillStyle = "#fffef5";
  ctx.fillRect(0, 0, shot.w, shot.h);
  ctx.fillStyle = "#d83f31";
  ctx.fillRect(shot.w - 7, 3, 5, 8);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, shot.w, shot.h);
  ctx.fillStyle = "#6b8e45";
  ctx.fillRect(4, 4, 9, 2);
  ctx.fillRect(4, 8, 12, 2);
}

function drawStaplerShot(shot) {
  ctx.fillStyle = "#6f7f87";
  ctx.fillRect(1, 2, shot.w - 2, 8);
  ctx.fillStyle = "#a8bcc4";
  ctx.fillRect(4, 8, shot.w - 7, 5);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 2, shot.w - 2, 11);
  ctx.fillStyle = "#f2c84b";
  ctx.fillRect(shot.w - 6, 4, 3, 3);
}

function drawBriefcaseShot(shot) {
  ctx.fillStyle = "#7f5b35";
  ctx.fillRect(1, 2, shot.w - 2, shot.h - 1);
  ctx.fillStyle = "#b7864e";
  ctx.fillRect(8, 0, 8, 4);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 2, shot.w - 2, shot.h - 1);
  ctx.strokeRect(8, 0, 8, 4);
}

function drawBackground() {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  if (level.theme === "archive") {
    grad.addColorStop(0, "#d7c7a8");
    grad.addColorStop(0.56, "#efe5cb");
    grad.addColorStop(1, "#d6c3a0");
  } else if (level.theme === "hall") {
    grad.addColorStop(0, "#c8e9ec");
    grad.addColorStop(0.55, "#f1f4ec");
    grad.addColorStop(1, "#ccd8dc");
  } else {
    grad.addColorStop(0, "#bde8f5");
    grad.addColorStop(0.56, "#eef9fb");
    grad.addColorStop(1, "#d8e2d3");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  if (level.theme === "archive") drawArchiveBackground();
  else if (level.theme === "hall") drawHallBackground();
  else drawCityBackground();
}

function drawCloud(x, y) {
  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.arc(x + 24, y - 11, 28, 0, Math.PI * 2);
  ctx.arc(x + 54, y, 23, 0, Math.PI * 2);
  ctx.rect(x - 4, y, 66, 19);
  ctx.fill();
}

function drawCityBackground() {
  ctx.fillStyle = "rgba(255,255,255,0.86)";
  for (let i = 0; i < 7; i++) {
    const x = (i * 210 - (state.camera * 0.25) % 210) - 40;
    drawCloud(x, 78 + (i % 3) * 34);
  }

  ctx.fillStyle = "#d0e6ec";
  for (let x = -120; x < W + 120; x += 170) {
    const sx = x - (state.camera * 0.5) % 170;
    ctx.fillRect(sx, 220, 80, 250);
    ctx.fillStyle = "#f9fbce";
    for (let y = 238; y < 390; y += 38) ctx.fillRect(sx + 14, y, 16, 16);
    ctx.fillStyle = "#d0e6ec";
  }

  drawWallSign("PARTER", 700, 176, "#fffef5", "#4e6f34");
}

function drawArchiveBackground() {
  ctx.fillStyle = "rgba(102, 74, 46, 0.2)";
  for (let x = -80; x < W + 120; x += 150) {
    const sx = x - (state.camera * 0.28) % 150;
    ctx.fillRect(sx, 170, 112, 300);
    ctx.fillStyle = "#7b5837";
    ctx.fillRect(sx + 8, 178, 96, 12);
    ctx.fillRect(sx + 8, 260, 96, 12);
    ctx.fillRect(sx + 8, 342, 96, 12);
    ctx.fillStyle = "#d9b36f";
    for (let row = 0; row < 3; row++) {
      for (let box = 0; box < 3; box++) {
        ctx.fillRect(sx + 14 + box * 30, 194 + row * 82, 22, 38);
      }
    }
    ctx.fillStyle = "rgba(102, 74, 46, 0.2)";
  }

  drawWallSign("ARCHIWUM", 610, 118, "#fff4ce", "#7b5837");
  drawHangingLamp(250, 116);
  drawHangingLamp(520, 96);
}

function drawHallBackground() {
  ctx.fillStyle = "rgba(255, 254, 245, 0.72)";
  for (let x = -140; x < W + 160; x += 240) {
    const sx = x - (state.camera * 0.18) % 240;
    ctx.fillRect(sx, 168, 166, 228);
    ctx.strokeStyle = "rgba(34, 51, 58, 0.35)";
    ctx.lineWidth = 3;
    ctx.strokeRect(sx, 168, 166, 228);
    ctx.fillStyle = "#8bc1ca";
    ctx.fillRect(sx + 18, 194, 130, 46);
    ctx.fillStyle = "#22333a";
    ctx.font = "800 15px sans-serif";
    ctx.fillText(`OKNO ${((Math.floor((sx + state.camera) / 240) % 5) + 5) % 5 + 1}`, sx + 48, 224);
    ctx.fillStyle = "rgba(255, 254, 245, 0.72)";
  }

  ctx.fillStyle = "#22333a";
  ctx.fillRect(360, 80, 240, 58);
  ctx.fillStyle = "#f2c84b";
  ctx.font = "800 18px ui-monospace, monospace";
  ctx.fillText("A-137  B-022", 388, 115);
  ctx.strokeStyle = "#8bc1ca";
  ctx.lineWidth = 4;
  ctx.strokeRect(360, 80, 240, 58);
  drawWallSign("SALA OBSLUGI", 640, 154, "#eaf7fb", "#5d6f78");
}

function drawWallSign(text, x, y, fill, stripe) {
  const sx = x - (state.camera * 0.12) % W;
  ctx.fillStyle = fill;
  ctx.fillRect(sx, y, 190, 44);
  ctx.fillStyle = stripe;
  ctx.fillRect(sx, y, 8, 44);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(sx, y, 190, 44);
  ctx.fillStyle = "#22333a";
  ctx.font = "800 18px sans-serif";
  ctx.fillText(text, sx + 20, y + 28);
}

function drawHangingLamp(x, y) {
  ctx.strokeStyle = "#6e5133";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 0);
  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.fillStyle = "#f2c84b";
  ctx.beginPath();
  ctx.arc(x, y + 18, 24, 0, Math.PI, false);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 238, 158, 0.28)";
  ctx.beginPath();
  ctx.moveTo(x - 32, y + 20);
  ctx.lineTo(x + 32, y + 20);
  ctx.lineTo(x + 78, 500);
  ctx.lineTo(x - 78, 500);
  ctx.closePath();
  ctx.fill();
}

function drawLevel() {
  for (const p of level.platforms) {
    ctx.fillStyle = p.y > 480 ? "#6b8e45" : "#b58e5f";
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = p.y > 480 ? "#8fbd5a" : "#d7b982";
    ctx.fillRect(p.x, p.y, p.w, 10);
    ctx.strokeStyle = "#22333a";
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y, p.w, p.h);
  }

  ctx.fillStyle = "#4e6f34";
  for (let x = 30; x < level.length; x += 120) {
    ctx.fillRect(x, 486, 34, 10);
  }
}

function drawStamps() {
  for (const stamp of level.stamps) {
    if (stamp.collected) continue;
    ctx.save();
    ctx.translate(stamp.x, stamp.y + Math.sin(performance.now() / 220 + stamp.x) * 4);
    ctx.fillStyle = "#d83f31";
    ctx.fillRect(-15, -8, 30, 16);
    ctx.fillStyle = "#783023";
    ctx.fillRect(-9, -21, 18, 14);
    ctx.fillStyle = "#f7e3d2";
    ctx.fillRect(-12, 8, 24, 8);
    ctx.strokeStyle = "#22333a";
    ctx.lineWidth = 2;
    ctx.strokeRect(-15, -21, 30, 37);
    ctx.restore();
  }
}

function drawHazards() {
  for (const hazard of level.hazards) {
    if (hazard.type === "forms") drawForms(hazard);
    else drawQueue(hazard);
  }
}

function drawEnemies() {
  for (const enemy of level.enemies) {
    if (!enemy.active) continue;
    ctx.save();
    ctx.translate(enemy.x + enemy.w / 2, enemy.y);
    const facing = enemy.vx >= 0 ? 1 : -1;
    ctx.scale(facing, 1);

    if (enemy.type === "guard") drawGuardEnemy();
    else if (enemy.type === "clerk") drawClerkEnemy();
    else if (enemy.type === "petitioner") drawPetitionerEnemy();
    else if (enemy.type === "manager") drawManagerEnemy();
    else drawAuditorEnemy();

    ctx.restore();
  }
}

function drawEnemyBody(color, headColor = "#f1c8a6") {
  ctx.fillStyle = color;
  ctx.fillRect(-14, 18, 28, 24);
  ctx.fillStyle = headColor;
  ctx.beginPath();
  ctx.arc(0, 10, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#22333a";
  ctx.fillRect(-9, 8, 6, 3);
  ctx.fillRect(4, 8, 6, 3);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(-14, 18, 28, 24);
}

function drawAuditorEnemy() {
  drawEnemyBody("#7c4e8f");
  ctx.fillStyle = "#22333a";
  ctx.fillRect(-12, 0, 24, 5);
  ctx.fillStyle = "#f2c84b";
  ctx.fillRect(-18, 24, 10, 14);
  ctx.fillStyle = "#fffef5";
  ctx.fillRect(-17, 26, 8, 10);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(-18, 24, 10, 14);
}

function drawGuardEnemy() {
  drawEnemyBody("#5d6f78");
  ctx.fillStyle = "#273b42";
  ctx.fillRect(-14, 1, 28, 7);
  ctx.fillRect(-8, -4, 16, 7);
  ctx.fillStyle = "#f2c84b";
  ctx.fillRect(-3, 21, 6, 7);
  ctx.fillStyle = "#22333a";
  ctx.fillRect(14, 27, 11, 4);
  ctx.fillRect(22, 25, 4, 8);
}

function drawClerkEnemy() {
  drawEnemyBody("#2f7f7b");
  ctx.fillStyle = "#fffef5";
  ctx.fillRect(-9, 20, 18, 18);
  ctx.fillStyle = "#d83f31";
  ctx.fillRect(-2, 21, 4, 17);
  ctx.fillStyle = "#6e5133";
  ctx.fillRect(-11, 0, 22, 6);
  ctx.fillStyle = "#fffef5";
  ctx.fillRect(12, 24, 12, 16);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 24, 12, 16);
  ctx.fillStyle = "#22333a";
  ctx.fillRect(15, 29, 6, 2);
}

function drawPetitionerEnemy() {
  drawEnemyBody("#c8a653");
  ctx.fillStyle = "#8b5d3d";
  ctx.fillRect(-13, 1, 26, 5);
  ctx.fillStyle = "#fffef5";
  ctx.fillRect(-22, 20, 14, 18);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(-22, 20, 14, 18);
  ctx.fillStyle = "#d83f31";
  ctx.font = "800 9px sans-serif";
  ctx.fillText("42", -20, 33);
}

function drawManagerEnemy() {
  drawEnemyBody("#9a4f3f");
  ctx.fillStyle = "#e7d7bd";
  ctx.fillRect(-15, 18, 30, 8);
  ctx.fillStyle = "#22333a";
  ctx.fillRect(-12, -1, 24, 6);
  ctx.fillRect(-6, -7, 12, 7);
  ctx.fillStyle = "#fffef5";
  ctx.fillRect(12, 25, 11, 10);
  ctx.fillStyle = "#8bc1ca";
  ctx.fillRect(20, 27, 4, 5);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 25, 11, 10);
}

function drawForms(h) {
  ctx.fillStyle = "#fffef5";
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(h.x + i * 9, h.y - i * 8, h.w - 12, h.h);
    ctx.strokeRect(h.x + i * 9, h.y - i * 8, h.w - 12, h.h);
    ctx.fillStyle = "#b8d7df";
    ctx.fillRect(h.x + 9 + i * 9, h.y + 10 - i * 8, 24, 5);
    ctx.fillRect(h.x + 9 + i * 9, h.y + 24 - i * 8, 32, 5);
    ctx.fillStyle = "#fffef5";
  }
}

function drawQueue(h) {
  for (let i = 0; i < 3; i++) {
    const x = h.x + i * 20;
    ctx.fillStyle = ["#cd7c64", "#6ea0a8", "#c8a653"][i];
    ctx.fillRect(x + 3, h.y + 17, 16, 30);
    ctx.fillStyle = "#f1c8a6";
    ctx.beginPath();
    ctx.arc(x + 11, h.y + 10, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#22333a";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 3, h.y + 17, 16, 30);
  }
}

function drawFinish() {
  const f = level.finish;
  ctx.fillStyle = "#8bc1ca";
  ctx.fillRect(f.x, f.y, f.w, f.h);
  ctx.fillStyle = "#fffef5";
  ctx.fillRect(f.x + 12, f.y + 16, 46, 44);
  ctx.fillStyle = "#22333a";
  ctx.font = "700 13px sans-serif";
  ctx.fillText("ZLOZ", f.x + 14, f.y + 82);
  ctx.fillText("WNIO", f.x + 15, f.y + 101);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 3;
  ctx.strokeRect(f.x, f.y, f.w, f.h);
}

function drawPlayer() {
  const blink = state.invincible > 0 && Math.floor(performance.now() / 90) % 2 === 0;
  if (blink) return;

  ctx.save();
  ctx.translate(player.x + player.w / 2, player.y);
  ctx.scale(player.facing, 1);

  ctx.fillStyle = "#344f59";
  ctx.fillRect(-15, 26, 30, 34);
  ctx.fillStyle = "#eff3f4";
  ctx.fillRect(-10, 29, 20, 22);
  ctx.fillStyle = "#d03b2f";
  ctx.fillRect(-3, 31, 6, 22);
  ctx.fillStyle = "#f1c8a6";
  ctx.beginPath();
  ctx.arc(0, 15, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#22333a";
  ctx.fillRect(-17, 4, 34, 7);
  ctx.fillRect(-10, -3, 20, 8);
  ctx.fillRect(4, 12, 4, 4);
  ctx.fillRect(-12, 12, 4, 4);

  ctx.fillStyle = "#7f5b35";
  ctx.fillRect(15, 36, 24, 17);
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  ctx.strokeRect(15, 36, 24, 17);
  ctx.strokeRect(-15, 26, 30, 34);

  ctx.fillStyle = "#22333a";
  ctx.fillRect(-13, 60, 10, 8);
  ctx.fillRect(4, 60, 10, 8);
  ctx.restore();
}

function drawMessage() {
  if (state.messageTimer <= 0 || state.mode !== "playing") return;
  ctx.save();
  ctx.fillStyle = "rgba(255, 254, 245, 0.93)";
  ctx.strokeStyle = "#22333a";
  ctx.lineWidth = 2;
  const text = state.message;
  ctx.font = "800 18px sans-serif";
  const width = Math.min(620, ctx.measureText(text).width + 34);
  ctx.fillRect(W / 2 - width / 2, 86, width, 38);
  ctx.strokeRect(W / 2 - width / 2, 86, width, 38);
  ctx.fillStyle = "#22333a";
  ctx.textAlign = "center";
  ctx.fillText(text, W / 2, 111);
  ctx.restore();
}

function loop(now) {
  const dt = Math.min(0.033, (now - state.lastTick) / 1000 || 0);
  state.lastTick = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

startButton.addEventListener("click", resetGame);

addEventListener("keydown", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", " ", "a", "d", "w", "m"].includes(key)) {
    event.preventDefault();
  }
  if (key === "r") resetGame();
  if (key === "m" && !event.repeat) shoot();
  keys.add(key);
});

addEventListener("keyup", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  keys.delete(key);
});

document.querySelectorAll("[data-touch]").forEach((button) => {
  const action = button.dataset.touch;

  const press = (event) => {
    event.preventDefault();
    if (action === "shoot") {
      shoot();
      return;
    }
    touchInput[action] = true;
  };

  const release = (event) => {
    event.preventDefault();
    if (action !== "shoot") touchInput[action] = false;
  };

  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);
  button.addEventListener("contextmenu", (event) => event.preventDefault());
});

updateHud();
requestAnimationFrame(loop);
