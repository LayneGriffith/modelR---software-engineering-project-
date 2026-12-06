"use strict";
//creates a room elements class
class roomElements {
  //gives each object initial properies
  constructor(type, x, y, w, h, room, wall, position, size) {
    this.type = type;
    this.name = type;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.room = room;
    this.wall = wall;
    this.position = position;
    this.size = size;
    this.colour = "lightblue";
    this.doors = [];
  }
  //display the elements
  display() {
    //if the element type is a hallway
    if (this.type === "Hallway") {
      //if the hallway is overlapping something, fill with red, otherwise draw it in its normal colour
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //hallways dont need doors because doors enter into their open space
      noStroke();
      rect(
        this.x * roomScale,
        this.y * roomScale,
        this.w * roomScale,
        this.h * roomScale
      );

      //draw the name of the room element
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
  }
  //rotates the room element
  rotateRoomElement() {
    //initialized variables of old width and old length and sets them to the current value of w and h
    let oldWidth = this.w;
    let oldLength = this.h;

    //swaps values, setting w to the old l and length to the old w
    this.w = oldLength;
    this.h = oldWidth;
    //calculates the x position
    this.x = this.x + (oldWidth - this.w) / 2;
    this.y = this.y + (oldLength - this.h) / 2;
  }
}
