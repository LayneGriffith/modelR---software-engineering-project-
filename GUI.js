const gui = new lil.GUI();

// Dictionary to store GUI settings
const params = {
  //numberOfRooms: 2,
  roomWidth: 10, 
  roomLength: 12, 
  roomType: "Kitchen",
  addPresetFurniture: true, 
  addRoomPreset: function(x = 2, y = 2){
let newRoom = new Room(x, y, 12, 12, params.roomType, "lightblue");
    currentFloorPlan.addRoom(newRoom);
    if(params.addPresetFurniture === true){
      if(params.roomType === "Kitchen"){
      let stove = new furniture("Stove", "lightblue", 2.5, 2, newRoom);

stove.x = 2;
stove.y = 2;

newRoom.furniture.push(stove);

      let dishwasher = new furniture("Dishwasher", "lightblue", 2, 2, newRoom);

dishwasher.x = 9.3;
dishwasher.y = 2;

newRoom.furniture.push(dishwasher);

      let counter = new furniture("Kitchen Counter", "lightblue", 5,2, newRoom);
      counter.x = 5.8;
        counter.y = 2;
      newRoom.furniture.push(counter);
            let counter2 = new furniture("Kitchen Counter", "lightblue", 5,2, newRoom);
      counter2.x = 5.8;
        counter2.y = 10;
      newRoom.furniture.push(counter2);
      let sink = new furniture("Sink", "lightblue", 2, 1.5, newRoom);

sink.x = 2.2;
sink.y = 10;

sink.rotateItem();
sink.rotateItem()

newRoom.furniture.push(sink);
      let fridge = new furniture("Fridge", "lightblue", 2, 2, newRoom);

fridge.x = 9.3;
fridge.y = 10;

newRoom.furniture.push(fridge);
    }
    
    if(params.roomType === "Bathroom"){
      let toilet = new furniture("Toilet", "lightblue", 1.5, 2.5, newRoom);

toilet.x = 2;
toilet.y = 2;

newRoom.furniture.push(toilet);


let sink = new furniture("Sink", "lightblue", 2, 1.5, newRoom);

sink.x = 5;
sink.y = 2;

     let counter = new furniture("Kitchen Counter", "lightblue", 5,2, newRoom);
      counter.x = 8.6;
        counter.y = 2;
      newRoom.furniture.push(counter);

newRoom.furniture.push(sink);


let bath = new furniture("Bath", "lightblue", 2, 3.5, newRoom);

bath.x = 10;
bath.y = 7;

newRoom.furniture.push(bath);


let shower = new furniture("Shower", "lightblue", 2, 2, newRoom);

shower.x = 10;
shower.y = 10;

newRoom.furniture.push(shower);
    }
    if(params.roomType === "Bedroom"){
      let bed = new furniture("Bed", "lightblue", 5, 6, newRoom);

bed.x = 6;
bed.y = 4;

newRoom.furniture.push(bed);


let bedsideTable1 = new furniture("Small Table", "lightblue", 1.5, 1.5, newRoom);

bedsideTable1.x = 2.5;
bedsideTable1.y = 2;

newRoom.furniture.push(bedsideTable1);


let bedsideTable2 = new furniture("Small Table", "lightblue", 1.5, 1.5, newRoom);

bedsideTable2.x = 9.5;
bedsideTable2.y = 2;

newRoom.furniture.push(bedsideTable2);
    }

if(params.roomType === "Living Room"){

    
    let couch = new furniture("Couch", "lightblue", 5, 2, newRoom);

couch.x = 6;
couch.y = 2;

newRoom.furniture.push(couch);


let chair1 = new furniture("Comfy Chair", "lightblue", 2, 2, newRoom);

chair1.x = 2;
chair1.y = 2;

newRoom.furniture.push(chair1);


let chair2 = new furniture("Comfy Chair", "lightblue", 2, 2, newRoom);

chair2.x = 10;
chair2.y = 2;

newRoom.furniture.push(chair2);


let coffeeTable = new furniture("Small Table", "lightblue", 3, 2, newRoom);

coffeeTable.x = 6;
coffeeTable.y = 5;

newRoom.furniture.push(coffeeTable);


let tv = new furniture("TV", "lightblue", 4, 1, newRoom);

tv.x = 6;
tv.y = 10;

newRoom.furniture.push(tv);
    }
    if(params.roomType === "Laundry Room"){
      let washer = new furniture("Washing Machine", "lightblue", 2.5, 2.5, newRoom);

washer.x = 2;
washer.y = 2;

newRoom.furniture.push(washer);
      let dryer = new furniture("Dryer", "lightblue", 2.5, 2.5, newRoom);

dryer.x = 5;
dryer.y = 2;

newRoom.furniture.push(dryer);
      let laundrySink = new furniture("Sink", "lightblue", 2, 1.5, newRoom);

laundrySink.x = 9;
laundrySink.y = 2;

newRoom.furniture.push(laundrySink);
      let foldingCounter = new furniture("Kitchen Counter", "lightblue", 5, 2, newRoom);

foldingCounter.x = 6;
foldingCounter.y = 10;

newRoom.furniture.push(foldingCounter);
    }
    if(params.roomType === "Office") {

  // Desk
  let desk = new furniture("Desk", "lightblue", 5, 2.5, newRoom);
  desk.x = 6;
  desk.y = 3;
  newRoom.furniture.push(desk);

  // Office chair
  let officeChair = new furniture("Regular Chair", "lightblue", 1, 1, newRoom);
  officeChair.x = 6;
  officeChair.y = 1;
  newRoom.furniture.push(officeChair);

  // Bookshelf
  let bookshelf = new furniture("Bookshelf", "lightblue", 4, 1, newRoom);
  bookshelf.x = 2.5;
  bookshelf.y = 10;
  newRoom.furniture.push(bookshelf);

  // Small storage table
  let storageTable = new furniture("Small Table", "lightblue", 1.5, 1.5, newRoom);
  storageTable.x = 10;
  storageTable.y = 3;
  newRoom.furniture.push(storageTable);

  // Reading chair
  let readingChair = new furniture("Comfy Chair", "lightblue", 2, 2, newRoom);
  readingChair.x = 1.5;
  readingChair.y = 8;
      readingChair.rotateItem();
      readingChair.rotateItem();
      readingChair.rotateItem();
  newRoom.furniture.push(readingChair);
  }
    if(params.roomType === "Dining Room") {

  // Dining table
  let diningTable = new furniture("Dining Table", "lightblue", 5, 3, newRoom);
  diningTable.x = 6;
  diningTable.y = 6;
  newRoom.furniture.push(diningTable);

  

  // Serving table
  let servingTable = new furniture("Small Table", "lightblue", 2, 1.5, newRoom);
  servingTable.x = 3;
  servingTable.y = 10;
  newRoom.furniture.push(servingTable);
    }
}
},
  furnitureType: "Bed",
  addFurniture: function () {
  if (editingRoom === null) {
    print("Double-click a room first!");
    return;
  }
  if (params.furnitureType === "Bed") {
  newFurniture = new furniture("Bed", "lightblue", 3, 4, editingRoom);
}
if (params.furnitureType === "Couch") {
  newFurniture = new furniture("Couch", "lightblue", 5, 2, editingRoom);
}
if (params.furnitureType === "Comfy Chair") {
  newFurniture = new furniture("Comfy Chair", "lightblue", 2, 2, editingRoom);
}
if(params.furnitureType === "Regular Chair"){
    newFurniture = new furniture("Regular Chair", "lightblue", 1, 1, editingRoom);
  }
if(params.furnitureType === "Toilet"){
  newFurniture = new furniture("Toilet", "lightblue", 1.5, 2.5, editingRoom);
}
if(params.furnitureType === "Sink"){
  newFurniture = new furniture("Sink", "lightblue", 2, 1.5, editingRoom); 
}
if(params.furnitureType === "Small Table"){
  newFurniture = new furniture("Small Table", "lightblue", 1.5, 1.5, editingRoom);
}
if(params.furnitureType === "Dining Table"){
  newFurniture = new furniture("Dining Table", "lightblue", 5, 2, editingRoom); 
}
  if(params.furnitureType === "Stove"){
    newFurniture = new furniture("Stove", "lightblue", 2.5, 2, editingRoom);
  }
  if (params.furnitureType === "Bath"){
    newFurniture = new furniture("Bath", "lightblue", 2, 3.5, editingRoom);
  }
  if(params.furnitureType === "Shower"){
     newFurniture = new furniture("Shower", "lightblue", 2, 2, editingRoom); 
  }
if(params.furnitureType === "Kitchen Counter"){
     newFurniture = new furniture("Kitchen Counter", "lightblue", 5, 2, editingRoom); 
  }
    if(params.furnitureType === "Fridge"){
     newFurniture = new furniture("Fridge", "lightblue", 2, 2, editingRoom); 
  }
    if(params.furnitureType === "Dishwasher"){
     newFurniture = new furniture("Dishwasher", "lightblue", 2, 2, editingRoom); 
  }
    if(params.furnitureType === "TV"){
     newFurniture = new furniture("TV", "lightblue", 2, 0.5, editingRoom); 
  }
    if(params.furnitureType === "Washing Machine"){
  newFurniture = new furniture("Washing Machine", "lightblue", 2.5, 2.5, editingRoom);
}

if(params.furnitureType === "Dryer"){
  newFurniture = new furniture("Dryer", "lightblue", 2.5, 2.5, editingRoom);
}
    if(params.furnitureType === "Desk"){
  newFurniture = new furniture("Desk", "lightblue", 5, 2.5, editingRoom);
}

if(params.furnitureType === "Bookshelf"){
  newFurniture = new furniture("Bookshelf", "lightblue", 4, 1, editingRoom);
}

  editingRoom.furniture.push(newFurniture);
},
//   addFloor: function() {
//   let newFloor = new floorPlan();
//   floors.push(newFloor);
//   currentFloor = floors.length - 1;
//   currentFloorPlan = floors[currentFloor];

//   let originalRoomType = params.roomType;

//   // Add the first bedroom
// params.roomType = "Bedroom";
// params.addRoomPreset(2, 2);

// let bedroom1 = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

// // Add the second bedroom
// params.roomType = "Bedroom";
// params.addRoomPreset(14, 2);

// let bedroom2 = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

 

//   // Restore the original room type
//   params.roomType = originalRoomType;
//     let door1 = new roomElements(
//   "Door",
//   0, 0, 0, 0,
//   bedroom1,
//   "bottom",
//   4.5,
//   3
// );

// bedroom1.roomElements.push(door1);
//     //currentFloorPlan.addSharedDoor(bedroom1, door1);
//     let door2 = new roomElements(
//   "Door",
//   0, 0, 0, 0,
//   bedroom2,
//   "bottom",
//   4.5,
//   3
// );

// bedroom2.roomElements.push(door2);
//     //currentFloorPlan.addSharedDoor(bedroom2, door2);
//     // Add the hallway underneath the bedrooms
// let hallway = new roomElements(
//   "Hallway",
//   2,
//   14,
//   24,
//   4
// );

// currentFloorPlan.hallways.push(hallway);
// },
  doorWall: "top",
doorSize: 3,
  hallwayWidth: 4,
hallwayLength: 12,
  placeDoor: function() {
  if (editingRoom === null) {
    print("Double-click a room first!");
    return;
  }

  placingDoor = true;
},
  addFloor: function() {
  let newFloor = new floorPlan();
  floors.push(newFloor);
  currentFloor = floors.length - 1;
  currentFloorPlan = floors[currentFloor];

  if (params.includePresetFloor === true) {


  let originalRoomType = params.roomType;

  // Bedroom 1
  params.roomType = "Bedroom";
  params.addRoomPreset(2, 2);
  let bedroom1 = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

  // Bedroom 2
  params.addRoomPreset(14, 2);
  let bedroom2 = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

  // Bathroom
  params.roomType = "Bathroom";
  params.addRoomPreset(26, 2);
  let bathroom = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

  // Kitchen
  params.roomType = "Kitchen";
  params.addRoomPreset(2, 18);
  let kitchen = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

  // Dining Room
  params.roomType = "Dining Room";
  params.addRoomPreset(14, 18);
  let diningRoom = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

  // Living Room
  params.roomType = "Living Room";
  params.addRoomPreset(26, 18);
  let livingRoom = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

  // Restore original room type
  params.roomType = originalRoomType;

  // Bedroom doors
  let door1 = new roomElements("Door", 0, 0, 0, 0, bedroom1, "bottom", 4.5, 3);
  bedroom1.roomElements.push(door1);

  let door2 = new roomElements("Door", 0, 0, 0, 0, bedroom2, "bottom", 4.5, 3);
  bedroom2.roomElements.push(door2);

  // Bathroom door
  let bathroomDoor = new roomElements("Door", 0, 0, 0, 0, bathroom, "bottom", 4.5, 3);
  bathroom.roomElements.push(bathroomDoor);

  // Kitchen door facing hallway
  let kitchenDoor = new roomElements("Door", 0, 0, 0, 0, kitchen, "top", 4.5, 3);
  kitchen.roomElements.push(kitchenDoor);

  // Dining room door facing hallway
  let diningDoor = new roomElements("Door", 0, 0, 0, 0, diningRoom, "top", 4.5, 3);
  diningRoom.roomElements.push(diningDoor);

  // Living room door facing hallway
  let livingDoor = new roomElements("Door", 0, 0, 0, 0, livingRoom, "top", 4.5, 3);
  livingRoom.roomElements.push(livingDoor);

  // Hallway
  let hallway = new roomElements("Hallway", 2, 14, 36, 4);
  currentFloorPlan.hallways.push(hallway);
  }
},
  addHallway: function() {
  let newHallway = new roomElements(
    "Hallway",
    20,
    2,
    params.hallwayWidth,
    params.hallwayLength
  );

  currentFloorPlan.hallways.push(newHallway);
},
  includePresetFloor: false,
  removeDoor: function() {
  removingDoor = true;
  placingDoor = false;
    print("REMOVE BUTTON CLICKED");
},
};


function draw() {
  background(220);

  if (editingMode === false) {
    currentFloorPlan.display();
  } else {
    editingRoom.displayEditingRoom();
  }

  // fill(0);
  // noStroke();
  // textSize(20);
  // text("Number of rooms: " + params.numberOfRooms, 20, 580);
}

