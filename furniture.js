"use strict";
//creates a furniture class
class furniture {
  //initializes the contructor for each object to have initial properties
  constructor(type, col, w, l, room) {
    this.type = type;
    this.x = room.w / 2;
    this.y = room.h / 2;
    this.colour = col;
    this.w = w;
    this.l = l;
    //may seem weird to have two things equal w and l, but storing these in seperate ones helps us rotate it later
    this.originalW = w;
    this.originalL = l;
    this.angle = 0;
    this.room = room;
    this.isOverlapping = false;
    this.lastNonOverlappingFX = this.x;
    this.lastNonOverlappingFY = this.y;
  }

  //lets furniture be rotated
  rotateItem() {
    //adds 90 degrees to the angle, rotating it a quarter of a full rotation
    this.angle += HALF_PI;
    //temporarily changes w
    let temp = this.w;
    //set it equal to the length
    this.w = this.l;
    this.l = temp;
  }

  //displays all furniture
  display() {
    //saves the drawing settings to be revisited later
    push();

    //moves the drawing origin to the position of the furniture
    translate(
      width / 2 -
        (editingRoom.w * editingRoomScale) / 2 +
        this.x * editingRoomScale,
      height / 2 -
        (editingRoom.h * editingRoomScale) / 2 +
        this.y * editingRoomScale
    );
    //rotates the furniture based on the current angle
    rotate(this.angle);
    rectMode(CENTER);
    //sets w and l as their original positions and multilies it by the scale. (using the scale lets the user input the real life dimensions of a room and then translate it into pixels)
    let w = this.originalW * editingRoomScale;
    let l = this.originalL * editingRoomScale;
    //all colouring uses the same process. it checks the type of furniture, checks if is overlapping with other furniture. If it is, it draws the current furniture red. if not, it draws it by the colour)
    if (this.type === "Bed") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //draws the main bed
      rect(0, 0, w, l);
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(240);
      }
      //draws the pillows
      rect(0, -l * 0.32, 0.8 * w, 0.2 * l);
      rect(0, l * 0.165, w, 0.67 * l);
    }
    //draws a couch
    if (this.type === "Couch") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //draws the main couch
      rect(0, 0, w, l);
      //draws the cushions
      rect(-w * 0.43, -l * 0.05, 0.1 * w, 0.7 * l);
      rect(w * 0.43, -l * 0.05, 0.1 * w, 0.7 * l);
      rect(-w * 0.25, -l * 0.3, 0.4 * w, 0.2 * l);
      rect(w * 0.25, -l * 0.3, 0.4 * w, 0.2 * l);
    }
    //draws a comfy chair
    if (this.type === "Comfy Chair") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //draws the chair seat
      rect(0, 0, w, l);

      // draws the backrest
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(150);
      }
      rect(0, -l * 0.38, w * 0.9, l * 0.2);

      // draws a cushion
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(220);
      }
      rect(0, l * 0.12, w * 0.8, l * 0.55);
    }

    //draws a regular chair
    if (this.type === "Regular Chair") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //draws the seat
      rect(0, l * 0.1, w * 0.8, l * 0.65);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(130);
      }
      //draws the backrest
      rect(0, -l * 0.38, w, l * 0.16);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(100);
      }
      //draws the cushions
      rect(-w * 0.4, -l * 0.2, w * 0.12, l * 0.25);
      rect(w * 0.4, -l * 0.2, w * 0.12, l * 0.25);
    }
    //draws a TV
    if (this.type === "TV") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(80);
      }

      // draws the TV
      rect(0, 0, w, l);
    }

    //draws a toilet
    if (this.type === "Toilet") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(210);
      }
      //draws the tank
      rect(0, -l * 0.38, w * 0.95, l * 0.24);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(245);
      }
      //draws the outer bowl
      ellipse(0, l * 0.12, w, l * 0.75);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(210);
      }
      //draws the inner bowl
      ellipse(0, l * 0.12, w * 0.65, l * 0.52);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(150);
      }
      //draws the flusher
      ellipse(0, -l * 0.35, w * 0.25, l * 0.08);
    }
    //draws a sink
    if (this.type === "Sink") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(180);
      }
      //draws the attached counter
      rect(0, 0, w, l);
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(245);
      }
      //draws the sink basin
      ellipse(0, 0, w * 0.75, l * 0.7);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(150);
      }
      //draws the drain
      ellipse(0, l * 0.08, w * 0.12, l * 0.12);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(120);
      }
      //draws the faucet
      rect(0, -l * 0.38, w * 0.2, l * 0.12);
    }
    //draws a smal table
    if (this.type === "Small Table") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(150);
      }
      //draws the main table
      rect(0, 0, w, l);
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(175);
      }
      //draws the boarder
      rect(0, 0, w * 0.85, l * 0.85);
    }
    //draws a dining table
    if (this.type === "Dining Table") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(150);
      }
      //draws the main table
      rect(0, 0, w, l, 8);

      noFill();
      strokeWeight(2);
      //draws the boarder
      rect(0, 0, w * 0.9, l * 0.85, 5);
      //sets the width and length equal to the editing room scale
      let chairW = editingRoomScale;
      let chairL = editingRoomScale;
      //draws the top left chair
      //same code is used as previously drawn regular chairs
      //temporaily stores the current drawing settings
      push();
      //translates the origin to the position of the chair
      translate(-w * 0.25, -(l / 2 + chairL / 2 + 4));

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //draws the seat
      rect(0, chairL * 0.1, chairW * 0.8, chairL * 0.65);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(130);
      }
      //draws the back
      rect(0, -chairL * 0.38, chairW, chairL * 0.16);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(100);
      }
      //draws the cusions
      rect(-chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
      rect(chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
      //restores original drawing settings
      pop();

      //temporarily stores the drawing settings
      push();
      //draws the top right chair
      translate(w * 0.25, -(l / 2 + chairL / 2 + 4));

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //draws the seat
      rect(0, chairL * 0.1, chairW * 0.8, chairL * 0.65);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(130);
      }
      //draws the back
      rect(0, -chairL * 0.38, chairW, chairL * 0.16);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(100);
      }
      //draws the cushions
      rect(-chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
      rect(chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
      pop();

      //temporarily stores the drawing settings
      push();
      //draws the bottom left chair
      translate(-w * 0.25, l / 2 + chairL / 2 + 4);
      //rotates 180 degrees
      rotate(PI);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //draws the seat
      rect(0, chairL * 0.1, chairW * 0.8, chairL * 0.65);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(130);
      }
      //draws the backrest
      rect(0, -chairL * 0.38, chairW, chairL * 0.16);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(100);
      }
      //draws the cusions
      rect(-chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
      rect(chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
      //restores previous drawing settings
      pop();

      //stores the current drawing settings
      push();
      //translates the origin to the chairs position
      //draws the bottom right chair
      translate(w * 0.25, l / 2 + chairL / 2 + 4);
      //rotates chair 180 degrees
      rotate(PI);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(this.colour);
      }
      //draws the seat
      rect(0, chairL * 0.1, chairW * 0.8, chairL * 0.65);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(130);
      }
      //draws the back
      rect(0, -chairL * 0.38, chairW, chairL * 0.16);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(100);
      }
      //draws the cushions
      rect(-chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
      rect(chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
      //restores previous drawing settings
      pop();
    }
    //draws a stove
    if (this.type === "Stove") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(190);
      }
      //draws the main stove
      rect(0, 0, w, l);

      //when drawing circles, use w intead of l rather than making a radius, but acts in place of a radius to keep the circles consistant
      //draws the burners
      ellipse(-w * 0.25, -l * 0.22, w * 0.32, w * 0.32);
      ellipse(w * 0.25, -l * 0.22, w * 0.32, w * 0.32);
      ellipse(-w * 0.25, l * 0.22, w * 0.32, w * 0.32);
      ellipse(w * 0.25, l * 0.22, w * 0.32, w * 0.32);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        noFill;
      }
      //draws the inner burners
      stroke(60);
      strokeWeight(2);
      ellipse(-w * 0.25, -l * 0.22, w * 0.19, w * 0.19);
      ellipse(w * 0.25, -l * 0.22, w * 0.19, w * 0.19);
      ellipse(-w * 0.25, l * 0.22, w * 0.19, w * 0.19);
      ellipse(w * 0.25, l * 0.22, w * 0.19, w * 0.19);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(120);
      }
      //draws the top of the stove
      rect(0, -l * 0.43, w * 0.9, l * 0.12);
    }
    //draws a bath
    if (this.type === "Bath") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(220);
      }
      //draws the bath rim
      rect(0, 0, w, l, 5);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(245);
      }
      //draws the inner bath
      rect(0, 0, w * 0.82, l * 0.9, 20);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(150);
      }
      //draws the drain
      ellipse(0, l * 0.35, w * 0.1, w * 0.1);
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(90);
      }
      //draws the inner drain
      ellipse(0, l * 0.35, w * 0.04, w * 0.04);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(160);
      }
      //drawsthe faucet
      rect(0, -l * 0.42, w * 0.35, l * 0.05, 5);
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(100);
      }
      //draws the handles of the faucet
      ellipse(-w * 0.18, -l * 0.42, w * 0.08, w * 0.08);
      ellipse(w * 0.18, -l * 0.42, w * 0.08, w * 0.08);
    }
    //draws a shower
    if (this.type === "Shower") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(210);
      }
      //draws the main portion of the shower
      rect(0, 0, w, l, 12);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(245);
      }
      //draws the shower floor
      rect(0, 0, w * 0.85, l * 0.85, 8);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(150);
      }
      //draws the drain
      ellipse(0, 0, w * 0.12, w * 0.12);
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(90);
      } //draws the inner drain
      0, 0, w * 0.05, w * 0.05;

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(130);
      } //draws the shower head
      ellipse(0, -l * 0.32, w * 0.22, w * 0.22);
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(210);
      }
      //draws the shower head holder
      rect(0, -l * 0.29, w * 0.06, l * 0.18);
    }
    //draws a counter
    if (this.type === "Kitchen Counter") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(160);
      }
      //main counter
      rect(0, 0, w, l);

      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(210);
      }
      //draws outline of counter
      rect(0, 0, w * 0.9, l * 0.85);
    }

    //draws a fridge
    if (this.type === "Fridge") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(190);
      }
      //draws the main fridge
      rect(0, 0, w, l);

      //draws an x on the fridge to make it recognizable
      line(-w / 2, -l / 2, w / 2, l / 2);
      line(w / 2, -l / 2, -w / 2, l / 2);
    }
    //draws a dishwasher
    if (this.type === "Dishwasher") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(190);
      }

      // draws the outer dishwasher
      rect(0, 0, w, l);

      noFill();
      stroke(80);
      //draws the outline
      rect(0, 0, w * 0.85, l * 0.85);
      noStroke();
    }
    //draws a washing machine
    if (this.type === "Washing Machine") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(190);
      }

      // draws the outer washing machine
      rect(0, 0, w, l);

      // draws the top door
      fill(100);
      ellipse(0, 0, w * 0.65, w * 0.65);

      // draws the inside of the top door
      fill(160);
      ellipse(0, 0, w * 0.45, w * 0.45);

      // draws the knob pannel
      fill(70);
      rect(0, -l * 0.38, w * 0.8, l * 0.12);
    }
    //draws a dryer
    if (this.type === "Dryer") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(170);
      }

      //uses the same layout as a washer
      rect(0, 0, w, l);

      fill(90);
      ellipse(0, 0, w * 0.65, w * 0.65);

      fill(150);
      ellipse(0, 0, w * 0.45, w * 0.45);

      fill(70);
      rect(0, -l * 0.38, w * 0.8, l * 0.12);
    }
    //draws a desk
    if (this.type === "Desk") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(145, 100, 65);
      }

      // draws the desk itself
      rect(0, 0, w, l);

      // draws a computer
      fill(65);
      rect(0, -l * 0.2, w * 0.35, l * 0.3);

      // draws a keyboard
      fill(210);
      rect(0, l * 0.25, w * 0.4, l * 0.12);
    }
    //draws a bookshelf
    if (this.type === "Bookshelf") {
      if (this.isOverlapping === true) {
        fill("red");
      } else {
        fill(110, 75, 45);
      }
      //draws the main bookshelf
      rect(0, 0, w, l);
    } //restores the original drawing settings
    pop();
  }
}
