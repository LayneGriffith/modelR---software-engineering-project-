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
 
function mousePressed() {

 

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

  return;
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
    //there is no longer a selected furniture once the mouse is relased 
    if(selectedFurniture.isOverlapping === true){
      selectedFurniture.x = selectedFurniture.lastNonOverlappingFX;
      selectedFurniture.y = selectedFurniture.lastNonOverlappingFY;
    }
    selectedFurniture.isOverlapping = false; 
    selectedFurniture = null;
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