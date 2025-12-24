class Bullet{

    constructor(x,y){

        this.x= x;
        this.y= y;
        this.width= 10;
        this.height= 10; 
        this.speed=5;
       


    }
    get left(){
        return this.x;
    }

    get right(){
        return this.x+this.width;
    }

    get top(){
        return this.y;
    }

    get bottom(){
        return this.y+ this.height;
    }
    get center(){
        return this.width/2;
    }

    

    draw(ctx){
        ctx.beginPath();
        ctx.fillStyle = "#00d4ff"; 
        ctx.shadowBlur = 10;       
        ctx.shadowColor = "#00d4ff";
        ctx.roundRect(this.x, this.y, this.width, this.height, 5);
        ctx.fill();
        
        ctx.shadowBlur = 0;
    }
    move (){
        this.y-=this.speed;
    }


}
export default Bullet;