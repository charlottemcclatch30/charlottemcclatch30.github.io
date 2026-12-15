    class Cloud {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 27;
  }

  display() {
    noStroke();
    fill("white");
    rect(this.x, this.y + 5, 70, 25);

    for (let i = 0; i <= 2; i++) {
      circle(this.x + 12 + i * 23, this.y, this.size);
    }
  }
}

function setup() {
  let canvas = createCanvas(676, 500);
  canvas.parent(select('.game'));
  cloud = new Cloud(random(40, 636), random(20, 80));
}


let rectX1 = 0;
let rectY1 = 180;
let rectWidth = 676;
let rectHeight = 335;
let drops = [];
let cloud;
let pipeX1 = 590;
let pipeY1 = 90;
let pipeWidth = 30;
let pipeHeight = 398;
let rain = false;
let gameOver = false;
let loseLine = 480;
let gameWon = false;
let winLine = 150;
let gameState = "playing";



function draw() {
  
  switch (gameState) {

  case "won":
    background("blue");
    fill("white");
    textSize(40);
    textAlign(CENTER, CENTER);
    text("YOU WIN", width / 2, 190);
    textSize(30);
    text("The groundwater reservoirs are filled!", width / 2, 235);
    text("Press SPACE to play again", width / 2, 280);
    return;

  case "lost":
    background(210, 180, 140);
    fill("black");
    textSize(40);
    textAlign(CENTER, CENTER);
    text("GAME OVER", width / 2, 190);
    textSize(30);
    text("The groundwater reservoirs are depleted.", width / 2, 235);
    text("Press SPACE to restart.", width / 2, 280);
    return;

  case "playing":
    // Your regular gameplay goes here
    break;
}
  
  rain = false; 
  background(225);
  fill(144, 213, 255);
  rect(0, 0, 676, 130);
  fill("green");
  rect(0, 130, 676, 100);
  fill(123, 63, 0);
  rect(0, 140, 676, 370);

  fill("blue");
  rect(rectX1, rectY1, rectWidth, rectHeight);

  fill(225);
  rect(pipeX1, pipeY1, pipeWidth, pipeHeight);
  rect(pipeX1, pipeY1, 86, 25);

  fill("blue");
  
    for (let i = 0; i < drops.length; i++) {
  drops[i].y += 5;
  drawDrop(drops[i]);
}

  let i = 0;

while (i < drops.length) {
  if (drops[i].y + 10 >= rectY1) {
    rectY1 -= 15;
    rectHeight += 15;
    drops.splice(i, 1);
    rain = true;
  } else {
    i++;
  }
}

  cloud.display();

if (!rain && rectY1 < loseLine) {
  rectY1 += 0.4;
  rectHeight -= 0.4;
}

  
  
   if (rectY1 >= loseLine) {
  gameState = "lost";
}

else if (rectY1 <= winLine) {
  gameState = "won";
}
}


function keyPressed() {
  if (key === " " && (gameState === "lost" || gameState === "won")) {

    gameState = "playing";

    rectY1 = 180;
    rectHeight = 335;

    drops = [];

    cloud = new Cloud(random(40, 606), random(20, 95));

    rain = false;
  }
}


function mousePressed() {
  if (mouseX >= cloud.x &&
      mouseX <= cloud.x + 70 &&
      mouseY >= cloud.y - 15 &&
      mouseY <= cloud.y + 35) {

    drops.push({
      x: mouseX,
      y: mouseY,
    });

    cloud = new Cloud(random(40, 606), random(20, 65));
  }
}

function drawDrop(drop) {
  circle(drop.x, drop.y, 20);
}