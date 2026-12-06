class floorPlan {
  //sets up the initial properties of the floorplan 
  constructor() {
    this.rooms = [];
    this.hallways = [];
  }

  //adds a room to the floorplan
  addRoom(newRoom) {
    //loops through all existing rooms
    for (let i = 0; i < this.rooms.length; i++) {
      //check if the rooms are overlapping 
      if (this.checkRoomOverlap(newRoom, this.rooms[i])) {
        return;
      }
    }
    //add the room into therooms array 
    this.rooms.push(newRoom);
  }

  //removes a room from the floorplan 
  removeRoom(room) {
    //finds the room in the array 
    let index = this.rooms.indexOf(room);
    //if the index is greater or equal to 0 (if the room exists in the array)l 
    if (index >= 0) {
      //remove it from the index 
      this.rooms.splice(index, 1);
    }
  }

  //displays the floorplan 
  display() {
    for (let i = 0; i < this.hallways.length; i++) {
  this.hallways[i].display();
}
    //loops through the rooms in the rooms array 
    for (let i = 0; i < this.rooms.length; i++) {
      //displays each of the rooms 
      this.rooms[i].display();
    }
    
  }

  //checks of the rooms overlap
  checkRoomOverlap(room1, room2) {
    //calculates the center of rooms 1 & 2 (from x)
    let centerX1 = room1.x + room1.w / 2;
    let centerX2 = room2.x + room2.w / 2;
     //calculates the center of rooms 1 & 2 (from y)
    let centerY1 = room1.y + room1.h / 2;
    let centerY2 = room2.y + room2.h / 2;
    //calculates the distance between these values (in absolute as it doesnt matter if they are - or +)
    let distanceX = abs(centerX1 - centerX2);
    let distanceY = abs(centerY1 - centerY2);

    //if the distance between the centers is less than the combined width and heights of the room (meaning they are overlapping) 
    if (
      distanceX < (room1.w + room2.w) / 2 &&
      distanceY < (room1.h + room2.h) / 2
    ) {
      //return that they overlap
      return true;
    }
    //otherwize, return that they do not 
    return false;
  }

  checkIfNewSizeRoomOverlaps(resizedRoom){
    for(let i = 0; i < this.rooms.length; i++){
      let otherRoom = this.rooms[i];

      if(otherRoom !== resizedRoom && this.checkRoomOverlap(resizedRoom, otherRoom)){
        return true; 
      }
    }
    return false; 
  }

  //lets 
  attractRoom(room1, room2) {
    let attractionDistance = 2;

    //checks room 1's right edge with room 2's left edge
    if (
      abs(room1.x + room1.w - room2.x) <= attractionDistance &&
      room1.y < room2.y + room2.h &&
      room1.y + room1.h > room2.y
    ) {
      room2.x = room1.x + room1.w;

      return true;
    }
    //checks room 2's right edge with room 1's left edge
    if (
      abs(room1.x - (room2.x + room2.w)) <= attractionDistance &&
      room1.y < room2.y + room2.h &&
      room1.y + room1.h > room2.y
    ) {
      room2.x = room1.x - room2.w;

      return true;
    }
    //checks room 2's top edge with room 1's bottom edge
    if (
      abs(room1.y + room1.h - room2.y) <= attractionDistance &&
      room1.x < room2.x + room2.w &&
      room1.x + room1.w > room2.x
    ) {
      room2.y = room1.y + room1.h;

      return true;
    }
    //checks room 2's bottom edge with room 1's top edge
    if (
      abs(room1.y - (room2.y + room2.h)) <= attractionDistance &&
      room1.x < room2.x + room2.w &&
      room1.x + room1.w > room2.x
    ) {
      room2.y = room1.y - room2.h;
      return true;
    }
    return false;
  }
  attractRoomToHallway(room, hallway) {
  let attractionDistance = 2;

  // Room's right edge to hallway's left edge
  if (
    abs(room.x + room.w - hallway.x) <= attractionDistance &&
    room.y < hallway.y + hallway.h &&
    room.y + room.h > hallway.y
  ) {
    room.x = hallway.x - room.w;
    return true;
  }

  // Room's left edge to hallway's right edge
  if (
    abs(room.x - (hallway.x + hallway.w)) <= attractionDistance &&
    room.y < hallway.y + hallway.h &&
    room.y + room.h > hallway.y
  ) {
    room.x = hallway.x + hallway.w;
    return true;
  }

  // Room's bottom edge to hallway's top edge
  if (
    abs(room.y + room.h - hallway.y) <= attractionDistance &&
    room.x < hallway.x + hallway.w &&
    room.x + room.w > hallway.x
  ) {
    room.y = hallway.y - room.h;
    return true;
  }

  // Room's top edge to hallway's bottom edge
  if (
    abs(room.y - (hallway.y + hallway.h)) <= attractionDistance &&
    room.x < hallway.x + hallway.w &&
    room.x + room.w > hallway.x
  ) {
    room.y = hallway.y + hallway.h;
    return true;
  }

  return false;
}
  attractHallway(hallway1, hallway2) {
  let attractionDistance = 2;

  // Right edge to left edge
  if (
    abs(hallway1.x + hallway1.w - hallway2.x) <= attractionDistance &&
    hallway1.y < hallway2.y + hallway2.h &&
    hallway1.y + hallway1.h > hallway2.y
  ) {
    hallway2.x = hallway1.x + hallway1.w;
    return true;
  }

  // Left edge to right edge
  if (
    abs(hallway1.x - (hallway2.x + hallway2.w)) <= attractionDistance &&
    hallway1.y < hallway2.y + hallway2.h &&
    hallway1.y + hallway1.h > hallway2.y
  ) {
    hallway2.x = hallway1.x - hallway2.w;
    return true;
  }

  // Bottom edge to top edge
  if (
    abs(hallway1.y + hallway1.h - hallway2.y) <= attractionDistance &&
    hallway1.x < hallway2.x + hallway2.w &&
    hallway1.x + hallway1.w > hallway2.x
  ) {
    hallway2.y = hallway1.y + hallway1.h;
    return true;
  }

  // Top edge to bottom edge
  if (
    abs(hallway1.y - (hallway2.y + hallway2.h)) <= attractionDistance &&
    hallway1.x < hallway2.x + hallway2.w &&
    hallway1.x + hallway1.w > hallway2.x
  ) {
    hallway2.y = hallway1.y - hallway2.h;
    return true;
  }

  return false;
}
//   checkSharedWall(room1, room2) {

//   // Check vertical overlap
//   let verticalOverlap =
//     room1.y < room2.y + room2.h &&
//     room1.y + room1.h > room2.y;

//   // Check horizontal overlap
//   let horizontalOverlap =
//     room1.x < room2.x + room2.w &&
//     room1.x + room1.w > room2.x;

//   if (room1.y + room1.h === room2.y && horizontalOverlap) {
//     return "bottom";
//   }

//   if (room1.y === room2.y + room2.h && horizontalOverlap) {
//     return "top";
//   }

//   if (room1.x + room1.w === room2.x && verticalOverlap) {
//     return "right";
//   }

//   if (room1.x === room2.x + room2.w && verticalOverlap) {
//     return "left";
//   }

//   return null;
// }
//   checkSharedWall(room1, room2) {

//   // Check vertical overlap
//   let verticalOverlap =
//     room1.y < room2.y + room2.h &&
//     room1.y + room1.h > room2.y;

//   // Check horizontal overlap
//   let horizontalOverlap =
//     room1.x < room2.x + room2.w &&
//     room1.x + room1.w > room2.x;

//   if (room1.y + room1.h === room2.y && horizontalOverlap) {
//     return "bottom";
//   }

//   if (room1.y === room2.y + room2.h && horizontalOverlap) {
//     return "top";
//   }

//   if (room1.x + room1.w === room2.x && verticalOverlap) {
//     return "right";
//   }

//   if (room1.x === room2.x + room2.w && verticalOverlap) {
//     return "left";
//   }

//   return null;
// }
//   addSharedDoor(room, door) {

//   for (let i = 0; i < this.rooms.length; i++) {

//     let otherRoom = this.rooms[i];

//     if (otherRoom === room) {
//       continue;
//     }

//     let sharedWall = this.checkSharedWall(room, otherRoom);

//     if (sharedWall === null) {
//       continue;
//     }

//     let matchingWall = null;
//     let matchingPosition = 0;

//     // Bottom wall connects to top wall
//     if (door.wall === "bottom" && sharedWall === "bottom") {
//       matchingWall = "top";
//       matchingPosition = room.x + door.position - otherRoom.x;
//     }

//     // Top wall connects to bottom wall
//     if (door.wall === "top" && sharedWall === "top") {
//       matchingWall = "bottom";
//       matchingPosition = room.x + door.position - otherRoom.x;
//     }

//     // Right wall connects to left wall
//     if (door.wall === "right" && sharedWall === "right") {
//       matchingWall = "left";
//       matchingPosition = room.y + door.position - otherRoom.y;
//     }

//     // Left wall connects to right wall
//     if (door.wall === "left" && sharedWall === "left") {
//       matchingWall = "right";
//       matchingPosition = room.y + door.position - otherRoom.y;
//     }

//     if (matchingWall !== null) {

//       let matchingDoor = new roomElements(
//         "door",
//         0, 0, 0, 0,
//         otherRoom,
//         matchingWall,
//         matchingPosition,
//         door.size
//       );

//       otherRoom.roomElements.push(matchingDoor);
//     }
//   }
// }
}
