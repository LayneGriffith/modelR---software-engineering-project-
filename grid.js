"use strict"
//function to display grid design, helping users better position the floor plan
function displayGrid() {
  // draws vertical lines across the canvas while the x value of the last line is less than the width of the canvas. Each line is spaced one foot apart using the room scale.
  for (let x = 0; x <= width; x += roomScale) {
    //by dividing the x value by the room scale, it converts the value back into feet, allowing the flooplan to be better translated to real life
    let footNumber = x / roomScale;

    //if the foot number value is a multiple of 10
    if (footNumber % 10 === 0) {
      //make the line thicker and darker
      stroke(150);
      strokeWeight(1.5);
    }
    //if the foot number value is a multiple of 5
    else if (footNumber % 5 === 0) {
      //make the line thick and darkish
      stroke(180);
      strokeWeight(1);
    }
    //otherwise
    else {
      //make the line thin and light
      stroke(200);
      strokeWeight(0.7);
    }
    //draws the vertical like from the top to bottom of the canvas
    line(x, 0, x, height);
  }

  // does the same logic for horizontal lines
  for (let y = 0; y <= height; y += roomScale) {
    let footNumber = y / roomScale;

    if (footNumber % 10 === 0) {
      stroke(150);
      strokeWeight(1.5);
    } else if (footNumber % 5 === 0) {
      stroke(180);
      strokeWeight(1);
    } else {
      stroke(200);
      strokeWeight(0.7);
    }

    line(0, y, width, y);
  }
}

//code I was going to add but didnt have time :))
// function displayRoomWidthArrow(room){

//   let roomLeft = room.x * roomScale;
//   let roomRight = (room.x + room.w) * roomScale;
//   let roomTop = room.y * roomScale;

//
//   let arrowY = roomTop - 15;

//   stroke(0);
//   strokeWeight(1);
//   line(roomLeft, arrowY, roomRight, arrowY);

//   line(roomLeft, arrowY, roomLeft + 5, arrowY - 4);
//   line(roomLeft, arrowY, roomLeft + 5, arrowY + 4);

//   line(roomRight, arrowY, roomRight - 5, arrowY - 4);
//   line(roomRight, arrowY, roomRight - 5, arrowY + 4);

//   noStroke();
//   fill(0);
//   textAlign(CENTER, CENTER);
//   textSize(12);
//   text(room.w + " ft", (roomLeft + roomRight) / 2, arrowY - 10);
// }
// function displayRoomLengthArrow(room) {

//
//   let roomTop = room.y * roomScale;
//   let roomBottom = (room.y + room.h) * roomScale;
//   let roomLeft = room.x * roomScale;

//   let arrowX = roomLeft - 15;

//   stroke(0);
//   strokeWeight(1);
//   line(arrowX, roomTop, arrowX, roomBottom);

//   line(arrowX, roomTop, arrowX - 4, roomTop + 5);
//   line(arrowX, roomTop, arrowX + 4, roomTop + 5);

//   line(arrowX, roomBottom, arrowX - 4, roomBottom - 5);
//   line(arrowX, roomBottom, arrowX + 4, roomBottom - 5);

//   noStroke();
//   fill(0);
//   textAlign(CENTER, CENTER);

//   push();
//   translate(arrowX - 10, (roomTop + roomBottom) / 2);
//   rotate(-HALF_PI);
//   textSize(12);
//   text(room.h + " ft", 0, 0);
//   pop();
// }
// function findConnectedWidthRooms(room) {

//   let connectedRooms = [room];

//   for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
//     let otherRoom = currentFloorPlan.rooms[i];

//     if (otherRoom === room) {
//       continue;
//     }

//     let touching =
//       abs(otherRoom.x - (room.x + room.w)) < 0.01 ||
//       abs((otherRoom.x + otherRoom.w) - room.x) < 0.01;

//     if (touching) {
//       connectedRooms.push(otherRoom);
//     }
//   }

//   return connectedRooms;
// }

// function findConnectedLengthRooms(room) {

//   let connectedRooms = [room];

//   for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
//     let otherRoom = currentFloorPlan.rooms[i];

//     if (otherRoom === room) {
//       continue;
//     }

//     let touching =
//       abs(otherRoom.y - (room.y + room.h)) < 0.5 ||
//       abs((otherRoom.y + otherRoom.h) - room.y) < 0.5;

//     let horizontalOverlap =
//       otherRoom.x < room.x + room.w &&
//       otherRoom.x + otherRoom.w > room.x;

//     if (touching && horizontalOverlap) {
//       connectedRooms.push(otherRoom);
//     }
//   }

//   return connectedRooms;
// }

// function displayCombinedWidthArrow(room) {
//   let connectedRooms = findConnectedWidthRooms(room);

// // Find the room closest to the top
// let topmostRoom = room;

// for (let i = 0; i < connectedRooms.length; i++) {
//   if (connectedRooms[i].y < topmostRoom.y) {
//     topmostRoom = connectedRooms[i];
//   }
// }

// if (room !== topmostRoom) {
//   return;
// }

//   let leftEdge = room.x;
//   let rightEdge = room.x + room.w;

//   for (let i = 0; i < connectedRooms.length; i++) {
//     let currentRoom = connectedRooms[i];

//     leftEdge = min(leftEdge, currentRoom.x);
//     rightEdge = max(rightEdge, currentRoom.x + currentRoom.w);
//   }

//   let roomLeft = leftEdge * roomScale;
//   let roomRight = rightEdge * roomScale;
//   let arrowY = room.y * roomScale - 15;

//   stroke(0);
//   strokeWeight(1);
//   line(roomLeft, arrowY, roomRight, arrowY);

//   line(roomLeft, arrowY, roomLeft + 5, arrowY - 4);
//   line(roomLeft, arrowY, roomLeft + 5, arrowY + 4);

//   line(roomRight, arrowY, roomRight - 5, arrowY - 4);
//   line(roomRight, arrowY, roomRight - 5, arrowY + 4);

//   noStroke();
//   fill(0);
//   textAlign(CENTER, CENTER);
//   textSize(12);
//   text(rightEdge - leftEdge + " ft",
//        (roomLeft + roomRight) / 2, arrowY - 10);
// }
// function displayCombinedLengthArrow(room) {

//   let connectedRooms = findConnectedLengthRooms(room);

//   let leftmostRoom = room;

//   for (let i = 0; i < connectedRooms.length; i++) {
//     if (connectedRooms[i].x < leftmostRoom.x) {
//       leftmostRoom = connectedRooms[i];
//     }
//   }

//   if (room !== leftmostRoom) {
//     return;
//   }

//   let topEdge = room.y;
//   let bottomEdge = room.y + room.h;

//   for (let i = 0; i < connectedRooms.length; i++) {
//     let currentRoom = connectedRooms[i];

//     topEdge = min(topEdge, currentRoom.y);
//     bottomEdge = max(bottomEdge, currentRoom.y + currentRoom.h);
//   }

//   let roomTop = topEdge * roomScale;
//   let roomBottom = bottomEdge * roomScale;

//   let arrowX = leftmostRoom.x * roomScale - 15;

//   stroke(0);
//   strokeWeight(1);
//   line(arrowX, roomTop, arrowX, roomBottom);

//   line(arrowX, roomTop, arrowX - 4, roomTop + 5);
//   line(arrowX, roomTop, arrowX + 4, roomTop + 5);

//   line(arrowX, roomBottom, arrowX - 4, roomBottom - 5);
//   line(arrowX, roomBottom, arrowX + 4, roomBottom - 5);

//   noStroke();
//   fill(0);
//   textAlign(CENTER, CENTER);

//   push();
//   translate(arrowX - 10, (roomTop + roomBottom) / 2);
//   rotate(-HALF_PI);
//   textSize(12);
//   text(bottomEdge - topEdge + " ft", 0, 0);
//   pop();
// }
