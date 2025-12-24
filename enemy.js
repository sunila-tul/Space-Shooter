class Enemy{
 constructor(){
    this.x=Math.random()*(window.innerWidth-50-50)+50;
    this.y=0;
    this.width= 50;
    this.height= 50;
    this.image= new Image();
    this.image.src="./spider01.png"
    this.imageIndex=0;

    this.direction={
        x:0,
        y:0
    };
    this.color= "green",
    this.speed=1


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
    return this.width/2;
 }
draw(ctx){
    ctx.beginPath();
    ctx.drawImage(this.image,this.imageIndex,0,64,64,this.x,this.y,this.width,this.height)
}

move(){
    this.y+=this.speed;
    


    // this.y+= this.speed* this.direction.y;
}


}

export default Enemy;