let distFromCornerX;
let distFromCornerY;
let distFromFurnitureX;
let distFromFurnitureY;
let lastNonOverlappingX;
let lastNonOverlappingY;
let lastAcceptedFX; 
let lastAcceptedFY;
let selectedFurniture = null;
let selectedRoom = null;
let widthControl;
let lengthControl; 
let lastNonOverlappingHallwayX;
let lastNonOverlappingHallwayY;




function mousePressed() {
 print("MOUSE PRESSED");
print(removingDoor);
print(editingRoom);
// Right arrow
if (dist(mouseX, mouseY, width / 2 + 35, height - 30) < 25) {
  if (currentFloor < floors.length - 1) {
    currentFloor++;
    currentFloorPlan = floors[currentFloor];
    editingRoom = null;
    editingMode = false;
  }
  return;
}

// Left arrow
if (dist(mouseX, mouseY, width / 2 - 35, height - 30) < 25) {
  if (currentFloor > 0) {
    currentFloor--;
    currentFloorPlan = floors[currentFloor];
    editingRoom = null;
    editingMode = false;
  }
  return;
}
 // Check if the room trashcan was clicked
if (editingMode === true && editingRoom !== null) {
  let roomWidth = editingRoom.w * editingRoomScale;
  let roomHeight = editingRoom.h * editingRoomScale;

  let trashX = width / 2 + roomWidth / 2 - 30;
  let trashY = height / 2 - roomHeight / 2 + 30;

  if (
    mouseX >= trashX - 45 &&
    mouseX <= trashX + 45 &&
    mouseY >= trashY - 45 &&
    mouseY <= trashY + 45
  ) {
    currentFloorPlan.removeRoom(editingRoom);

    editingRoom = null;
    editingMode = false;
    selectedFurniture = null;

    return;
  }
}

  if (editingMode === true && editingRoom !== null){
      let roomLeftX = width / 2 - editingRoom.w * editingRoomScale / 2;
  let roomTopY = height / 2 - editingRoom.h * editingRoomScale / 2;
for (let i = 0; i < editingRoom.furniture.length; i++) {
    let whichFurniture = editingRoom.furniture[i];

    // Convert furniture position from feet to canvas pixels
    let furnitureX = roomLeftX + whichFurniture.x * editingRoomScale;
    let furnitureY = roomTopY + whichFurniture.y * editingRoomScale;

    if (
      mouseX >= furnitureX - whichFurniture.w * editingRoomScale / 2 &&
      mouseX <= furnitureX + whichFurniture.w * editingRoomScale / 2 &&
      mouseY >= furnitureY - whichFurniture.l * editingRoomScale / 2 &&
      mouseY <= furnitureY + whichFurniture.l * editingRoomScale / 2
    ) {
      selectedFurniture = whichFurniture;

      // Store the mouse offset in feet
      distFromFurnitureX = (mouseX - roomLeftX) / editingRoomScale - whichFurniture.x;
      distFromFurnitureY = (mouseY - roomTopY) / editingRoomScale - whichFurniture.y;

      return;
    }
  }

  
  }

// Check if a hallway was clicked
for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
  let whichHallway = currentFloorPlan.hallways[i];

  if (
    mouseX >= whichHallway.x * roomScale &&
    mouseX <= (whichHallway.x + whichHallway.w) * roomScale &&
    mouseY >= whichHallway.y * roomScale &&
    mouseY <= (whichHallway.y + whichHallway.h) * roomScale
  ) {
    selectedHallway = whichHallway;

    distFromHallwayX = mouseX / roomScale - whichHallway.x;
    distFromHallwayY = mouseY / roomScale - whichHallway.y;

    lastNonOverlappingHallwayX = selectedHallway.x;
lastNonOverlappingHallwayY = selectedHallway.y;
// Check if hallway overlaps a room
let hallwayIsOverlapping = false;

for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
  let otherRoom = currentFloorPlan.rooms[i];

  if (currentFloorPlan.checkRoomOverlap(selectedHallway, otherRoom)) {
    hallwayIsOverlapping = true;
    break;
  }
}

// Check if hallway overlaps another hallway
for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
  let otherHallway = currentFloorPlan.hallways[i];

  if (
    otherHallway !== selectedHallway &&
    currentFloorPlan.checkRoomOverlap(selectedHallway, otherHallway)
  ) {
    hallwayIsOverlapping = true;
    break;
  }
}

selectedHallway.isOverlapping = hallwayIsOverlapping;

// Save the position if there is no overlap
if (hallwayIsOverlapping === false) {
  lastNonOverlappingHallwayX = selectedHallway.x;
  lastNonOverlappingHallwayY = selectedHallway.y;
}
    return;
  }
}
  //loop through all rooms in the floorplan 
  for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
    //define the current room 
    let whichRoomPressed = currentFloorPlan.rooms[i];
    if (
      //check if the mouse is in the current room by comparing its position to the rooms position 
      mouseX >= whichRoomPressed.x * roomScale &&
      mouseX <= (whichRoomPressed.x + whichRoomPressed.w) * roomScale &&
      mouseY >= whichRoomPressed.y * roomScale &&
      mouseY <= (whichRoomPressed.y + whichRoomPressed.h) * roomScale
    ) {
      //define as the selected room which the mouse clicked within 
      selectedRoom = whichRoomPressed;
      //print("ROOM SELECTED");

      
      //calculate the distance the mouse is dragged from the orginal position of the room 
      distFromCornerX = mouseX / roomScale - whichRoomPressed.x;
      distFromCornerY = mouseY / roomScale - whichRoomPressed.y;

      //set the current position as the last accepted position of the current room (as they are not allowed to overlap). So, if the rooms overlap, they will go back to this position as we know it is accepted
      lastNonOverlappingX = selectedRoom.x;
      lastNonOverlappingY = selectedRoom.y;

      //break the loop 
      break;
    }
  }
   selectedHallway = null;
  

  if (removingDoor === true && editingRoom !== null) {
   


  let roomLeft = width / 2 - editingRoom.w * editingRoomScale / 2;
  let roomTop = height / 2 - editingRoom.h * editingRoomScale / 2;

  for (let i = 0; i < editingRoom.roomElements.length; i++) {
    let whichDoor = editingRoom.roomElements[i];
    

    if (whichDoor.type !== "Door") {
      continue;
    }

    let doorX;
    let doorY;
   

    if (whichDoor.wall === "top" || whichDoor.wall === "bottom") {
      doorX = roomLeft + (whichDoor.position + whichDoor.size / 2) * editingRoomScale;
      doorY = whichDoor.wall === "top" ? roomTop : roomTop + editingRoom.h * editingRoomScale;
    } else {
      doorX = whichDoor.wall === "left" ? roomLeft : roomLeft + editingRoom.w * editingRoomScale;
      doorY = roomTop + (whichDoor.position + whichDoor.size / 2) * editingRoomScale;
    }

    if (dist(mouseX, mouseY, doorX, doorY) < 25) {
      editingRoom.roomElements.splice(i, 1);
      removingDoor = false;
      return;
    }
  }

  return;
}
  if (placingDoor === true && editingRoom !== null) {
  let roomLeft = width / 2 - (editingRoom.w * editingRoomScale) / 2;
  let roomRight = width / 2 + (editingRoom.w * editingRoomScale) / 2;
  let roomTop = height / 2 - (editingRoom.h * editingRoomScale) / 2;
  let roomBottom = height / 2 + (editingRoom.h * editingRoomScale) / 2;

  let wall = params.doorWall;
let doorPosition;

if (wall === "top" || wall === "bottom") {
  doorPosition = (mouseX - roomLeft) / editingRoomScale;
} else {
  doorPosition = (mouseY - roomTop) / editingRoomScale;
}
let nearWall = false;

if (wall === "top" && abs(mouseY - roomTop) < 15) {
  nearWall = true;
}

if (wall === "bottom" && abs(mouseY - roomBottom) < 15) {
  nearWall = true;
}

if (wall === "left" && abs(mouseX - roomLeft) < 15) {
  nearWall = true;
}

if (wall === "right" && abs(mouseX - roomRight) < 15) {
  nearWall = true;
}
    print(nearWall);
print(wall);
print(doorPosition);
    let doorFits = true;

// Check that the door fits along the selected wall
if (doorPosition < 0 || doorPosition + params.doorSize > 
    (wall === "top" || wall === "bottom" ? editingRoom.w : editingRoom.h)) {
  doorFits = false;
}
    if (nearWall === true && doorFits === true) {
  let newDoor = new roomElements(
  "Door",
  0,
  0,
  0,
  0,
  editingRoom,
  wall,
  doorPosition,
  params.doorSize
);
      editingRoom.roomElements.push(newDoor);
      //currentFloorPlan.addSharedDoor(editingRoom, newDoor);
print(editingRoom.roomElements);
print(editingRoom.roomElements.length);
 

  placingDoor = false;
}
  return;
}
}
 
function mouseDragged() {
  //if an object is selected 
  if (selectedFurniture !== null) {
    let roomLeftX = width / 2 - editingRoom.w * editingRoomScale / 2;
  let roomTopY = height / 2 - editingRoom.h * editingRoomScale / 2;
    // set the position of the furniture to the distance that the mouse has moved from the furniture 
    lastAcceptedFX = selectedFurniture.x; 
    lastAcceptedFY = selectedFurniture.y; 
    
    selectedFurniture.x = (mouseX - roomLeftX) / editingRoomScale - distFromFurnitureX;
selectedFurniture.y = (mouseY - roomTopY) / editingRoomScale - distFromFurnitureY;

  //checks if the furniture it outside of the room
    let isOutsideRoomX = 
      selectedFurniture.x - selectedFurniture.w / 2 < 0 || selectedFurniture.x + selectedFurniture.w/ 2 > editingRoom.w; 

    let isOutsideRoomY = selectedFurniture.y - selectedFurniture.l / 2 < 0 || selectedFurniture.y + selectedFurniture.l / 2 > editingRoom.h; 
    
    //if it is outside, return it to its last accepted position 
    if(isOutsideRoomX){
      selectedFurniture.x = lastAcceptedFX;  
    }
    if(isOutsideRoomY){
    selectedFurniture.y = lastAcceptedFY;
    }

    let furnitureIsOverlapping = false; 

    for(let i = 0; i < editingRoom.furniture.length; i ++){
      let otherFurniture = editingRoom.furniture[i];

      if(otherFurniture !== selectedFurniture && editingRoom.checkFurnitureOverlap(selectedFurniture, otherFurniture)){
        furnitureIsOverlapping = true; 
        break; 
      }
    }

    selectedFurniture.isOverlapping = furnitureIsOverlapping;
    if(furnitureIsOverlapping === false){
      selectedFurniture.lastNonOverlappingFX = selectedFurniture.x; 
      selectedFurniture.lastNonOverlappingFY = selectedFurniture.y; 
    }
    
    return; 
    }
  // If a hallway is selected
if (selectedHallway !== null) {
  selectedHallway.x = mouseX / roomScale - distFromHallwayX;
  selectedHallway.y = mouseY / roomScale - distFromHallwayY;

  // Snap hallway to rooms
  for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
    let nearbyRoom = currentFloorPlan.rooms[i];

    currentFloorPlan.attractRoom(nearbyRoom, selectedHallway);
  }

  // Snap hallway to other hallways
  for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
    let nearbyHallway = currentFloorPlan.hallways[i];

    if (nearbyHallway !== selectedHallway) {
      currentFloorPlan.attractHallway(nearbyHallway, selectedHallway);
    }
  }

  // Check for overlap
  let hallwayIsOverlapping = false;

  for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
    let otherRoom = currentFloorPlan.rooms[i];

    if (currentFloorPlan.checkRoomOverlap(selectedHallway, otherRoom)) {
      hallwayIsOverlapping = true;
      break;
    }
  }

  for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
    let otherHallway = currentFloorPlan.hallways[i];

    if (
      otherHallway !== selectedHallway &&
      currentFloorPlan.checkRoomOverlap(selectedHallway, otherHallway)
    ) {
      hallwayIsOverlapping = true;
      break;
    }
  }

  selectedHallway.isOverlapping = hallwayIsOverlapping;

  if (hallwayIsOverlapping === false) {
    lastNonOverlappingHallwayX = selectedHallway.x;
    lastNonOverlappingHallwayY = selectedHallway.y;
  }

  return;
}
    
  //if a room is selected 
  if (selectedRoom !== null) {
    //set the position of the room to the that the mouse has moved from the room (the position is first divided by the roomScale to account for the change in squarefootage later)
    
    selectedRoom.x = mouseX / roomScale - distFromCornerX;
    selectedRoom.y = mouseY / roomScale - distFromCornerY;
    //the rooms are not overlapping 
    let overlapping = false;

    //loop through all rooms in the current floorplan 
    for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
      //define the current room as the room attracted to another 
      let attractedRoom = currentFloorPlan.rooms[i];
      //if the attracted room is not the selected room, call the attractedRoom function to snap the two rooms together when within the attraction distance 
      if (attractedRoom !== selectedRoom) {
        currentFloorPlan.attractRoom(attractedRoom, selectedRoom);
      }
    // if the attracted room is not the selected room, and the two rooms are overlapping, tell the computer they are overlapping and break the loop 
      if (attractedRoom !== selectedRoom && currentFloorPlan.checkRoomOverlap(selectedRoom, attractedRoom)
      ) {
        overlapping = true;
        break;
      }
    }

    //set the isOverlapping boolean values equal to the previously defined overlapping boolean 
    selectedRoom.isOverlapping = overlapping;

    //if they are not overlapping, set the last accepted coordinates to the current coordinates, as they are accepted as well
    if (overlapping === false) {
      lastNonOverlappingX = selectedRoom.x;
      lastNonOverlappingY = selectedRoom.y;
    }
  }
}


function mouseReleased() {
  //if there is a selected furniture
  if (selectedFurniture !== null) {
    if(editingRoom !== null){
      let roomWidth = editingRoom.w * editingRoomScale; 
      let roomHeight = editingRoom.h * editingRoomScale; 

      let trashX = width/2 + roomWidth /2 - 30; 
      let trashY = height/2 - roomHeight / 2 + 30;

     

      if(mouseX >= trashX - 45 && mouseX <= trashX + 45 && mouseY >= trashY - 45 && mouseY <= trashY + 45){
        let index = editingRoom.furniture.indexOf(selectedFurniture);

        if(index !== -1){
          editingRoom.furniture.splice(index, 1); 
        }
        selectedFurniture = null; 
        return; 
      }
    }
    //there is no longer a selected furniture once the mouse is relased 
    if(selectedFurniture.isOverlapping === true){
      selectedFurniture.x = selectedFurniture.lastNonOverlappingFX;
      selectedFurniture.y = selectedFurniture.lastNonOverlappingFY;
    }
    selectedFurniture.isOverlapping = false; 
    selectedFurniture = null;
    return;
  }
  // If a hallway is selected
if (selectedHallway !== null) {
  if (selectedHallway.isOverlapping === true) {
    selectedHallway.x = lastNonOverlappingHallwayX;
    selectedHallway.y = lastNonOverlappingHallwayY;
  }

  selectedHallway.isOverlapping = false;
  selectedHallway = null;
  return;
}
  //if a room has been selected but it is overlapping with another room
  if (selectedRoom !== null) {
    if (selectedRoom.isOverlapping === true) {
      //set the current position equal to the previously accepted position 
      selectedRoom.x = lastNonOverlappingX;
      selectedRoom.y = lastNonOverlappingY;
    }
    //the rooms are no longer overlapping and there is no longer a selected room once the mouse is released 
    selectedRoom.isOverlapping = false;
    selectedRoom = null;
  }
}

function doubleClicked() {
  if(editingMode === true){
    editingMode = false; 
    editingRoom = null;
    return; 
  }
  
  //loop through the rooms in the current floorplan 
  for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
    //define the current room 
    let whichRoomDoubleClicked = currentFloorPlan.rooms[i];
//check which room is being double clicked by comparing the position of the mouse to the position of the room. Values are multiplied by the room scale to take the changing squarefootage into consideration 
    if (mouseX >= whichRoomDoubleClicked.x * roomScale &&
      mouseX <= (whichRoomDoubleClicked.x + whichRoomDoubleClicked.w) * roomScale && mouseY >= whichRoomDoubleClicked.y * roomScale &&
      mouseY <=  (whichRoomDoubleClicked.y + whichRoomDoubleClicked.h) * roomScale
    ) {
      //define the room that is being edited 
      editingRoom = whichRoomDoubleClicked;
      //turn on editing mode
      editingMode = true;
      params.roomWidth = editingRoom.w;
      params.roomLength = editingRoom.h;
      widthControl.updateDisplay();
      lengthControl.updateDisplay();
      //break the loop once a room has been found, as editing mode can only be on for one room at a time 
      break;
    }
  }
}

function keyPressed() {
  if ((key === "r" || key === "R") && selectedFurniture !== null) {
    selectedFurniture.rotateItem();
  }
}

  


function deleteSelectedFurniture(){
  if (selectedFurniture !== null && editingRoom !== null){
    let index = editingRoom.furniture.indexOf(selectedFurniture);

    if(index !== -1){
      editingRoom.furniture.splice(index, 1); 
    }
    selectedFurniture = null; 
  }
}