// PARANORMAL RESPONSE TEAM
// Haunted House Investigation
// Two-level p.5.js. game

let player;
let ghosts = [];
let evidence = [];
let orbs = [];
let walls = [];
let score = 0;
let lives = 3;
let level = 1;
let gameState = "playing";
let collectedEvidence = 0;
let invincibleTimer = 0;
let playerSpeed = 3;
let playerSize = 24;
let exitX = 400;
let exitY = 32;
let exitW = 90;
let exitH = 38;
function setup() {
  createCanvas(800, 600);
  startLevel(1);
}
function draw() {
  background(18, 18, 28);
  if (gameState === "playing") {
    drawHouse();
    drawExit();
    drawEvidence();
    drawOrbs();
    drawGhosts();
    drawHUD();
    drawPlayer();
    movePlayer();
    moveGhosts();
    checkEvidence();
    checkOrbs();
    checkGhostCollision();
    checkExit();
    if (invincibleTimer > 0) {
      invincibleTimer--;
    }
  } else if (gameState === "levelComplete") {
     drawLevelComplete();
  } else if (gameState === "gameOver") {
    drawGameOver();
  } else if (gameState === "won") {
    drawVictory();
 }
}
// ----------------------------
// START LEVEL
// ----------------------------
function startLevel(whichLevel)
{
  level = whichLevel;
  gameState = "playing";
  collectedEvidence = 0;
  invincibleTimer = 0;
  player = {
    x: 400,
    y: 300,
    direction: "up"
  };
  walls = [];
  // Outside walls with an opening at the top exit
  walls.push({ x: 0, y: 0, w: 350, h: 20 });
  walls.push({ x: 450, y: 0, w: 350, h: 20});
  walls.push({ x: 0, y: 0, w: 20, h: 600 });
  walls.push({ x: 780, y: 0, w: 20, h: 600 });
  // Bottom wall with entrance opening
  walls.push({ x: 0, y: 580, w: 350, h: 20});
  walls.push({ x: 450, y: 580, w: 350, h: 20});
  if (level === 1) {
    createLevelOne();
  } else {
    createLevelTwo();
  }
}
// ----------------------------
// LEVEL ONE
// ----------------------------
function createLevelOne() {

  // Interior Walls
  walls.push({ x: 100, y: 100, w: 250, h: 18 });
  walls.push({ x: 450, y: 100, w: 250, h: 18 });
  walls.push({ x: 100, y: 200, w: 18, h: 150 });
  walls.push({ x: 250, y: 200, w: 18, h: 180 });
  walls.push({ x: 530, y: 180, w: 18, h: 180 });
  walls.push({ x: 350, y: 230, w: 100, h: 18 });
  walls.push({ x: 100, y: 430, w:220, h: 18  });
  walls.push({ x: 480, y: 430, w: 220, h: 18 });
  walls.push({ x: 650, y: 200, w: 18, h: 120 });
// Eight evidence items
  evidence = [
    { x: 80, y: 65, found: false},
    { x: 400, y: 85, found: false},
    { x: 720, y: 70, found: false},
    { x: 180, y: 160, found: false},
    { x: 620, y: 160, found: false},
    { x: 400, y: 330, found: false},
    { x: 160, y: 500, found: false},
    { x: 650, y: 510, found: false},
    ];
  // Six spirit orbs
  orbs = [
    { x: 300, y: 160, found: false},
    { x: 500, y: 250, found: false},
    { x: 100, y: 380, found: false},
    { x: 700, y: 380, found: false},
    { x: 350, y: 490, found: false},
    { x: 550, y: 520, found: false},
    ];
  ghosts = [
    createGhost(180, 300, 1.15),
    createGhost(600, 300, 1.2),
    createGhost(400, 180, 1.1)
    ];
}
// ----------------------------
// LEVEL TWO
function createLevelTwo() {
  // More complicated basement walls
  walls.push({ x: 80, y: 90, w: 260, h: 18 });
  walls.push({ x: 460, y: 90, w: 260, h: 18});
  walls.push({ x: 100, y: 140, w: 18, h: 180});
  walls.push({ x: 220, y: 180, w: 18, h: 200});
  walls.push({ x: 340, y: 130, w: 18, h: 180});
  walls.push({ x: 460, y: 130, w:18, h: 180});
  walls.push({ x: 580, y: 180, w:18, h: 200});
  walls.push({ x: 700, y: 140, w: 18, h: 180});
  walls.push({ x: 100, y: 350, w: 18, h: 18});
  walls.push({ x: 330, y: 350, w: 140, h: 18 });
  walls.push({ x: 540, y: 350, w: 140, h:18 });
  walls.push({ x: 100, y: 450, w: 250, h: 18});
  walls.push({ x: 450, y: 390, w: 250, h: 18}); 
  walls.push({ x: 390, y: 480, w: 18, h: 70});
// Ten evidence items
  evidence = [
    { x: 65, y: 65, found: false },
    { x: 400, y: 65, found: false},
    { x: 735, y: 65, found: false},
    { x: 160, y: 130, found: false},
    { x: 640, y: 130, found: false},
    { x: 280, y: 270, found: false},
    { x: 520, y: 270, found: false},
    { x: 160, y: 410, found: false},
    { x: 400, y: 410, found: false},
    { x: 640, y: 520, found: false},
    ];
  // Eight spirit orb
  orbs = [
    { x: 280, y: 130, found: false},
    { x: 520, y: 130, found: false},
    { x: 160, y:280, found: false},
    { x: 400, y: 300, found: false},
    { x: 640, y: 280, found: false},
    { x: 300, y: 400, found: false},
    { x: 500, y: 400, found: false},
    { x: 400, y: 530, found: false},
    ];
  // Five faster ghosts
  ghosts = [
    createGhost(150, 250, 1.45),
    createGhost( 650, 250, 1.5),
    createGhost( 400, 180, 1.4),
    createGhost(250, 500, 1.5),
    createGhost(550, 500, 1.45),
    ];
}
function createGhost(x, y, speed) {
  return {
    x: x,
    y: y,
    speed: speed,
    direction: random(TWO_PI)
  };
}
// ----------------------------
// HOUSE
// ----------------------------
  function drawHouse(){
    background(30, 28, 38);
    // Floor
    noStroke();
    fill(55, 48, 45);
    rect(20, 20, 760, 560);
    // Floorboard lines
    stroke(75, 64, 58);
    strokeWeight(2);
    for (let y = 40; y < 580; y += 40) {
      line(20, y, 780, y);
    }
    for (let x = 60; x < 780; x += 80) {
      line(x, 20, x, 580);
    }
// Walls
    noStroke();
    fill(90, 85, 100);
    for (let wall of walls) {
      rect(wall.x, wall.y,wall.w, wall.h);
      }
    // Furniture and decorations
    fill(38, 34, 43);
    rect(35, 240, 55, 75);
    rect(710, 390, 45, 75);
    fill(110, 95, 80);
    rect(360, 390, 80, 25);
    fill(180, 170, 150);
    textSize(14);
    textAlign(CENTER);
    text("HAUNTED HOUSE", 400, 30 );
    // Basement lighting
    if (level === 2){
      fill(15, 10, 25, 80);
      rect(20, 20, 760, 560);
    }
  }
// ----------------------------
// EXIT
// ----------------------------
function drawExit() {
  noStroke();
  if (collectedEvidence >= evidence.length) {
    fill(40, 200, 100);
  } else {
    fill(90, 35, 35);
  }
  rect(exitX - exitW / 2, exitY, exitW, exitH, 8);
  fill(255);
  textAlign(CENTER);
  textSize(13);
  if (collectedEvidence >= evidence.length) {
    text("EXIT OPEN", exitX, exitY + 24);
  } else {
    text("LOCKED", exitX, exitY + 24);
  }
}
// ----------------------------
// EVIDENCE
// ----------------------------
function drawEvidence() {
  for(let item of evidence) {
if (!item.found) {
  fill(255, 220, 80);
  noStroke();
  ellipse(item.x, item.y, 18, 18);
  fill(255, 255, 180);
  ellipse(item.x, item.y, 7, 7);
   }
  }
}
    function checkEvidence() {
      for (let item of evidence) {
        if (!item.found && dist(player.x, player.y, item.x, item.y) < 22) {
          item.found = true;
          collectedEvidence++;
          score += 100;
        }
      }
    }
// ----------------------------
// SPIRIT ORBS
// ----------------------------
function drawOrbs(){
  for (let orb of orbs) {
    if (!orb.found) {
      noStroke();
      fill(100, 180, 255, 100);
      ellipse(orb.x, orb.y, 32, 32);
      fill(150, 220, 255);
      ellipse(orb.x, orb.y, 14, 14);
    }
  }
}
function checkOrbs() {
  for (let orb of orbs) {
    if (!orb.found && dist(player.x, player.y, orb.x, orb.y) < 22) {
      orb.found = true;
      score += 50;
      }
  }
}
// ----------------------------
// PLAYER
// ----------------------------
function drawPlayer() {
  // Flashlight beam
  push();
  translate(player.x,player.y);
  noStroke();
  fill(255, 245, 160, 35);
  if (player.direction === "up") {
    triangle(-12, -10, 12, -10, 0, -115);
  } else if (player.direction === "down") {
    triangle(-12, 10, 12, 10, 0, 115);
  } else if (player.direction === "left") {
    triangle(-10, -12, -10, 12, -115, 0);
  } else if (player.direction === "right") {
    triangle(10, -12, 10, 12, 115, 0);
  }
  pop();
  // Investigator
  if (invincibleTimer > 0 && frameCount % 10 < 5) {
    return;
  }
  fill(40, 160, 220);
  stroke(220);
  strokeWeight(2);
  ellipse(player.x, player.y, playerSize, playerSize);
  noStroke();
  fill(255);
  ellipse(player.x, player.y - 3, 7, 7);
}
function movePlayer() {
  let nextX = player.x;
  let nextY = player.y;
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
    nextX -= playerSpeed;
    player.direction = "left";
  }
  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
    nextX += playerSpeed;
    player.direction = "right";
  }
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
    nextY -=  playerSpeed;
    player.direction = "up";
  }
  if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
    nextY += playerSpeed;
    player.direction = "down";
  }
  if (!touchingWall(nextX,player.y)) {
    player.x = nextX;
  }
  if (!touchingWall(player.x,nextY)) {
    player.y = nextY;
  }
}
// ----------------------------
// WALL COLLISION
// ----------------------------
function touchingWall(x, y) {
  for (let wall of walls) {
    if (circleRectCollision(x, y, playerSize / 2, wall)) {
      return true;
    }
  }
  return false;
}
function circleRectCollision(cx, cy, radius, rectWall) {
  let closetX = constrain(cx, rectWall.x, rectWall.x  + rectWall.w);
  let closetY = constrain(cy, rectWall.y,  rectWall.y + rectWall.h);
  let walldistance = dist(cx, cy, closetX, closetY);return walldistance < radius;
}
// ----------------------------
// GHOSTS
// ----------------------------
function drawGhosts() {
  for (let ghost of ghosts) {
    noStroke();
    fill(180, 80, 220, 100);
    ellipse(ghost.x, ghost.y, 42, 42);
    fill(210, 160, 255);
    ellipse(ghost.x, ghost.y, 28, 28);
    fill(30);
    ellipse(ghost.x - 6, ghost.y - 3, 5, 8);
    ellipse(ghost.x + 6, ghost.y -3, 5, 8);
  }
}
function moveGhosts() {
  for (let ghost of ghosts) {
    // find the direction toward the player
    let angle = atan2(
      player.y - ghost.y,
      player.x - ghost.x
    );
let nextX = ghost.x + cos(angle) * ghost.speed;
let nextY = ghost.y + sin(angle) * ghost.speed;
    // Ghosts avoid walls by trying each direction seperately
    if (! ghostTouchesWall(nextX, ghost.y)) {
      ghost.x = nextX;
    }
    if (!ghostTouchesWall(ghost.x,nextY)) {
      ghost.y = nextY;
    }
    // Keep ghosts inside the house
    ghost.x = constrain(ghost.x, 35, 765);
    ghost.y = constrain(ghost.y, 35, 565);
  }
}
function ghostTouchesWall(x, y)
{
  for (let wall of walls) {
    if (circleRectCollision(x, y, 18, wall)) {
      return true;
    }
  }
  return false;
}
// ----------------------------
// GHOST COLLISION
// ----------------------------
function checkGhostCollision(){
  if (invincibleTimer > 0) {
    return;
}
  for (let ghost of ghosts) {
    if (dist(player.x,player.y, ghost.x, ghost.y) < 28) {
      lives--;
      invincibleTimer = 100;
      player.x = 400;
      player.y = 545;
      if (lives <= 0) {
     gameState = "gameOver"; }
      break;
    }
  }
}
// ----------------------------
// EXIT CHECK
// ----------------------------
function checkExit() {
  let atExit =
    player.x > exitX - exitW / 2 &&
    player.x < exitX + exitW / 2 &&
    player.y < exitY + exitH + 10;
  if (atExit && collectedEvidence >= evidence.length) {
    if (level === 1) {
      gameState = "levelComplete";
    } else {
      gameState = "won";
    }
  }
}
//-----------------------------
// SCORE AND RANK
// ----------------------------
function getRank() {
  if (score >= 1000) {
    return "Paranormal Response Team  Elite";
  } else if (score >= 750) {
    return "Lead Investigator";
  } else if (score >= 500) {
    return "Senior Investigator";
  } else if (score >= 250) {
    return "Field Investigator";
  } else if (score >= 100) {
    return "Junior Investigator";
  } else {
    return "Trainee Investigator";
  }
}
// ----------------------------
// HUD
// ----------------------------
function drawHUD() {
    noStroke();
  fill(0, 0, 0, 190);
  rect(20, 545, 760, 35, 5);
  fill(255);
  textAlign(LEFT);
  textSize(14);
  text("Level: " + level, 35, 568);
  text("Score: " + score, 135, 568);
  text("Lives: " + lives, 235, 568);
  text("Evidence: " + collectedEvidence + "/" + evidence.length,325, 568);
  text("Rank: " + getRank(), 520, 568);
  fill(255, 220, 80);
  textAlign(CENTER);
  textSize(12);
  text(
    "Move: Arrow Keys or WASD | Collect evidence and escape!",
    400, 
    520
    );
}
// ----------------------------
// LEVEL COMPLETE
// ----------------------------
function drawLevelComplete() {
  background(15, 15, 30);
  fill(255, 220, 80);
  textAlign(CENTER);
  textSize(38);
  text("LEVEL 1 COMPLETE!", 400, 170);
  fill(255);
  textSize(20);
  text("You escaped the abondoned house!", 400, 230);
  text("SCORE: " + score, 400, 290);
  text("Rank: " + getRank(), 400, 325);
  text("Lives Remaining:" + lives, 400, 360);
fill(120, 220, 255);
  textSize(22);
  text("Press ENTER to enter the haunted basement", 400, 440);
  textSize(15);
  fill(200);
  text("The next investigation will be more dangerous.", 400, 480);
}
// ----------------------------
// GAME OVER
// ----------------------------
function drawGameOver() {
  background(20, 0, 15);
  fill(255, 50, 50);
  textAlign(CENTER);
  textSize(48);
  text("INVESTIGATION FAILED", 400, 200);
  fill(255);
  textSize(22);
  text("The ghosts caught you!", 400, 270);
  text("Final Rank: " + getRank(), 400, 370);
  fill(255, 220, 80);
  textSize(20);
  text("Press R to try again", 400, 450);
}
// ----------------------------
// VICTORY
// ----------------------------
function drawVictory() {
  background(10, 20, 30);
  fill(255, 220, 80);
  textAlign(CENTER);
  textSize(44);
  text("INVESTIGATION COMPLETE!", 400, 160);
  fill(255);
  textSize(22);
  text("You survived both haunted locations!", 400, 230);
  text("Final Score: " + score, 400, 300);
  text("Final Rank: " + getRank(), 400, 340);
  text("Lives Remaining: " + lives, 400, 380);
  fill(120, 220, 255);
  textSize(20);
  text("You are now a Paranormal Response Team Investigator!", 400, 450);
  fill(255, 220, 80);
  text("Press R to play again", 400, 510);
}
// ----------------------------
// KEYBOARD CONTROLS
// ----------------------------
function keyPressed() {
  if (
    gameState === "levelComplete" &&
    (keyCode === ENTER || key === "Enter") 
    ){
startLevel(2);
}
if (
  ( key === "r" || key === "R") &&
  (gameState === "gameOver" || gameState === "won")
  ) {
  score = 0;
  lives = 3;
  startLevel(1);
}
}








  
  
  
   
  






  

  







  