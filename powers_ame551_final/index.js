import getVisionStuff from "./getVisionStuff.js";

const { video, handLandmarker } = await getVisionStuff();
const canvasElement = document.getElementById("output_canvas");


let mousePos = { x: 500, y: 250 };
let thumbPos = { x: 500, y: 250 };

let tickSpeed = 40;

let vectorX = 0;
let vectorY = 0;
let pinch = 0;


const ctx = gameBoard.getContext("2d"); // To paint on canvas, need context
const scoreText = document.querySelector("#scoreText");
const resetBtn = document.querySelector("#resetBtn");
const gameWidth = gameBoard.width;
const gameHeight = gameBoard.height;

// Color selections
const boardBackground = "white";


const snakeColor = "lightgreen";
let blockColor = "black";
const snakeBorder = "black";

let foodColor = Math.floor(Math.random()*999999);
foodColor = String(foodColor);


const unitSize = 25;
let running = false;
let xVelocity = unitSize;
let yVelocity = 0;

let blockX;
let blockY;

let foodX;
let foodY;
let score = 0;

let i = 1;

let snake = [
    {x:0, y:475}
];

window.addEventListener("keydown", moveBlockX);
resetBtn.addEventListener("click", resetGame);

gameStart();

function gameStart(){
    running= true;
    scoreText.textContent = score;
    createFood();

    createPlacedBlocks();
    createBlock();
    drawBlock();

    drawFood();
    nextTick();
};
    
function nextTick(){
    if(running){
        setTimeout(()=>{
            clearBoard();
            drawFood();
            //moveSnake();

            animationLoop();

            drawPlacedBlocks();
            drawBlock();

            if (i >= tickSpeed){
               moveBlockY();
                i = 0;
            }
            
            
            
            moveBlockX();

            drawSnake();

            checkGameOver();
            i += 1;
            nextTick();


            

        }, 25);
        }
        else{
            displayGameOver();
    }
};

function clearBoard(){
    ctx.fillStyle = boardBackground;
    ctx.fillRect(0, 0, gameWidth, gameHeight);
};

function createBlock(){
    blockX = 4 * unitSize;
    blockY = 0 * unitSize;
    blockColor = Math.floor(Math.random()*999999);
};

function createPlacedBlocks(){

}
function drawPlacedBlocks(){

}

function drawBlock(){
    blockColor = String(blockColor);
    ctx.fillStyle = "#"+blockColor;
    ctx.fillRect(blockX, blockY, unitSize, unitSize);
};

function moveBlockY(){
    blockY = blockY + unitSize;
    if (blockY > 475){
        blockY = 0;
    }
};

function moveBlockX(){
    //const keyPressed = event.keyCode;

    if(mousePos.x > 0 && mousePos.x < 250){
        blockX = mousePos.x;
        blockX = Math.floor(blockX/25)*25;
        blockX = 225 - blockX;
        console.log(blockX);
    }

    
    /*
    const LEFT = 37;
    const RIGHT = 39;

    if(keyPressed == LEFT && blockX > 0){
        blockX = blockX - unitSize;
    }
    else if(keyPressed == RIGHT && blockX < 225){
        blockX = blockX + unitSize;
    }
   
    //blockX = blockX + // block increment < 10 * 25 -- > 0
    */

};


function createFood(){
    function randomFood(min, max){
        const randNum = Math.round((((Math.random() * (max - min) + min)) / unitSize)) * unitSize;
        return randNum;        
    }
    foodX = randomFood(0, gameWidth - unitSize);
    foodY = randomFood(0, gameWidth - unitSize);
    
    foodColor = Math.floor(Math.random()*999999);
};

function drawFood(){
    foodColor = String(foodColor);
    ctx.fillStyle = "#"+foodColor;
    
};

function moveSnake(){
    const head = {x: snake[0].x + xVelocity,
                  y: snake[0].y + yVelocity};
    snake.unshift(head); // adds head to beginning of array
    // if food is eaten
    if(snake[0].x == foodX && snake[0].y == foodY){
        score+=1;
        scoreText.textContent = score;
        createFood();
    }
    else{
        snake.pop(); // deletes tail
    }
};

function drawSnake(){
    ctx.fillStyle = snakeColor;
    ctx.strokeStyle = snakeBorder;
    snake.forEach(snakePart => {
        ctx.fillRect(snakePart.x, snakePart.y, unitSize, unitSize);
        ctx.strokeRect(snakePart.x, snakePart.y, unitSize, unitSize);
    })
};


function checkGameOver(){
    switch(true){
        case (snake[0].x < 0):
            running = false;
            break;
        case (snake[0].x >= gameWidth):
            running = false;
            break;
        case(snake[0].y < 0):
            running = false;
            break
        case(snake[0].y >= gameHeight):
            running = false;
            break;
    }
    for(let i = 1; i < snake.length; i+=1){
        if(snake[i].x == snake[0].x && snake[i].y == snake[0].y)
            running = false;
    }
};

function displayGameOver(){
    ctx.font = "30px MV Boli";
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER!", gameWidth/2, gameHeight/2);
    running = false;
};

function resetGame(){
    score = 0;
    xVelocity = unitSize;
    yVelocity = 0;
    snake = [
    {x:unitSize * 4, y:0},
    {x:unitSize * 3, y:0},
    {x:unitSize * 2, y:0},
    {x:unitSize, y:0}, 
    {x:0, y: 0}// tail (begin in top left corner)
    ];
    
    gameStart();


};


function animationLoop() {
 
  if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
    const handResults = handLandmarker.detectForVideo(video, Date.now());
    if (handResults.landmarks) {
      for (const landmarks of handResults.landmarks) {
        landmarks.forEach((l, i) => {
          let pos = {
            x: l.x * 250,
            y: l.y * 500,
          };
       
          // drawPoint(pos, hue);
          if (i === 8) { // 8, 4 4 || 8
            mousePos = { x: l.x * 250, y: l.y * 500 };
            //console.log(mousePos);
          }

          if (i === 4) { // 8, 4 4 || 8
            thumbPos = { x: l.x * 250, y: l.y * 500 };
            //console.log(thumbPos);
          }

          vectorX = Math.abs(mousePos.x - thumbPos.x);
          vectorY = Math.abs(mousePos.y - thumbPos.y);
          if (vectorX < 20 && vectorY < 20){
            pinch = 1;
          }
          else{
            pinch = 0;
          };

          if (pinch == 1){
            tickSpeed = 5;
            
          }
          else{
            tickSpeed = 40;
            
          }
            console.log(pinch);
        });
      }
    }
  }

  //requestAnimationFrame(animationLoop);
}



// if coordinates of blockX && blockY = 1
// 
