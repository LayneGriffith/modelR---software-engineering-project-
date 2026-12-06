"use strict";

//creates a new floorPlan class
class floorPlan {
  //sets up the initial properties of the floorplan
  constructor() {
    //adds an array of rooms and an array of hallways, allowing us to store the rooms and hallways of a specific room later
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
    //if the index is greater or equal to 0 (if the room exists in the array)
    if (index >= 0) {
      //remove it from the index
      this.rooms.splice(index, 1);
    }
  }

  //displays the floorplan
  display() {
    //loops through all hallways
    for (let i = 0; i < this.hallways.length; i++) {
      //displays each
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

  //checked if a room that has been resized overlaps with other rooms
  checkIfNewSizeRoomOverlaps(resizedRoom) {
    //loops through all rooms in the current floorplan to check if any overlaps
    for (let i = 0; i < this.rooms.length; i++) {
      //sets other room equal to the current room in the array
      let otherRoom = this.rooms[i];

      //if the otherroom is not the same as the room that was resized and if they overlap
      if (
        otherRoom !== resizedRoom &&
        this.checkRoomOverlap(resizedRoom, otherRoom)
      ) {
        //if they do, return true
        return true;
      }
    }
    //if they dont, return fals e
    return false;
  }

  //lets rooms snap together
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
    //if they are not within attraction distance, nothing happens
    return false;
  }
  //lets rooms be attracted to hallways as well
  attractRoomToHallway(room, hallway) {
    let attractionDistance = 2;

    //all calculations are done in absolute values because it does not matter if it is -/+ (why? because it just depends on if they are left/right or up/down from eachother to determine the sign)
    // checks the rooms right egde with the hallways left edge
    if (
      abs(room.x + room.w - hallway.x) <= attractionDistance &&
      room.y < hallway.y + hallway.h &&
      room.y + room.h > hallway.y
    ) {
      room.x = hallway.x - room.w;
      return true;
    }

    // checks the rooms left edge with the hallways right edge
    if (
      abs(room.x - (hallway.x + hallway.w)) <= attractionDistance &&
      room.y < hallway.y + hallway.h &&
      room.y + room.h > hallway.y
    ) {
      room.x = hallway.x + hallway.w;
      return true;
    }

    // checks the rooms bottom edge with the hallways top edge
    if (
      abs(room.y + room.h - hallway.y) <= attractionDistance &&
      room.x < hallway.x + hallway.w &&
      room.x + room.w > hallway.x
    ) {
      room.y = hallway.y - room.h;
      return true;
    }

    // checks the rooms top edge with the hallways bottom edge
    if (
      abs(room.y - (hallway.y + hallway.h)) <= attractionDistance &&
      room.x < hallway.x + hallway.w &&
      room.x + room.w > hallway.x
    ) {
      room.y = hallway.y + hallway.h;
      return true;
    }
    //if none match, return false
    return false;
  }
  //allows hallways to be attracted to one another
  attractHallway(hallway1, hallway2) {
    //defines the distance they must be within to attract
    let attractionDistance = 2;

    // checks 1s right edge with 2s left edge
    if (
      abs(hallway1.x + hallway1.w - hallway2.x) <= attractionDistance &&
      hallway1.y < hallway2.y + hallway2.h &&
      hallway1.y + hallway1.h > hallway2.y
    ) {
      hallway2.x = hallway1.x + hallway1.w;
      return true;
    }

    // checks 1s left edge with 2s right edge
    if (
      abs(hallway1.x - (hallway2.x + hallway2.w)) <= attractionDistance &&
      hallway1.y < hallway2.y + hallway2.h &&
      hallway1.y + hallway1.h > hallway2.y
    ) {
      hallway2.x = hallway1.x - hallway2.w;
      return true;
    }

    // checks 1s bottom edge witgh 2 top edge
    if (
      abs(hallway1.y + hallway1.h - hallway2.y) <= attractionDistance &&
      hallway1.x < hallway2.x + hallway2.w &&
      hallway1.x + hallway1.w > hallway2.x
    ) {
      hallway2.y = hallway1.y + hallway1.h;
      return true;
    }

    // checks 1s top edge with 2s bottom edge
    if (
      abs(hallway1.y - (hallway2.y + hallway2.h)) <= attractionDistance &&
      hallway1.x < hallway2.x + hallway2.w &&
      hallway1.x + hallway1.w > hallway2.x
    ) {
      hallway2.y = hallway1.y - hallway2.h;
      return true;
    }
    //if none are true, return false
    return false;
  }
}
