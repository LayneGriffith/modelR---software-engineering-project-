
let currentFloorPlan;
let editingRoom = null;
let editingRoomScale = 40; 
let editingMode = false;
let showOverlapMessage; 

function setup() {

  createCanvas(800, 600);

  currentFloorPlan = new floorPlan();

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
    "Micellaneous",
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

  //updateRoomNumber();
}

function draw() {
  background(220);
  displayGrid();
  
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
