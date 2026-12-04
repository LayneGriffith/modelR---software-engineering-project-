function displayGrid() {

  // Vertical lines
  for (let x = 0; x <= width; x += roomScale) {

    let footNumber = x / roomScale;

    if (footNumber % 10 === 0) {
      stroke(150);
      strokeWeight(1.5);
    } 
    else if (footNumber % 5 === 0) {
      stroke(180);
      strokeWeight(1);
    } 
    else {
      stroke(200);
      strokeWeight(0.7);
    }

    line(x, 0, x, height);
  }

  // Horizontal lines
  for (let y = 0; y <= height; y += roomScale) {

    let footNumber = y / roomScale;

    if (footNumber % 10 === 0) {
      stroke(150);
      strokeWeight(1.5);
    } 
    else if (footNumber % 5 === 0) {
      stroke(180);
      strokeWeight(1);
    } 
    else {
      stroke(200);
      strokeWeight(0.7);
    }

    line(0, y, width, y);
  }
}

// function displayRoomWidthArrow(room){
//    // Calculate the room's position and width in pixels
//   let roomLeft = room.x * roomScale;
//   let roomRight = (room.x + room.w) * roomScale;
//   let roomTop = room.y * roomScale;

//   // Position the arrow slightly above the room
//   let arrowY = roomTop - 15;

//   // Draw the measurement line
//   stroke(0);
//   strokeWeight(1);
//   line(roomLeft, arrowY, roomRight, arrowY);

//   // Draw the arrowheads
//   line(roomLeft, arrowY, roomLeft + 5, arrowY - 4);
//   line(roomLeft, arrowY, roomLeft + 5, arrowY + 4);

//   line(roomRight, arrowY, roomRight - 5, arrowY - 4);
//   line(roomRight, arrowY, roomRight - 5, arrowY + 4);

//   // Display the room width
//   noStroke();
//   fill(0);
//   textAlign(CENTER, CENTER);
//   textSize(12);
//   text(room.w + " ft", (roomLeft + roomRight) / 2, arrowY - 10);
// }
// function displayRoomLengthArrow(room) {

//   // Calculate the room's position and length in pixels
//   let roomTop = room.y * roomScale;
//   let roomBottom = (room.y + room.h) * roomScale;
//   let roomLeft = room.x * roomScale;

//   // Position the arrow slightly to the left of the room
//   let arrowX = roomLeft - 15;

//   // Draw the measurement line
//   stroke(0);
//   strokeWeight(1);
//   line(arrowX, roomTop, arrowX, roomBottom);

//   // Draw the arrowheads
//   line(arrowX, roomTop, arrowX - 4, roomTop + 5);
//   line(arrowX, roomTop, arrowX + 4, roomTop + 5);

//   line(arrowX, roomBottom, arrowX - 4, roomBottom - 5);
//   line(arrowX, roomBottom, arrowX + 4, roomBottom - 5);

//   // Display the room length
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

    

//     // Check if the rooms touch horizontally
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

//     // Check if the rooms are above or below each other
//     let touching =
//       abs(otherRoom.y - (room.y + room.h)) < 0.5 ||
//       abs((otherRoom.y + otherRoom.h) - room.y) < 0.5;

//     // Check if their horizontal edges overlap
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

// // Only draw the arrow once
// if (room !== topmostRoom) {
//   return;
// }


//   // Find the leftmost and rightmost edges
//   let leftEdge = room.x;
//   let rightEdge = room.x + room.w;

//   for (let i = 0; i < connectedRooms.length; i++) {
//     let currentRoom = connectedRooms[i];

//     leftEdge = min(leftEdge, currentRoom.x);
//     rightEdge = max(rightEdge, currentRoom.x + currentRoom.w);
//   }

//   // Convert measurements to pixels
//   let roomLeft = leftEdge * roomScale;
//   let roomRight = rightEdge * roomScale;
//   let arrowY = room.y * roomScale - 15;

//   // Draw the measurement line
//   stroke(0);
//   strokeWeight(1);
//   line(roomLeft, arrowY, roomRight, arrowY);

//   // Draw arrowheads
//   line(roomLeft, arrowY, roomLeft + 5, arrowY - 4);
//   line(roomLeft, arrowY, roomLeft + 5, arrowY + 4);

//   line(roomRight, arrowY, roomRight - 5, arrowY - 4);
//   line(roomRight, arrowY, roomRight - 5, arrowY + 4);

//   // Display combined width
//   noStroke();
//   fill(0);
//   textAlign(CENTER, CENTER);
//   textSize(12);
//   text(rightEdge - leftEdge + " ft",
//        (roomLeft + roomRight) / 2, arrowY - 10);
// }
// function displayCombinedLengthArrow(room) {

//   let connectedRooms = findConnectedLengthRooms(room);

//   // Find the leftmost room
//   let leftmostRoom = room;

//   for (let i = 0; i < connectedRooms.length; i++) {
//     if (connectedRooms[i].x < leftmostRoom.x) {
//       leftmostRoom = connectedRooms[i];
//     }
//   }

//   // Only draw the arrow once
//   if (room !== leftmostRoom) {
//     return;
//   }

//   // Find the topmost and bottommost edges
//   let topEdge = room.y;
//   let bottomEdge = room.y + room.h;

//   for (let i = 0; i < connectedRooms.length; i++) {
//     let currentRoom = connectedRooms[i];

//     topEdge = min(topEdge, currentRoom.y);
//     bottomEdge = max(bottomEdge, currentRoom.y + currentRoom.h);
//   }

//   // Convert measurements to pixels
//   let roomTop = topEdge * roomScale;
//   let roomBottom = bottomEdge * roomScale;

//   // Position the arrow to the left of the rooms
//   let arrowX = leftmostRoom.x * roomScale - 15;

//   // Draw the measurement line
//   stroke(0);
//   strokeWeight(1);
//   line(arrowX, roomTop, arrowX, roomBottom);

//   // Draw the arrowheads
//   line(arrowX, roomTop, arrowX - 4, roomTop + 5);
//   line(arrowX, roomTop, arrowX + 4, roomTop + 5);

//   line(arrowX, roomBottom, arrowX - 4, roomBottom - 5);
//   line(arrowX, roomBottom, arrowX + 4, roomBottom - 5);

//   // Display the combined length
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