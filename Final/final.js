    function setup() {
    createCanvas(676, 500);
    cloudX = random(40, 636);
    cloudY = random(20, 80);
    }
//Rectangles X, Y, Width, Height
    let rectX1 = 0;
    let rectY1 = 180;
    let rectWidth = 676;
    let rectHeight = 335;

 //Drop list and cloud X, Y
    let drops = [];
    let cloudX;
    let cloudY;

 //Pipe demensions
    let pipeX1 = 590;
    let pipeY1 = 90;
    let pipeWidth = 30;
    let pipeHeight = 398;

//States of playing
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
    
        for (let i = drops.length - 1; i >= 0; i--) {
        drops[i].y += 5;
        

        drawDrop(drops[i]);
        
        
        if (drops[i].y + 10 >= rectY1) {
            rectY1 -= 15;
            rectHeight += 15;
            drops.splice(i, 1);
            rain = true;
        }
        }

    noStroke();
    fill("white");
    rect(cloudX, cloudY + 5, 70, 25);
    for (let i = 0; i <= 2; i++) {
    circle(cloudX + 12 + i * 23, cloudY, 27);
    }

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

        cloudX = random(40, 606);
        cloudY = random(20, 95);

        rain = false;
    }
    }


    function mousePressed() {
    if (mouseX >= cloudX &&
        mouseX <= cloudX + 70 &&
        mouseY >= cloudY - 15 &&
        mouseY <= cloudY + 35) {
        
    drops.push({
        x: mouseX,
        y: mouseY,
    });
        cloudX = random(40, 606);
        cloudY = random(20, 65);
    }
    }

    function drawDrop(drop) {
    circle(drop.x, drop.y, 20);
    }