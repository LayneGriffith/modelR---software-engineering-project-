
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

function setup() {

  createCanvas(1000, 1000);

  firstFloor = new floorPlan();
  floors.push(firstFloor);
  currentFloorPlan = floors[currentFloor]

  let floorFolder = gui.addFolder("Floors");
floorFolder.add(params, "addFloor").name("Add Floor");
  let includePresetFloorControl = floorFolder.add(params, "includePresetFloor");
includePresetFloorControl.name("Include Preset Floor");
  let roomFolder = gui.addFolder("Room Controls");
 // let roomControl = roomFolder.add(params, "numberOfRooms", 1, 10, 1);
  //roomControl.name("Number of Rooms");
  //roomControl.onChange(updateRoomNumber);
  widthControl = roomFolder.add(params, "roomWidth", 5, 30, 1);
widthControl.name("Room Width");
  widthControl.onChange(function(newWidth) {
    showOverlapMessage = false; 
  if (editingRoom !== null) {
    editingRoom.changeWidth(newWidth);

    editingRoom.isOverlapping = currentFloorPlan.checkIfNewSizeRoomOverlaps(editingRoom);

    if(editingRoom.isOverlapping === false){
      editingRoom.lastAcceptedWidth = editingRoom.w;
      editingRoom.lastAcceptedlength = editingRoom.h;
    }
  }
});

  widthControl.onFinishChange(function(){
    if(editingRoom !== null && editingRoom.isOverlapping === true){
      editingRoom.w = editingRoom.lastAcceptedWidth; 
      editingRoom.h = editingRoom.lastAcceptedLength; 
      editingRoom.calculateDimensions();

      params.roomWidth = editingRoom.w;
      params.roomLength = editingRoom.l; 

      widthControl.updateDisplay();
      lengthControl.updateDisplay();
      editingRoom.isOverlapping = false; 
      showOverlapMessage = true; 
    }
  })


 lengthControl = roomFolder.add(params, "roomLength", 5, 30, 1);
lengthControl.name("Room Length");
 lengthControl.onChange(function(newLength) {
   showOverlapMessage = false; 
  if (editingRoom !== null) {
    editingRoom.changeLength(newLength);

    editingRoom.isOverlapping = currentFloorPlan.checkIfNewSizeRoomOverlaps(editingRoom);

    if(editingRoom.isOverlapping === false){
      editingRoom.lastAcceptedWidth = editingRoom.w;
      editingRoom.lastAcceptedLength = editingRoom.h;
    }
  }
});

  lengthControl.onFinishChange(function(){
    if(editingRoom !== null && editingRoom.isOverlapping === true){
      editingRoom.w = editingRoom.lastAcceptedWidth; 
      editingRoom.h = editingRoom.lastAcceptedLength; 
      editingRoom.calculateDimensions();

      params.roomWidth = editingRoom.w;
      params.roomLength = editingRoom.h; 

      widthControl.updateDisplay();
      lengthControl.updateDisplay();
      editingRoom.isOverlapping = false;
      showOverlapMessage = true; 
    }
  })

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
  
 

let roomElementsFolder = gui.addFolder("Room Elements");

let doorWallControl = roomElementsFolder.add(params, "doorWall", ["top", "bottom", "left", "right"]);
doorWallControl.name("Door Wall");

let doorSizeControl = roomElementsFolder.add(params, "doorSize", 1, 5, 0.5);
doorSizeControl.name("Door Width");

let placeDoorButton = roomElementsFolder.add(params, "placeDoor");
placeDoorButton.name("Place Door");
  let removeDoorButton = roomElementsFolder.add(params, "removeDoor");
removeDoorButton.name("Remove Door");

let hallwayWidthControl = roomElementsFolder.add(params, "hallwayWidth", 2, 10, 0.5);
hallwayWidthControl.name("Hallway Width");

let hallwayLengthControl = roomElementsFolder.add(params, "hallwayLength", 2, 20, 0.5);
hallwayLengthControl.name("Hallway Length");
  let createHallwayButton = roomElementsFolder.add(params, "addHallway");

 

}




function draw() {
  background(220);
  displayGrid();
  fill(0);
textSize(20);
textAlign(CENTER);
text("Floor " + (currentFloor + 1) + " of " + floors.length, width / 2, 30);
  
  if (showOverlapMessage === true) {
  noStroke();
  fill("red");
  textSize(16);
  textAlign(CENTER);
  text("Room cannot overlap with another room, please move it!", width / 2, 30);
}
 
  if (editingMode === false) {
    currentFloorPlan.display();
  } else {
    editingRoom.displayEditingRoom();
    //print("editing mode works")
  }
  // Floor navigation arrows
ellipseMode(CENTER);
stroke(100);
strokeWeight(1);
fill(255);

ellipse(width / 2 - 35, height - 30, 40, 40);
ellipse(width / 2 + 35, height - 30, 40, 40);

noStroke();
fill(0);
textSize(25);
textAlign(CENTER, CENTER);

text("<", width / 2 - 35, height - 32);
text(">", width / 2 + 35, height - 32)
//   for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
//   displayCombinedWidthArrow(currentFloorPlan.rooms[i]);
  
//     displayCombinedLengthArrow(currentFloorPlan.rooms[i])
// }
}

// function updateRoomNumber() {
//   //console.log("Updating rooms:", params.numberOfRooms);
//   while (currentFloorPlan.rooms.length < params.numberOfRooms) {
//     let newRoom = new Room(
//       2 + currentFloorPlan.rooms.length * 13,
//       2,
//       10,
//       12,
//       "Room " + (currentFloorPlan.rooms.length + 1),
//       "lightblue"
//     );

//     let previousLength = currentFloorPlan.rooms.length;

//     currentFloorPlan.addRoom(newRoom);

//     if (currentFloorPlan.rooms.length === previousLength) {
//       break;
//     }
//   }

//   while (currentFloorPlan.rooms.length > params.numberOfRooms) {
//     let lastRoom = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

//     currentFloorPlan.removeRoom(lastRoom);
//   }
// }
