"use strict"
//everything in here handles how the user interacts with the program!!

//detects what is pressed
function mousePressed() {
  //all code uses absoulte values AGAIN because it does matter -/+
  //checks if the information button was clicked by compairing its position to the position of the mouse
  if (abs(mouseX - (width - 30)) < 20 && abs(mouseY - 30) < 15) {
    //when showHelp is true, makes it false. This is so that when you click on the help button, it changes the value to false so that you can close the menu after.
    showHelp = !showHelp;
    //stops checking for clicks
    return;
  }

  //checks if the closing button is clicked
  //if the menu is showing (true) and the mouse is within the button
  if (
    showHelp === true &&
    abs(mouseX - (width / 2 + 220)) < 15 &&
    abs(mouseY - (height / 2 - 300)) < 11
  ) {
    //close the menu
    showHelp = false;
    //stop checking
    return;
  }

  // checks if the right arrow (button for switching floors) is pressed
  //checks if its within the buttons radius
  if (dist(mouseX, mouseY, width / 2 + 220, height / 2 - 300) < 25) {
    //makes sure there is at least another floor to the right in the array to switch floors
    if (currentFloor < floors.length - 1) {
      //increase the current floor index to move to the next floor
      currentFloor++;
      //updates the currentfloorplan to display the new floor
      currentFloorPlan = floors[currentFloor];
      //exits editing mode when switching floors
      editingRoom = null;
      editingMode = false;
    }
    return;
  }

  // checks if the left arrow buttonwas pressed
  if (dist(mouseX, mouseY, width / 2 - 35, height - 30) < 25) {
    //checks if there is a previous floor
    if (currentFloor > 0) {
      //decreases the current index to move to the previous floor
      currentFloor--;
      //updates the floorplan to display the current floor
      currentFloorPlan = floors[currentFloor];
      //exits editing mode when switching floors
      editingRoom = null;
      editingMode = false;
    }
    return;
  }

  // checks if editing room is on and a room is being edited
  if (editingMode === true && editingRoom !== null) {
    //changes the rooms dimensions in feel to pixels by multiplying then by the room scale
    let roomWidth = editingRoom.w * editingRoomScale;
    let roomHeight = editingRoom.h * editingRoomScale;

    //calculates the trash cans position (uses the rooms vals so that its relative to the room and moves with the room when the rooms vals are changed)
    let trashX = width / 2 + roomWidth / 2 - 30;
    let trashY = height / 2 - roomHeight / 2 + 30;

    //compairs the mouses placement to the accepted area around the trashcan to see if a user clicks there
    if (
      mouseX >= trashX - 45 &&
      mouseX <= trashX + 45 &&
      mouseY >= trashY - 45 &&
      mouseY <= trashY + 45
    ) {
      //if they did, remove the room from the current floorplan
      currentFloorPlan.removeRoom(editingRoom);
      //turn off editing mode ( because the room doesnt exist anymore)
      editingRoom = null;
      editingMode = false;
      //also delete all furniture because furniture cant exist in a non-existant room
      selectedFurniture = null;

      return;
    }
  }
  //checks if editing mode is on and if a room is being edited
  if (editingMode === true && editingRoom !== null) {
    //calculates the top and left corner of the room (in pixels)
    let roomLeftX = width / 2 - (editingRoom.w * editingRoomScale) / 2;
    let roomTopY = height / 2 - (editingRoom.h * editingRoomScale) / 2;

    //loops through all furniture in the room
    for (let i = 0; i < editingRoom.furniture.length; i++) {
      //sets which furniture equal to the current furniture in the array
      let whichFurniture = editingRoom.furniture[i];

      //calculates the furnitures position from feet into pixels (uses the rooms top left corner as a reference point)
      let furnitureX = roomLeftX + whichFurniture.x * editingRoomScale;
      let furnitureY = roomTopY + whichFurniture.y * editingRoomScale;

      //compairs the mouses poistion to the furniture by testing if its in the furnitures shape
      if (
        mouseX >= furnitureX - (whichFurniture.w * editingRoomScale) / 2 &&
        mouseX <= furnitureX + (whichFurniture.w * editingRoomScale) / 2 &&
        mouseY >= furnitureY - (whichFurniture.l * editingRoomScale) / 2 &&
        mouseY <= furnitureY + (whichFurniture.l * editingRoomScale) / 2
      ) {
        //sets the clicked furniture to selected furniture so we know which furniture to move in the future
        selectedFurniture = whichFurniture;

        //calculates the center of the furnitures distance from the mouse in feet, making the movement look smoother for mousedragged
        distFromFurnitureX =
          (mouseX - roomLeftX) / editingRoomScale - whichFurniture.x;
        distFromFurnitureY =
          (mouseY - roomTopY) / editingRoomScale - whichFurniture.y;

        return;
      }
    }
  }

  // loop through all hallways in the current floor plan
  for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
    //sets which hallway to the current hallway being checked
    let whichHallway = currentFloorPlan.hallways[i];

    //compairs the mouses position to the hallways by testing if its in the hallways boundaries in pizels
    if (
      mouseX >= whichHallway.x * roomScale &&
      mouseX <= (whichHallway.x + whichHallway.w) * roomScale &&
      mouseY >= whichHallway.y * roomScale &&
      mouseY <= (whichHallway.y + whichHallway.h) * roomScale
    ) {
      //sets the selected hallway as the hallway that was clicked
      selectedHallway = whichHallway;

      //calculates the center of the hallways distance from the mouse in feet
      distFromHallwayX = mouseX / roomScale - whichHallway.x;
      distFromHallwayY = mouseY / roomScale - whichHallway.y;

      //stores the current position as the last non overlapping poistion, so that when it is overlapping we can go back to these coordinates
      lastNonOverlappingHallwayX = selectedHallway.x;
      lastNonOverlappingHallwayY = selectedHallway.y;

      // set the hallway overlapping as false until a collision is detected
      let hallwayIsOverlapping = false;

      for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
        let otherRoom = currentFloorPlan.rooms[i];

        //check whether the clicked hallway overlaps with any rooms in the floorplan
        if (currentFloorPlan.checkRoomOverlap(selectedHallway, otherRoom)) {
          //if it is, set it as true
          hallwayIsOverlapping = true;
          //stop checking rooms because one has already been found
          break;
        }
      }

      // loop through all other hallways in the floor plan
      for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
        //sets the other hallway as the current hallway being checked
        let otherHallway = currentFloorPlan.hallways[i];

        //if the otherhallway and the selected hallway are not the same hallway and they are overlapping
        if (
          otherHallway !== selectedHallway &&
          currentFloorPlan.checkRoomOverlap(selectedHallway, otherHallway)
        ) {
          //set that they are overlaping
          hallwayIsOverlapping = true;
          //break the loop since collision already found
          break;
        }
      }

      //set the property of hallways is overlapping equal to that of hallway is overlapping (true = true...) this updates the property to be stores for later
      selectedHallway.isOverlapping = hallwayIsOverlapping;

      // if there is no overlap, save these values as the last not overlapping values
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
  //clear selected hallway because one isnt being selected
  selectedHallway = null;

  //if removing door is true and a room is being edited
  if (removingDoor === true && editingRoom !== null) {
    //calculate the top left corner of the room in pixels
    let roomLeft = width / 2 - (editingRoom.w * editingRoomScale) / 2;
    let roomTop = height / 2 - (editingRoom.h * editingRoomScale) / 2;

    //loop through all room elements in the room being edited
    for (let i = 0; i < editingRoom.roomElements.length; i++) {
      //sets which door to the current element being checked
      let whichDoor = editingRoom.roomElements[i];

      //if it is a door (since hallways are also a room element we need to check)
      if (whichDoor.type !== "Door") {
        //keep going
        continue;
      }

      //variables to store the doors x and y, since these are not input but rather selected with the mouse when the door is created
      let doorX;
      let doorY;

      /// Check if the door is on the top or bottom wall (horizontal) we do it this way because the y would be constant
      if (whichDoor.wall === "top" || whichDoor.wall === "bottom") {
        // calculates the horizontal position of the door
        doorX =
          roomLeft +
          (whichDoor.position + whichDoor.size / 2) * editingRoomScale;

        //checks if the door is on the top wall
        if (whichDoor.wall === "top") {
          //set the y as the top val
          doorY = roomTop;
        }

        //checks if the door is on the bottom wall
        else if (whichDoor.wall === "bottom") {
          //set the y as the bottom va,
          doorY = roomTop + editingRoom.h * editingRoomScale;
        }
      }

      // checks if the door is on the left or right wall (vertical) to see if x is constant
      else if (whichDoor.wall === "left" || whichDoor.wall === "right") {
        // calculates the y position
        doorY =
          roomTop +
          (whichDoor.position + whichDoor.size / 2) * editingRoomScale;

        // checks if the door is on the left wall
        if (whichDoor.wall === "left") {
          //if it is, set the x val to the left wall
          doorX = roomLeft;
        }

        // checks if the door is on the right wall
        else if (whichDoor.wall === "right") {
          //set the x val to the right wall
          doorX = roomLeft + editingRoom.w * editingRoomScale;
        }
      }
      //compairs the doors location to the mouses location, if it is close enough (give some wiggle room)
      if (dist(mouseX, mouseY, doorX, doorY) < 25) {
        //remove the door
        editingRoom.roomElements.splice(i, 1);
        //set removingit to false because its done
        removingDoor = false;
        return;
      }
    }

    return;
  }
  //checks if user is trying to place door and if a room is being edited
  if (placingDoor === true && editingRoom !== null) {
    //calculates the edges of the selected room in pixels
    let roomLeft = width / 2 - (editingRoom.w * editingRoomScale) / 2;
    let roomRight = width / 2 + (editingRoom.w * editingRoomScale) / 2;
    let roomTop = height / 2 - (editingRoom.h * editingRoomScale) / 2;
    let roomBottom = height / 2 + (editingRoom.h * editingRoomScale) / 2;

    //get the wall position that the user selected in the GUI
    let wall = params.doorWall;
    //initialize variable to store the doors position
    let doorPosition;

    //if the wall is top/bottom (horizontal)
    if (wall === "top" || wall === "bottom") {
      //set the doors position to its x because y is constant
      doorPosition = (mouseX - roomLeft) / editingRoomScale;
    }

    //if the wall is left/right (vertical)
    else if (wall === "left" || wall === "right") {
      //set the doors position to its y because x is constant
      doorPosition = (mouseY - roomTop) / editingRoomScale;
    }
    //set up a variable to check if the click is near enough to the selected wall and set it to fale
    let nearWall = false;
    //compairs the mouses position to the selected wall position and gives 15 pixels of wiggle room
    if (wall === "top" && abs(mouseY - roomTop) < 15) {
      //set near wall to true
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
    //assume the door fits (isnt in the corner or something)
    let doorFits = true;

    // check that the door fits on the top or bottom walls
    if (wall === "top" || wall === "bottom") {
      //if its less than 0 (left of) or greater (the position + size) than the editing room (right of)
      if (doorPosition < 0 || doorPosition + params.doorSize > editingRoom.w) {
        //the door doesnot fit
        doorFits = false;
      }
    } //does the same as the previous
    else if (wall === "left" || wall === "right") {
      if (doorPosition < 0 || doorPosition + params.doorSize > editingRoom.h) {
        doorFits = false;
      }
    }
    //if the mouse is near the selected wall and the door fits
    if (nearWall === true && doorFits === true) {
      //create a door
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
      //add the new door to th room elements array
      editingRoom.roomElements.push(newDoor);

      //reset placing as false
      placingDoor = false;
    }
    return;
  }
}

function mouseDragged() {
  //if an object is selected
  if (selectedFurniture !== null) {
    //calculate the tp left corner of the editing room in pixels
    let roomLeftX = width / 2 - (editingRoom.w * editingRoomScale) / 2;
    let roomTopY = height / 2 - (editingRoom.h * editingRoomScale) / 2;
    //set the current x and y as the last accepted x and y for when we move it
    lastAcceptedFX = selectedFurniture.x;
    lastAcceptedFY = selectedFurniture.y;

    //update the furinitures position based on the mouse position ( subtract the distance from furniture to make movement smoother)
    selectedFurniture.x =
      (mouseX - roomLeftX) / editingRoomScale - distFromFurnitureX;
    selectedFurniture.y =
      (mouseY - roomTopY) / editingRoomScale - distFromFurnitureY;

    //checks if the furniture it outside of the room
    let isOutsideRoomX =
      selectedFurniture.x - selectedFurniture.w / 2 < 0 ||
      selectedFurniture.x + selectedFurniture.w / 2 > editingRoom.w;

    let isOutsideRoomY =
      selectedFurniture.y - selectedFurniture.l / 2 < 0 ||
      selectedFurniture.y + selectedFurniture.l / 2 > editingRoom.h;

    //if it is outside, return it to its last accepted position
    if (isOutsideRoomX) {
      selectedFurniture.x = lastAcceptedFX;
    }
    if (isOutsideRoomY) {
      selectedFurniture.y = lastAcceptedFY;
    }
    //initialize and set overlapping to false
    let furnitureIsOverlapping = false;
    //loop through all furniture in the editing rooms furniture array
    for (let i = 0; i < editingRoom.furniture.length; i++) {
      //define other furniture as the current furniture we are checking
      let otherFurniture = editingRoom.furniture[i];

      //if other furityre and the selected furniture are not the same furniture and they are overlaping
      if (
        otherFurniture !== selectedFurniture &&
        editingRoom.checkFurnitureOverlap(selectedFurniture, otherFurniture)
      ) {
        //set overlapping to true and stop the check since we found a collision
        furnitureIsOverlapping = true;
        break;
      }
    }
    //set the isOverlapping property as the same vals as the furnitureIsOverlapping to update later
    selectedFurniture.isOverlapping = furnitureIsOverlapping;
    //if the furniture is not overlapping
    if (furnitureIsOverlapping === false) {
      //set the current x and y as the last accepted x and y
      selectedFurniture.lastNonOverlappingFX = selectedFurniture.x;
      selectedFurniture.lastNonOverlappingFY = selectedFurniture.y;
    }

    return;
  }
  // checks if a hallway is selected
  if (selectedHallway !== null) {
    //sets the hallways position as the mouses current position (subtracting the distance to avoid smooth dragging)
    selectedHallway.x = mouseX / roomScale - distFromHallwayX;
    selectedHallway.y = mouseY / roomScale - distFromHallwayY;

    // goes through all rooms in the floorplan
    for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
      //sets nearbyroom as the current room we are looking at
      let nearbyRoom = currentFloorPlan.rooms[i];
      //attract the rooms together
      currentFloorPlan.attractRoom(nearbyRoom, selectedHallway);
    }

    // goes through all hallways in the floorplan
    for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
      //sets nearbyhallway as the current hallway we are looking at
      let nearbyHallway = currentFloorPlan.hallways[i];

      //if the hallways are not the same hallway
      if (nearbyHallway !== selectedHallway) {
        //attract the hallways together
        currentFloorPlan.attractHallway(nearbyHallway, selectedHallway);
      }
    }

    // // initialize and set hallway overlapping to false
    let hallwayIsOverlapping = false;

    //check all the rooms in the floorplan
    for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
      //set other room as the current room checking
      let otherRoom = currentFloorPlan.rooms[i];
      //if a hallway and a room are overlapping
      if (currentFloorPlan.checkRoomOverlap(selectedHallway, otherRoom)) {
        //set overlapping to true and stop since a collision was detected
        hallwayIsOverlapping = true;
        break;
      }
    }

    //go through all hallways in the floorplan
    for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
      //set other hallway as the current hallway we look at
      let otherHallway = currentFloorPlan.hallways[i];
      //if the other hallway is not the selected hallway and the hallways are overlapping
      if (
        otherHallway !== selectedHallway &&
        currentFloorPlan.checkRoomOverlap(selectedHallway, otherHallway)
      ) {
        //set overlapping to true and stop because a collision was found
        hallwayIsOverlapping = true;
        break;
      }
    }
    //set the is overlapping value to the HalwayisOverlapping value to update it for later
    selectedHallway.isOverlapping = hallwayIsOverlapping;

    //if it is not overlapping
    if (hallwayIsOverlapping === false) {
      //store the current x and y values as the last accepted ones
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
      if (
        attractedRoom !== selectedRoom &&
        currentFloorPlan.checkRoomOverlap(selectedRoom, attractedRoom)
      ) {
        overlapping = true;
        break;
      }
    }

    //set the isOverlapping boolean values equal to the previously defined overlapping boolean
    selectedRoom.isOverlapping = overlapping;
    // Snap room to hallways
    for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
      let nearbyHallway = currentFloorPlan.hallways[i];

      currentFloorPlan.attractRoom(nearbyHallway, selectedRoom);

      // Check if the room overlaps the hallway
      if (currentFloorPlan.checkRoomOverlap(selectedRoom, nearbyHallway)) {
        overlapping = true;
        break;
      }
    }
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
    //if a room is being edited
    if (editingRoom !== null) {
      //calculate the rooms w and h in pixels
      let roomWidth = editingRoom.w * editingRoomScale;
      let roomHeight = editingRoom.h * editingRoomScale;

      //calculate the trashcans position in the room (usuing the rooms values to make it relative to the room)
      let trashX = width / 2 + roomWidth / 2 - 30;
      let trashY = height / 2 - roomHeight / 2 + 30;

      //compair the mouse position to the trashcans clickable area
      if (
        mouseX >= trashX - 45 &&
        mouseX <= trashX + 45 &&
        mouseY >= trashY - 45 &&
        mouseY <= trashY + 45
      ) {
        //look for the index of the selected furniture
        let index = editingRoom.furniture.indexOf(selectedFurniture);
        //if the index isnt -1 (the funriture exists)
        if (index !== -1) {
          //remove it from the editing room array
          editingRoom.furniture.splice(index, 1);
        }
        //make selected furniture nothing
        selectedFurniture = null;
        return;
      }
    }
    //if the furiniture is  overlapping with other
    if (selectedFurniture.isOverlapping === true) {
      //set its x and y back to its previous accepted x and y
      selectedFurniture.x = selectedFurniture.lastNonOverlappingFX;
      selectedFurniture.y = selectedFurniture.lastNonOverlappingFY;
    }
    //set overlapping back to false and the furniture is no longer selected (since the mouse is being released)
    selectedFurniture.isOverlapping = false;
    selectedFurniture = null;
    return;
  }
  // If a hallway is selected
  if (selectedHallway !== null) {
    //if the hallway is overlapping something
    if (selectedHallway.isOverlapping === true) {
      //set its x and y back to its previously accepted x and y
      selectedHallway.x = lastNonOverlappingHallwayX;
      selectedHallway.y = lastNonOverlappingHallwayY;
    }
    //set is overlapping back to false and there is no longer a selected hallway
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
  // go through all the hallways in the floor plan
  for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
    //set hallway to the current hallway being looked at
    let hallway = currentFloorPlan.hallways[i];

    //compair the mouse position to the hallways position to see if the mouse is in its boundary
    if (
      mouseX > hallway.x * roomScale &&
      mouseX < (hallway.x + hallway.w) * roomScale &&
      mouseY > hallway.y * roomScale &&
      mouseY < (hallway.y + hallway.h) * roomScale
    ) {
      //if it is in the boundary and double clicked, remove the hallway from the floor plan
      currentFloorPlan.hallways.splice(i, 1);
      return;
    }
  }
  //if editing mode was on
  if (editingMode === true) {
    //turn it off when double clicked and exit the editing room and mode
    editingMode = false;
    editingRoom = null;
    return;
  }

  //loop through the rooms in the current floorplan
  for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
    //define the current room
    let whichRoomDoubleClicked = currentFloorPlan.rooms[i];
    //check which room is being double clicked by comparing the position of the mouse to the position of the room. Values are multiplied by the room scale to take the changing squarefootage into consideration
    if (
      mouseX >= whichRoomDoubleClicked.x * roomScale &&
      mouseX <=
        (whichRoomDoubleClicked.x + whichRoomDoubleClicked.w) * roomScale &&
      mouseY >= whichRoomDoubleClicked.y * roomScale &&
      mouseY <=
        (whichRoomDoubleClicked.y + whichRoomDoubleClicked.h) * roomScale
    ) {
      //define the room that is being edited
      editingRoom = whichRoomDoubleClicked;
      //turn on editing mode
      editingMode = true;
      //update the GUI because everything could have moved
      params.roomWidth = editingRoom.w;
      params.roomLength = editingRoom.h;
      //make sure new vals are updated
      widthControl.updateDisplay();
      lengthControl.updateDisplay();
      //break the loop once a room has been found, as editing mode can only be on for one room at a time
      break;
    }
  }
}

function keyPressed() {
  //when the r key is pressed
  if (key === "r" || key === "R") {
    //if yhere is furniture selected
    if (selectedFurniture !== null) {
      //rotate the furniture
      selectedFurniture.rotateItem();
    }
    //if there is a room selected
    if (selectedRoom !== null) {
      //rotate it
      selectedRoom.rotateRoom();
    }

    //if there is a hallway selected)
    if (selectedHallway !== null) {
      //rotate it
      selectedHallway.rotateRoomElement();
    }
  }
}

//deteltes selected furniture only when dragged into trash
function deleteSelectedFurniture() {
  //if there is furniture selected and a room is being edited
  if (selectedFurniture !== null && editingRoom !== null) {
    //find the index of the furniture in the editing rooms furniture array
    let index = editingRoom.furniture.indexOf(selectedFurniture);
    //if the index is not -1 (furniture exists))
    if (index !== -1) {
      //removes furniture from array in editing room
      editingRoom.furniture.splice(index, 1);
    }
    //sets selected furniture as null
    selectedFurniture = null;
  }
}
