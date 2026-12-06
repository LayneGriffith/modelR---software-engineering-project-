"use strict";
//makes it so 10 pixels = 1 foot, super useful so users can input their real life vals in feet 
let roomScale = 10;

//creates a room class 
class Room {
 // creates initial properties for each room object 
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
    this.roomElements = [];
  }
  //calculates the square footage for the home/room
  calculateDimensions() {
    this.squareFeet = this.w * this.h;
  }
//changes the width of a room when the slider is used to change it 
  changeWidth(newWidth) {
    //old code 
    //if the new width is greater than 0 
    // if (newWidth > 0) {
    //   //calculate the difference in width 
    //   let widthDifference = newWidth - this.w;

      // for (let i = 0; i < this.furniture.length; i++) {
      //   let movingFurniture = this.furniture[i];

      //   if (movingFurniture.x + movingFurniture.w / 2 >= this.w - 0.5) {
      //     movingFurniture.x = movingFurniture.x + widthDifference;
      //   }
      // }
    //sets the width equal to the new width and calculates the new dimeonsions 
      this.w = newWidth;
      this.calculateDimensions();
    
  }

  changeLength(newLength) {
    //old code for what could have been made!!
    // if (newLength > 0) {
    //   let lengthDifference = newLength - this.h;

    //   for (let i = 0; i < this.furniture.length; i++) {
    //     let movingFurniture = this.furniture[i];

    //     if (movingFurniture.y + movingFurniture.l / 2 >= this.h - 0.5) {
    //       movingFurniture.y = movingFurniture.y + lengthDifference;
    //     }
    //   }
//sets the length equal to the new length and calculates the new dimensions 
      this.h = newLength;
      this.calculateDimensions();
    
  }
//display the room 
  display() {
    //if the room is overlapping anything 
    if (this.isOverlapping === true) {
      //colour it red 
      fill("red");
      //otherwise will with its colour 
    } else {
      fill(this.colour);
    }
//draw the room with no walls so the walls can be added seperately 
    noStroke();

    // Draw the room itself
    rect(
      this.x * roomScale,
      this.y * roomScale,
      this.w * roomScale,
      this.h * roomScale
    );

    // Draw the room walls
    stroke(0);
    strokeWeight(3);

    // top wall 
    let doorOnTop = null;

    //loop through all room elements in the room 
    for (let i = 0; i < this.roomElements.length; i++) {
      //if the type of element is a door and it is located on the top wall 
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "top"
      ) {
        //stores the object 
        doorOnTop = this.roomElements[i];
      }
    }
//if there is no door on top 
    if (doorOnTop === null) {
      //draw the top wall normally 
      line(
        this.x * roomScale,
        this.y * roomScale,
        (this.x + this.w) * roomScale,
        this.y * roomScale
      );
      //if there is a door on top 
    } else {
      //calculate the doors start and end using its position and size 
      let doorStart = (this.x + doorOnTop.position) * roomScale;
      let doorEnd = doorStart + doorOnTop.size * roomScale;

      //draw a line from the left edge to the door start 
      line(
        this.x * roomScale,
        this.y * roomScale,
        doorStart,
        this.y * roomScale
      );

      //draws a line from the door end to the right edge 
      line(
        doorEnd,
        this.y * roomScale,
        (this.x + this.w) * roomScale,
        this.y * roomScale
      );
    }

    // uses the exact same logic for drawing doors as gaps on the bottom, left and right walls 
    //bottom wall
    let doorOnBottom = null;

    for (let i = 0; i < this.roomElements.length; i++) {
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "bottom"
      ) {
        doorOnBottom = this.roomElements[i];
      }
    }

    if (doorOnBottom === null) {
      line(
        this.x * roomScale,
        (this.y + this.h) * roomScale,
        (this.x + this.w) * roomScale,
        (this.y + this.h) * roomScale
      );
    } else {
      let doorStart = (this.x + doorOnBottom.position) * roomScale;
      let doorEnd = doorStart + doorOnBottom.size * roomScale;

      line(
        this.x * roomScale,
        (this.y + this.h) * roomScale,
        doorStart,
        (this.y + this.h) * roomScale
      );

      line(
        doorEnd,
        (this.y + this.h) * roomScale,
        (this.x + this.w) * roomScale,
        (this.y + this.h) * roomScale
      );
    }

    // left wall
    let doorOnLeft = null;

    for (let i = 0; i < this.roomElements.length; i++) {
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "left"
      ) {
        doorOnLeft = this.roomElements[i];
      }
    }

    if (doorOnLeft === null) {
      line(
        this.x * roomScale,
        this.y * roomScale,
        this.x * roomScale,
        (this.y + this.h) * roomScale
      );
    } else {
      let doorStart = (this.y + doorOnLeft.position) * roomScale;
      let doorEnd = doorStart + doorOnLeft.size * roomScale;

      line(
        this.x * roomScale,
        this.y * roomScale,
        this.x * roomScale,
        doorStart
      );

      line(
        this.x * roomScale,
        doorEnd,
        this.x * roomScale,
        (this.y + this.h) * roomScale
      );
    }
    // right wall
    let doorOnRight = null;

    for (let i = 0; i < this.roomElements.length; i++) {
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "right"
      ) {
        doorOnRight = this.roomElements[i];
      }
    }

    if (doorOnRight === null) {
      line(
        (this.x + this.w) * roomScale,
        this.y * roomScale,
        (this.x + this.w) * roomScale,
        (this.y + this.h) * roomScale
      );
    } else {
      let doorStart = (this.y + doorOnRight.position) * roomScale;
      let doorEnd = doorStart + doorOnRight.size * roomScale;

      line(
        (this.x + this.w) * roomScale,
        this.y * roomScale,
        (this.x + this.w) * roomScale,
        doorStart
      );

      line(
        (this.x + this.w) * roomScale,
        doorEnd,
        (this.x + this.w) * roomScale,
        (this.y + this.h) * roomScale
      );
    }
    //  draws the room name 
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(12);

    text(
      this.name,
      (this.x + this.w / 2) * roomScale,
      (this.y + this.h / 2) * roomScale
    );
  }

  //displays the room when in editing mode
  displayEditingRoom() {
  //calculates the room width and height as the w and h in non editing mode multiplied by the editing room scale 
    let roomWidth = this.w * editingRoomScale;
    let roomHeight = this.h * editingRoomScale;

    //if the rooms are overlapping, draw them red, if not draw them in their colour
    if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
    //dont fill the rectangle to draw walls seperately 
    noStroke;

    //calculating the edges of the room 
    let roomLeft = width / 2 - roomWidth / 2;
    let roomRight = width / 2 + roomWidth / 2;
    let roomTop = height / 2 - roomHeight / 2;
    let roomBottom = height / 2 + roomHeight / 2;

    //draw the room using the above calculations 
    rect(roomLeft, roomTop, roomWidth, roomHeight);

    // drawing walls 
    stroke(0);
    strokeWeight(3);

    // Top wall
    let doorOnTop = null;
    //loop through all room elements in the room being edited 
    for (let i = 0; i < this.roomElements.length; i++) {
      //if the element is a door and is being placed on the top wall 
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "top"
      ) {
        //store that object 
        doorOnTop = this.roomElements[i];
        //break because a door was found 
        break;
      }
    }
  //if there is no door 
    if (doorOnTop === null) {
      //draw the line regularily 
      line(roomLeft, roomTop, roomRight, roomTop);
      //if there is a door 
    } else {
      //calculate where the door should start and stop using the left edge, the doors size and position 
      let doorStart = roomLeft + doorOnTop.position * editingRoomScale;
      let doorEnd = doorStart + doorOnTop.size * editingRoomScale;
//draw line from the left to the start of the door 
      line(roomLeft, roomTop, doorStart, roomTop);
      //draw line from the end of the door to the right 
      line(doorEnd, roomTop, roomRight, roomTop);
    }
//again, the rest of the walls follow the exact same steps/ 
    // vottom wall
    let doorOnBottom = null;
    for (let i = 0; i < this.roomElements.length; i++) {
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "bottom"
      ) {
        doorOnBottom = this.roomElements[i];
        break;
      }
    }

    if (doorOnBottom === null) {
      line(roomLeft, roomBottom, roomRight, roomBottom);
    } else {
      let doorStart = roomLeft + doorOnBottom.position * editingRoomScale;
      let doorEnd = doorStart + doorOnBottom.size * editingRoomScale;

      line(roomLeft, roomBottom, doorStart, roomBottom);
      line(doorEnd, roomBottom, roomRight, roomBottom);
    }

    // left wall
    let doorOnLeft = null;
    for (let i = 0; i < this.roomElements.length; i++) {
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "left"
      ) {
        doorOnLeft = this.roomElements[i];
        break;
      }
    }

    if (doorOnLeft === null) {
      line(roomLeft, roomTop, roomLeft, roomBottom);
    } else {
      let doorStart = roomTop + doorOnLeft.position * editingRoomScale;
      let doorEnd = doorStart + doorOnLeft.size * editingRoomScale;

      line(roomLeft, roomTop, roomLeft, doorStart);
      line(roomLeft, doorEnd, roomLeft, roomBottom);
    }

    // right wall
    let doorOnRight = null;
    for (let i = 0; i < this.roomElements.length; i++) {
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "right"
      ) {
        doorOnRight = this.roomElements[i];
        break;
      }
    }

    if (doorOnRight === null) {
      line(roomRight, roomTop, roomRight, roomBottom);
    } else {
      let doorStart = roomTop + doorOnRight.position * editingRoomScale;
      let doorEnd = doorStart + doorOnRight.size * editingRoomScale;

      line(roomRight, roomTop, roomRight, doorStart);
      line(roomRight, doorEnd, roomRight, roomBottom);
    }

    //loop through all of the furniture in the rooms array and display it 
    for (let i = 0; i < this.furniture.length; i++) {
      this.furniture[i].display();
    }
    //draw a trash can 
    // calculates the x and y values of the trashcan relative to the room 
    let trashX = width / 2 + roomWidth / 2 - 30;
    let trashY = height / 2 - roomHeight / 2 + 30;
    fill(230);
    stroke(40);
    strokeWeight(2);
    rectMode(CENTER);
    //draws the trashcans body 
    rect(trashX, trashY + 5, 22, 25, 3);

    //draws its lid 
    rect(trashX, trashY - 10, 28, 4, 2);

    //draws its handle 
    rect(trashX, trashY - 15, 10, 3, 2);

    //draws its ridges 
    line(trashX - 6, trashY - 5, trashX - 6, trashY + 14);
    line(trashX, trashY - 5, trashX, trashY + 14);
    line(trashX + 6, trashY - 5, trashX + 6, trashY + 14);
    rectMode(CORNER);
  }

  checkFurnitureOverlap(furniture1, furniture2) {
    //calculates the center of rooms 1 & 2 (from x)
    let centerFX1 = furniture1.x;
    let centerFX2 = furniture2.x;
    //calculates the center of rooms 1 & 2 (from y)
    let centerFY1 = furniture1.y;
    let centerFY2 = furniture2.y;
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
  rotateRoom() {
  let oldWidth = this.w;
  let oldLength = this.h;

  // Swap width and length
  this.w = oldLength;
  this.h = oldWidth;

  // Keep the room centred in the same position
  this.x = this.x + (oldWidth - this.w) / 2;
  this.y = this.y + (oldLength - this.h) / 2;

  this.calculateDimensions();
}
}
