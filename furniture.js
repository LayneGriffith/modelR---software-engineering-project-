class furniture {
  constructor(type, col, w, l, room) {
    this.type = type;
    this.x = room.w / 2;
    this.y = room.h / 2;
    this.colour = col;
    this.w = w;
    this.l = l;
    this.originalW = w;
    this.originalL = l;
    this.angle = 0;
    this.room = room 
    this.isOverlapping = false; 
    this.lastNonOverlappingFX = this.x;
    this.lastNonOverlappingFY = this.y; 
  }

  rotateItem() {
     
      this.angle += HALF_PI;
      let temp = this.w;
      this.w = this.l;
      this.l = temp;
    }
  

  display() {
   push();


translate(
  width / 2 - (editingRoom.w * editingRoomScale) / 2 + this.x * editingRoomScale,
  height / 2 - (editingRoom.h * editingRoomScale) / 2 + this.y * editingRoomScale
);

rotate(this.angle);
rectMode(CENTER);

let w = this.originalW * editingRoomScale;
let l = this.originalL * editingRoomScale;
    if (this.type === "Bed") {
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
      rect(0, 0, w, l);
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(240);
    }
      rect(0, -l * 0.32, 0.8 * w, 0.2 * l);
      rect(0, l * 0.165, w, 0.67 * l);
    }
    if (this.type === "Couch") {
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
      rect(0, 0, w, l);
      rect(-w * 0.43, -l * 0.05, 0.1 * w, 0.7 * l);
      rect(w * 0.43, -l * 0.05, 0.1 * w, 0.7 * l);
      rect(-w * 0.25, -l * 0.3, 0.4 * w, 0.2 * l);
      rect(w * 0.25, -l * 0.3, 0.4 * w, 0.2 * l);
  
    }

   if (this.type === "Comfy Chair") {
  // Chair seat
   if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
  rect(0, 0, w, l);

  // Backrest
   if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(150);
    }
  rect(0, -l * 0.38, w * 0.9, l * 0.2);

  // Seat cushion
   if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(220);
    }
  rect(0, l * 0.12, w * 0.8, l * 0.55);
    }
    
    if (this.type === "Regular Chair") {
  // Seat
   if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
  rect(0, l * 0.1, w * 0.8, l * 0.65);

  // Backrest
  if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(130);
    }
  rect(0, -l * 0.38, w, l * 0.16);

  // Back supports
   if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(100);
    }
  rect(-w * 0.4, -l * 0.2, w * 0.12, l * 0.25);
  rect(w * 0.4, -l * 0.2, w * 0.12, l * 0.25);
}
    if (this.type === "TV") {
  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(80);
  }

  // Outer TV
  rect(0, 0, w, l);
    }
    
    if (this.type === "Toilet"){
      //tank 
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(210);
    }
      rect(0, -l * 0.38, w * 0.95, l * 0.24);
      //bowl
      if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(245);
    }
      ellipse(0, l * 0.12, w, l * 0.75);
      //inside bowl
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(210);
    }
      ellipse(0, l * 0.12, w * 0.65, l * 0.52);
      //flush
      if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(150);
    }
      ellipse(0, -l * 0.35, w * 0.25, l * 0.08);
      
    }
    if(this.type === "Sink"){
      //counter attatched
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(180);
    }
      rect(0,0,w,l);
      //basin
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(245);
    }
      ellipse(0,0, w * 0.75, l * 0.7);
      //drain 
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(150);
    }
      ellipse(0, l * 0.08, w * 0.12, l * 0.12);
      //faucet
      if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(120);
    } 
      rect(0, -l * 0.38, w * 0.2, l * 0.12); 
    }
    if(this.type === "Small Table"){
      //main table
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(150);
    }
      rect(0, 0, w, l);
      //border 
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(175);
    }
      rect(0, 0, w * 0.85, l * 0.85)
    }
    if(this.type === "Dining Table"){
      //table
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(150);
    }
      rect(0, 0, w, l, 8)
      //details 
      noFill(); 
      strokeWeight(2);
      rect(0, 0, w * 0.9, l * 0.85, 5);
      // Dining chairs
  
let chairW = editingRoomScale;
let chairL = editingRoomScale;
      
  // Top left chair
  push();
      translate(-w * 0.25, -(l / 2 + chairL / 2 + 4));
  // Seat
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
rect(0, chairL * 0.1, chairW * 0.8, chairL * 0.65);

// Backrest
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(130);
    }
rect(0, -chairL * 0.38, chairW, chairL * 0.16);

// Back supports
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(100);
    }
rect(-chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
rect(chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
  pop();

  // Top right chair
  push();
  translate(w * 0.25, -(l / 2 + chairL / 2 + 4));
  // Seat
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
rect(0, chairL * 0.1, chairW * 0.8, chairL * 0.65);

// Backrest
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(130);
    }
rect(0, -chairL * 0.38, chairW, chairL * 0.16);

// Back supports
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(100);
    }
rect(-chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
rect(chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
  pop();

  // Bottom left chair
  push();
  translate(-w * 0.25, l / 2 + chairL / 2 + 4);
  rotate(PI);
  // Seat
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
rect(0, chairL * 0.1, chairW * 0.8, chairL * 0.65);

// Backrest
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(130);
    }
rect(0, -chairL * 0.38, chairW, chairL * 0.16);

// Back supports
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(100);
    }
rect(-chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
rect(chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
  pop();

  // Bottom right chair
  push();
  translate(w * 0.25, l / 2 + chairL / 2 + 4);
  rotate(PI);
  // Seat
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(this.colour);
    }
rect(0, chairL * 0.1, chairW * 0.8, chairL * 0.65);

// Backrest
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(130);
    }
rect(0, -chairL * 0.38, chairW, chairL * 0.16);

// Back supports
 if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(100);
    }
rect(-chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
rect(chairW * 0.4, -chairL * 0.2, chairW * 0.12, chairL * 0.25);
  pop();

    }

    if(this.type === "Stove"){
      //main stove
      if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(190);
    }
      rect(0, 0, w,l)
      //burners
      //when drawing circles, use w intead of l rather than making a radius, but acts in place of a radius to keep the circles consistant 
      ellipse(-w * 0.25, -l * 0.22, w * 0.32, w * 0.32);
      ellipse(w * 0.25, -l * 0.22, w * 0.32, w * 0.32);
      ellipse(-w * 0.25, l * 0.22, w * 0.32, w * 0.32);
      ellipse(w * 0.25, l * 0.22, w * 0.32, w * 0.32);
      //inner burners 
       if (this.isOverlapping === true) {
      fill("red");
    } else {
     noFill 
    }
      stroke(60);
      strokeWeight(2);
      ellipse(-w * 0.25, -l * 0.22, w * 0.19, w * 0.19);
      ellipse(w * 0.25, -l * 0.22, w * 0.19, w * 0.19);
      ellipse(-w * 0.25, l * 0.22, w * 0.19, w * 0.19);
      ellipse(w * 0.25, l * 0.22, w * 0.19, w * 0.19);
      //top
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(120);
    }
      rect(0, -l * 0.43, w * 0.9, l * 0.12);
    }
    if(this.type === "Bath"){
      //bath rim  
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(220);
    }
      rect(0, 0, w, l, 5);
      //inner bath 
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(245);
    }
      rect(0, 0, w * 0.82, l * 0.90, 20); 
      //drain 
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(150);
    }
      ellipse(0, l * 0.35, w * 0.10, w * 0.10);
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(90);
    }
      ellipse(0, l * 0.35, w * 0.04, w * 0.04);
      //faucet
      if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(160);
    }
      rect(0, -l * 0.42, w * 0.35, l * 0.05, 5)
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(100);
    } 
      ellipse(-w * 0.18, -l * 0.42, w * 0.08, w * 0.08);
      ellipse(w * 0.18, -l * 0.42, w * 0.08, w * 0.08); 
    }
    if(this.type === "Shower"){
      //main 
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(210);
    } 
      rect(0, 0, w, l, 12); 
      //shower floor
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(245);
    }
      rect(0, 0, w * 0.85, l * 0.85, 8); 
      //drain 
      if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(150);
    }
      ellipse(0, 0, w * 0.12, w * 0.12); 
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(90);
    } 
      (0, 0, w * 0.05, w * 0.05); 
      //showerhead
       if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(130);
    } 
      ellipse(0, -l * 0.32, w * 0.22, w * 0.22); 
      if (this.isOverlapping === true) {
      fill("red");
    } else {
      fill(210);
    }
      rect(0, -l * 0.29, w * 0.06, l * 0.18); 
      
    }
    if (this.type === "Kitchen Counter") {
  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(160);
  }

  rect(0, 0, w, l);

  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(210);
  }

  rect(0, 0, w * 0.9, l * 0.85);
}
   
if (this.type === "Fridge") {
  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(190);
  }

  rect(0, 0, w, l);

  line(-w / 2, -l / 2, w / 2, l / 2);
  line(w / 2, -l / 2, -w / 2, l / 2);
}
    if (this.type === "Dishwasher") {
  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(190);
  }

  // Outer dishwasher
  rect(0, 0, w, l);

  // Door outline
  noFill();
  stroke(80);
  rect(0, 0, w * 0.85, l * 0.85);
  noStroke();
}
    if (this.type === "Washing Machine") {
  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(190);
  }

  // Outer washing machine
  rect(0, 0, w, l);

  // Circular door
  fill(100);
  ellipse(0, 0, w * 0.65, w * 0.65);

  // Inner door
  fill(160);
  ellipse(0, 0, w * 0.45, w * 0.45);

  // Control panel
  fill(70);
  rect(0, -l * 0.38, w * 0.8, l * 0.12);
}
    if (this.type === "Dryer") {
  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(170);
  }

  // Outer dryer
  rect(0, 0, w, l);

  // Circular door
  fill(90);
  ellipse(0, 0, w * 0.65, w * 0.65);

  // Inner door
  fill(150);
  ellipse(0, 0, w * 0.45, w * 0.45);

  // Control panel
  fill(70);
  rect(0, -l * 0.38, w * 0.8, l * 0.12);
}
    if (this.type === "Desk") {
  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(145, 100, 65);
  }

  // Desk surface
  rect(0, 0, w, l);

  // Computer monitor
  fill(65);
  rect(0, -l * 0.2, w * 0.35, l * 0.3);

  // Keyboard
  fill(210);
  rect(0, l * 0.25, w * 0.4, l * 0.12);
}
    if (this.type === "Bookshelf") {
  if (this.isOverlapping === true) {
    fill("red");
  } else {
    fill(110, 75, 45);
  }

  rect(0, 0, w, l);

  
}
    pop();
  }
}
