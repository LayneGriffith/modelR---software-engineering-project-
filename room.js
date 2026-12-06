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
    this.roomElements = [];
  }
  calculateDimensions() {
    this.squareFeet = this.w * this.h;
  }

  changeWidth(newWidth) {
    if (newWidth > 0) {
      let widthDifference = newWidth - this.w;

      for (let i = 0; i < this.furniture.length; i++) {
        let movingFurniture = this.furniture[i];

        if (movingFurniture.x + movingFurniture.w / 2 >= this.w - 0.5) {
          movingFurniture.x = movingFurniture.x + widthDifference;
        }
      }
      this.w = newWidth;
      this.calculateDimensions();
    }
  }

  changeLength(newLength) {
    if (newLength > 0) {
      let lengthDifference = newLength - this.h;

      for (let i = 0; i < this.furniture.length; i++) {
        let movingFurniture = this.furniture[i];

        if (movingFurniture.y + movingFurniture.l / 2 >= this.h - 0.5) {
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

    // Top wall
    let doorOnTop = null;

    for (let i = 0; i < this.roomElements.length; i++) {
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "top"
      ) {
        doorOnTop = this.roomElements[i];
      }
    }

    if (doorOnTop === null) {
      line(
        this.x * roomScale,
        this.y * roomScale,
        (this.x + this.w) * roomScale,
        this.y * roomScale
      );
    } else {
      let doorStart = (this.x + doorOnTop.position) * roomScale;
      let doorEnd = doorStart + doorOnTop.size * roomScale;

      line(
        this.x * roomScale,
        this.y * roomScale,
        doorStart,
        this.y * roomScale
      );

      line(
        doorEnd,
        this.y * roomScale,
        (this.x + this.w) * roomScale,
        this.y * roomScale
      );
    }

    // Bottom wall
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

    // Left wall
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
    // Right wall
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
    // Display room name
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

  displayEditingRoom() {
    //print(this.furniture);
    //let editingScale = 40;
    for (let i = 0; i < this.roomElements.length; i++) {}

    let roomWidth = this.w * editingRoomScale;
    let roomHeight = this.h * editingRoomScale;

    if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
    noStroke;

    rect(
      width / 2 - roomWidth / 2,
      height / 2 - roomHeight / 2,
      roomWidth,
      roomHeight
    );
    let roomLeft = width / 2 - roomWidth / 2;
    let roomRight = width / 2 + roomWidth / 2;
    let roomTop = height / 2 - roomHeight / 2;
    let roomBottom = height / 2 + roomHeight / 2;

    // Draw room fill
    noStroke();
    rect(roomLeft, roomTop, roomWidth, roomHeight);

    // Draw walls
    stroke(0);
    strokeWeight(3);

    // Top wall
    let doorOnTop = null;
    for (let i = 0; i < this.roomElements.length; i++) {
      if (
        this.roomElements[i].type === "Door" &&
        this.roomElements[i].wall === "top"
      ) {
        doorOnTop = this.roomElements[i];
        break;
      }
    }

    if (doorOnTop === null) {
      line(roomLeft, roomTop, roomRight, roomTop);
    } else {
      let doorStart = roomLeft + doorOnTop.position * editingRoomScale;
      let doorEnd = doorStart + doorOnTop.size * editingRoomScale;

      line(roomLeft, roomTop, doorStart, roomTop);
      line(doorEnd, roomTop, roomRight, roomTop);
    }

    // Bottom wall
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

    // Left wall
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

    // Right wall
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

    for (let i = 0; i < this.furniture.length; i++) {
      this.furniture[i].display();
    }
    // Trashcan body
    let trashX = width / 2 + roomWidth / 2 - 30;
    let trashY = height / 2 - roomHeight / 2 + 30;
    fill(230);
    stroke(40);
    strokeWeight(2);
    rectMode(CENTER);
    rect(trashX, trashY + 5, 22, 25, 3);

    // Trashcan lid
    rect(trashX, trashY - 10, 28, 4, 2);

    // Handle
    rect(trashX, trashY - 15, 10, 3, 2);

    // Vertical lines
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
}
