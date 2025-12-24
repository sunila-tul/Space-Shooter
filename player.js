class Player{
 constructor(x,y){
    this.x=x;
    this.y=y;
    this.width= 100;
    this.height= 100;
    this.image= new Image();
    this.image.src="./shoot2.png"
    this.imageIndex=0;
    this.direction={
        x:0,
        y:0
    };
    this.color= "blue",
    this.speed=5
 }

 get left(){
    return this.x;
 }

 get right(){
    return this.x+ this.width;
 }
 get top(){
    return this.y
 }
 get bottom(){
    return this.y+ this.height;
 }

 get center(){
    return this.x+ this.width/2;
 }
draw(ctx){
    ctx.beginPath();
    if (!this.image.complete) return;
        
        ctx.drawImage(
            this.image,
            0, 0, 
            this.image.width, this.image.height, 
            this.x, this.y, 
            this.width, this.height
        );
}

move(){
    
    if(this.right>=canvas.width|| this.x<=0){
        this.direction.x *= -1; 
    }
    this.x+= this.speed* this.direction.x;
    this.y+= this.speed*this.direction.y;



    // this.y+= this.speed* this.direction.y;
}


}

export default Player;