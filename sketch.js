"use strict";
//all of the global variables used throughout the program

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
let currentFloorPlan;
let currentFloor = 0;
let floors = [];
let editingRoom = null;
let editingRoomScale = 40;
let editingMode = false;
let showOverlapMessage;
let placingDoor = false;
let removingDoor = false;
let selectedHallway = null;
let distFromHallwayX = 0;
let distFromHallwayY = 0;
let showHelp = false;

//runs once when the program starts
function setup() {
  //draws the canvas
  createCanvas(1000, 1000);
  //creates the firstfloor object
  let firstFloor = new floorPlan();
  //adds this to the floors array
  floors.push(firstFloor);
  //sets current floorPlan as the index of the current floor
  currentFloorPlan = floors[currentFloor];

  //adds a floor folder with a button to add a floor and a check box to include presets
  let floorFolder = gui.addFolder("Floors");
  floorFolder.add(params, "addFloor").name("Add Floor");
  let includePresetFloorControl = floorFolder.add(params, "includePresetFloor");
  includePresetFloorControl.name("Include Preset Floor");
  //creates a room controls folder which lets a user customize the width of a room using a slider
  let roomFolder = gui.addFolder("Room Controls");
  widthControl = roomFolder.add(params, "roomWidth", 5, 30, 1);
  widthControl.name("Room Width");
  //when the widthControl changes, call the new width function
  widthControl.onChange(function (newWidth) {
    //dont show the overlap message
    showOverlapMessage = false;
    //if a room is being edited
    if (editingRoom !== null) {
      //set the width to the new width
      editingRoom.changeWidth(newWidth);
      //check if the new rooms overlap and set the return to the boolean is overlapping
      editingRoom.isOverlapping = currentFloorPlan.checkIfNewSizeRoomOverlaps(
        editingRoom
      );

      //if it is not overlapping
      if (editingRoom.isOverlapping === false) {
        //set the current w and h to the last accepted w and h to store the values for later
        editingRoom.lastAcceptedWidth = editingRoom.w;
        editingRoom.lastAcceptedlength = editingRoom.h;
      }
    }
  });
  //when the sliders are done sliding
  widthControl.onFinishChange(function () {
    //if a room is being edited and two rooms are overlapping
    if (editingRoom !== null && editingRoom.isOverlapping === true) {
      //change the rejected w and h to theh last accepted values
      editingRoom.w = editingRoom.lastAcceptedWidth;
      editingRoom.h = editingRoom.lastAcceptedLength;
      //call calculateDimensions
      editingRoom.calculateDimensions();

      //set the params vals of w and l to the most accepted w and l of the editing room
      params.roomWidth = editingRoom.w;
      params.roomLength = editingRoom.l;

      //update the controls to the last displays l and w that were accepted
      widthControl.updateDisplay();
      lengthControl.updateDisplay();
      //set overlap as false and show the overlap message
      editingRoom.isOverlapping = false;
      showOverlapMessage = true;
    }
  });

  //add a slider that lets length be changed
  lengthControl = roomFolder.add(params, "roomLength", 5, 30, 1);
  lengthControl.name("Room Length");
  //when it is changed
  lengthControl.onChange(function (newLength) {
    //set the overlap message to false
    showOverlapMessage = false;
    //if there is a room being edited
    if (editingRoom !== null) {
      //change the length to the new length
      editingRoom.changeLength(newLength);
      //check if the room is overlapping with the newly resized room
      editingRoom.isOverlapping = currentFloorPlan.checkIfNewSizeRoomOverlaps(
        editingRoom
      );

      //if it is not overlapping
      if (editingRoom.isOverlapping === false) {
        //set the current w and h to the last accepted length and width

        editingRoom.lastAcceptedWidth = editingRoom.w;
        editingRoom.lastAcceptedLength = editingRoom.h;
      }
    }
  });
  //when the slider is done
  lengthControl.onFinishChange(function () {
    //if there is a room being edited and the rooms do overlap
    if (editingRoom !== null && editingRoom.isOverlapping === true) {
      //set the w and h back to the last accepted values
      editingRoom.w = editingRoom.lastAcceptedWidth;
      editingRoom.h = editingRoom.lastAcceptedLength;
      //call calculate dimensions
      editingRoom.calculateDimensions();

      //update the params w and l to the current dimebsions
      params.roomWidth = editingRoom.w;
      params.roomLength = editingRoom.h;

      //update the l and w control sliders with the current w and l after resizing and checking collision
      widthControl.updateDisplay();
      lengthControl.updateDisplay();
      //set overlapping to false
      editingRoom.isOverlapping = false;
      //show the overlapping message
      showOverlapMessage = true;
    }
  });
  //add a folder for preset rooms, allowing you to select the room using a drop down, have preset room layouts by checking add preset furniture, and finally create the room with a button
  let presetFolder = gui.addFolder("Room Presets");
  presetFolder.add(params, "roomType", [
    "Kitchen",
    "Bedroom",
    "Bathroom",
    "Living Room",
    "Dining Room",
    "Office",
    "Laundry Room",
    "Miscellaneous",
  ]);

  let presetFurnitureControl = presetFolder.add(params, "addPresetFurniture");
  presetFurnitureControl.name("Add Preset Furniture");

  let createRoom = presetFolder.add(params, "addRoomPreset");
  createRoom.name("Create Room");

  //adds a furniture folder with a drop down of furniture options and lets you add them by clicking add furiniture
  let furnitureFolder = gui.addFolder("Furniture");
  furnitureFolder.add(params, "furnitureType", [
    "Bed",
    "Couch",
    "Comfy Chair",
    "Regular Chair",
    "Toilet",
    "Sink",
    "Small Table",
    "Dining Table",
    "Stove",
    "Bath",
    "Shower",
    "Kitchen Counter",
    "Fridge",
    "Dishwasher",
    "TV",
    "Washer",
    "Dryer",
    "Desk",
    "Bookshelf",
  ]);

  furnitureFolder.add(params, "addFurniture").name("Add Furniture");

  //adds a room elements folder
  let roomElementsFolder = gui.addFolder("Room Elements");
  //creates a drop down for the wall a door will be on
  let doorWallControl = roomElementsFolder.add(params, "doorWall", [
    "top",
    "bottom",
    "left",
    "right",
  ]);
  doorWallControl.name("Door Wall");
  //creates a slider to change the width of the door
  let doorSizeControl = roomElementsFolder.add(params, "doorSize", 1, 5, 0.5);
  doorSizeControl.name("Door Width");
  //creates buttons to place and remove the door
  let placeDoorButton = roomElementsFolder.add(params, "placeDoor");
  placeDoorButton.name("Place Door");
  let removeDoorButton = roomElementsFolder.add(params, "removeDoor");
  removeDoorButton.name("Remove Door");
  //creates a hallway control with two sliders controlling l and w
  let hallwayWidthControl = roomElementsFolder.add(
    params,
    "hallwayWidth",
    2,
    10,
    0.5
  );
  hallwayWidthControl.name("Hallway Width");

  let hallwayLengthControl = roomElementsFolder.add(
    params,
    "hallwayLength",
    2,
    20,
    0.5
  );
  hallwayLengthControl.name("Hallway Length");
  //creates an add hallway button
  let createHallwayButton = roomElementsFolder.add(params, "addHallway");
}

//runs 60 frames per second
function draw() {
  //sets the background
  background(220);

  //if editing mode is off, just display the floorplan normally
  if (editingMode === false) {
    currentFloorPlan.display();
    //if editing mode is on, display the editing room
  } else {
    editingRoom.displayEditingRoom();
  }
  //display the grid background
  displayGrid();
  //display the current number of floors
  fill(0);
  textSize(20);
  textAlign(CENTER);
  text("Floor " + (currentFloor + 1) + " of " + floors.length, width / 2, 30);

  //if the rooms are overlapping so the overlap message needs to be shown
  if (showOverlapMessage === true) {
    //draw the overlap message
    noStroke();
    fill("red");
    textSize(16);
    textAlign(CENTER);
    text(
      "Room cannot overlap with another room, please move it!",
      width / 2,
      30
    );
  }

  //draws the arrow buttons
  ellipseMode(CENTER);
  stroke(100);
  strokeWeight(1);
  fill(255);
  //draws the circles
  ellipse(width / 2 - 35, height - 30, 40, 40);
  ellipse(width / 2 + 35, height - 30, 40, 40);

  noStroke();
  fill(0);
  textSize(25);
  textAlign(CENTER, CENTER);
  //draws the arrows
  text("<", width / 2 - 35, height - 32);
  text(">", width / 2 + 35, height - 32);
  //calls dispay help to open the menu when needed
  displayHelp();

  //from previous arrow code
  //   for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
  //   displayCombinedWidthArrow(currentFloorPlan.rooms[i]);

  //     displayCombinedLengthArrow(currentFloorPlan.rooms[i])
  // }
}
