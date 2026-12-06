class roomElements{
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
  display() {
  if (this.type === "Hallway") {
    if (this.isOverlapping === true) {
  fill("red");
} else {
  fill(this.colour);
}
    noStroke();
rect(
  this.x * roomScale,
  this.y * roomScale,
  this.w * roomScale,
  this.h * roomScale
);
   // noStroke();
    strokeWeight(3);
    stroke(0);

   let left = this.x * roomScale;
let right = (this.x + this.w) * roomScale;
let top = this.y * roomScale;
let bottom = (this.y + this.h) * roomScale;

// Left wall
line(left, top, left, bottom);

// Right wall
line(right, top, right, bottom);

// Top wall - bedroom and bathroom doors
line(left, top, left + 4.5 * roomScale, top);
line(left + 7.5 * roomScale, top, left + 16.5 * roomScale, top);
line(left + 19.5 * roomScale, top, left + 28.5 * roomScale, top);
line(left + 31.5 * roomScale, top, right, top);

// Bottom wall - kitchen, dining room and living room doors
line(left, bottom, left + 4.5 * roomScale, bottom);
line(left + 7.5 * roomScale, bottom, left + 16.5 * roomScale, bottom);
line(left + 19.5 * roomScale, bottom, left + 28.5 * roomScale, bottom);
line(left + 31.5 * roomScale, bottom, right, bottom);
    noFill();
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
}