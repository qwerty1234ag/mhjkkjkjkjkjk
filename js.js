var canvas = document.getElementById("canvas");
var context = canvas.getContext("2d");

var gameTime = 0;

var player = { x: 160, y: 340, height: 80, width: 50, xSpeed:0, ySpeed:0 };

var enemy = new Block(canvas.width, canvas.height-50-100, 50, 100, -2)

function Block(x, y, width, height, xSpeed){
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.xSpeed = xSpeed;
}

function Platform(x,y,width, height, xSpeed){
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.xSpeed = xSpeed;
}

function drawPlatform(block){
    img = new Image();
    img.src = "20.png";
    context.drawImage(img, block.x, block.y, block.width, block.height )
}

var Platform1 = new Platform(0, canvas.height-50, canvas.width, 50, -3)
var Platform2 = new Platform(canvas.width, canvas.height-50, canvas.width, 50, -3)

function draw(){

    context.clearRect(0,0, canvas.width, canvas.height)

    pic = new Image();
    pic.src = "1711703113090_Man_walking.png"
    context.drawImage(pic, player.x, player.y, player.width, player.height);

    context.fillStyle = "orange";
    context.fillRect(0, canvas.height-50, canvas.width, 50);

    context.fillStyle = "black";
    context.fillRect(enemy.x, enemy.y , enemy.width, enemy.height );

    drawPlatform(Platform1);
    drawPlatform(Platform2);


    context.font = "20px Arial";
    context.fillStyle = "black";
    context.fillText("Пройдено:" + gameTime, 18, 38);
}


function updateGame(){

    

    player.x += player.xSpeed;
    player.y += player.ySpeed;

    if (player.y >+ canvas.height-player.height-50){
        player.ySpeed = 0;
        player.xSpeed = 0;
    }

    enemy.x += enemy.xSpeed


     if (enemy.x < 0-enemy.width){
        enemy.x = canvas.width;
        enemy.width = Math.floor(Math.random() * 100 ) + 50;
        enemy.height = Math.floor(Math.random() * 200 ) + 50;
        enemy.y = canvas.height - 50 - enemy.height;
        enemy.xSpeed = (Math.floor(Math.random() * 5 ) + 3) * -1;
     }

    Platform1.x += Platform1.xSpeed;
    Platform2.y += Platform2.ySpeed;

    gameTime ++;
     
}
function checkCollision(){
    if(player.x + player.width > enemy.x  && player.x < enemy.x+enemy.width && player.y+player.height > enemy.y && player.y < enemy.y+enemy.height){
        modal.style.display = "block";
        document.getElementById("massage").innerHTML = "Проигрыш <br/> Пройдено" +gameTime + "пути";
        game.stop();
        
    }
}
var modal = document.getElementById("myModal");

window.onclick = function(event){
    if(event.target == modal){
        modal.style.display = "none"
        location.reload();
    }
}

function onKeyPress(event){
    const key = event.key.toLowerCase();
    if (key === "a"){
        player.xSpeed = -5;
    }
    if (key === "d"){
        player.xSpeed = 5;
    }
    if(key === " "){
        player.ySpeed = -8;
    }
    
}

window.addEventListener("keydown", onKeyPress)

function onKeyRelease(event){
    const key = event.key.toLowerCase();
    if (key === "a" || key === "d"){
        player.xSpeed = 0;
    }
    if (key ===" "){
        player.ySpeed = 5;
    }
}
window.addEventListener("keyup", onKeyRelease);

function tick(){

    checkCollision();

    updateGame();

    draw();
    game = window.setTimeout("tick()", 1000/60);
}

tick();



var Platform1 = new Platform(0, canvas.height-50, canvas.width, 50, -3)
var Platform2 = new Platform(canvas.width, canvas.height-50, canvas.width, 50, -3)






