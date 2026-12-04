//makes it so 10 pixels = 1 foot
let roomScale = 10;

class Room {
  constructor(x, y, w, h, name, colour) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.name = name;
    this.colour = colour;
    this.isOverlapping = false;
    this.lastAcceptedWidth = this.w;
    this.lastAcceptedLength = this.h; 

    this.squareFeet = w * h;
    this.furniture = [];
  }
calculateDimensions() {
  this.squareFeet = this.w * this.h;
}

changeWidth(newWidth) {

  if (newWidth > 0) {
    let widthDifference = newWidth - this.w; 

    for(let i = 0; i < this.furniture.length; i++){
      let movingFurniture = this.furniture[i];

      if(movingFurniture.x + movingFurniture.w / 2 >= this.w - 0.5){
        movingFurniture.x = movingFurniture.x + widthDifference
      }
  }
    this.w = newWidth;
    this.calculateDimensions();
  }
}

changeLength(newLength) {
  if (newLength > 0) {
    let lengthDifference = newLength - this.h;

    for(let i = 0; i < this.furniture.length; i ++){
    let movingFurniture = this.furniture[i];

      if(movingFurniture.y + movingFurniture.l / 2 >= this.h - 0.5){
        movingFurniture.y = movingFurniture.y + lengthDifference;
      }
    }
      
    this.h = newLength;
    this.calculateDimensions();
  }
}
  
  

  display() {
    if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
    stroke(0);
    strokeWeight(3);

    rect(
      this.x * roomScale,
      this.y * roomScale,
      this.w * roomScale,
      this.h * roomScale
    );

    //   for (let i = 0; i < this.furniture.length; i++) {
    // this.furniture[i].display();
  }

  displayEditingRoom() {
    //print(this.furniture);
    //let editingScale = 40;

    let roomWidth = this.w * editingRoomScale;
    let roomHeight = this.h * editingRoomScale;

    if (this.isOverlapping === true) {
  fill("red");
} else {
  fill(this.colour);
}
    stroke(0);
    strokeWeight(3);

    rect(
      width / 2 - roomWidth / 2,
      height / 2 - roomHeight / 2,
      roomWidth,
      roomHeight
    );

    for (let i = 0; i < this.furniture.length; i++) {
      this.furniture[i].display();
    }
  }

  checkFurnitureOverlap(furniture1, furniture2){
    //calculates the center of rooms 1 & 2 (from x)
    let centerFX1 = furniture1.x 
    let centerFX2 = furniture2.x 
     //calculates the center of rooms 1 & 2 (from y)
    let centerFY1 = furniture1.y 
    let centerFY2 = furniture2.y 
    //calculates the distance between these values (in absolute as it doesnt matter if they are - or +)
    let distanceFX = abs(centerFX1 - centerFX2);
    let distanceFY = abs(centerFY1 - centerFY2);

    //if the distance between the centers is less than the combined width and heights of the room (meaning they are overlapping) 
    if (
      distanceFX < (furniture1.w + furniture2.w) / 2 &&
      distanceFY < (furniture1.l + furniture2.l) / 2
    ) {
      //return that they overlap
      return true;
    }
    //otherwize, return that they do not 
    return false;
  }
}
