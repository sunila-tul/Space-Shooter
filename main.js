import Player from "./player.js"
import Bullet from "./bullets.js"
import Enemy from "./enemy.js";

const canvas = document.getElementById("canvas");
const ctx= canvas.getContext("2d");
let gameOver= false;
let lives= 3;
canvas.width= window.innerWidth;
canvas.height= window.innerHeight;

const player= new Player(canvas.width/2-25, canvas.height-100);
const bullets= [];
const enemies=[];
const  smash= new Audio("./bomb.ogg")
const  smash1= new Audio("./space.ogg")
const  smash2= new Audio("./vv.ogg")
const  smash3= new Audio("./over.ogg")






function collisionDetection(A,B){
    if(!A||!B)
        return false;
    if(A.left<B.right && A.right>B.left &&
        A.top<B.bottom && A.bottom>B.top
    ){
        
        return true;
    }
}


function loop(){
    

    if(gameOver){
        smash3.play()
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = "white";
          ctx.font = "bold 48px Arial";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.shadowColor = "blue";
          ctx.shadowBlur = 18;
          ctx.fillText("GAME OVER!!", canvas.width / 2, canvas.height / 2);
      return;
    }
    ctx.clearRect(0,0,canvas.width,canvas.height)
    player.move()
    player.draw(ctx)


for(let i=0; i<bullets.length;i++){
    for(let j=0; j<enemies.length;j++){
        if(collisionDetection(bullets[i],enemies[j])){
            smash.play();
            bullets.splice(i,1);
            enemies.splice(j,1);
        }
    }
}

    if(bullets.length>0){
        for(let i =0; i<bullets.length;i++){
            bullets[i].move();
            bullets[i].draw(ctx);

        if(bullets[i].bottom<0){
            bullets.splice(i,1);
        }
        }
    }

    if(enemies.length>0){
        for(let i =0; i<enemies.length;i++){
            enemies[i].move();
            enemies[i].draw(ctx);


            if(collisionDetection(enemies[i],player)){
                lives--;
                smash2.play();  
                console.log(lives)
               enemies.splice(0, enemies.length);   
            
            player.x = canvas.width / 2 - player.width / 2;
            
            if (lives <= 0) {
                gameOver = true;}}
        }
    }

    ctx.save();
    ctx.fillStyle = "white";
    ctx.font = "bold 24px Arial";
    ctx.textAlign = "left";
    ctx.fillText("LIVES: " + lives, 20, 40);
    ctx.restore();
    requestAnimationFrame(loop);

}

loop();
document.addEventListener("keydown",function(e){
    if(e.key==="ArrowLeft"){
        player.direction.x=-1;
    }

    if(e.key=="ArrowRight"){
        player.direction.x=1
    }

    if(e.code=="Space"){
        bullets.push(new Bullet(player.center-5,player.top));
        smash1.play();
         console.log("bullets",bullets);



    } 
});

document.addEventListener("keyup",function(e){
    player.direction.x=0;});

setInterval(function(){

    enemies.push(new Enemy());

},Math.floor(Math.random()*(3000-1000)+1000))






