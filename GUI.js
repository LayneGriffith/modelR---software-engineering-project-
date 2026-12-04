const gui = new lil.GUI();

// Dictionary to store GUI settings
const params = {
  //numberOfRooms: 2,
  roomWidth: 10, 
  roomLength: 12, 
  roomType: "Kitchen",
  addPresetFurniture: true, 
  addRoomPreset: function(){
    let newRoom = new Room(2 + currentFloorPlan.rooms.length * 13, 2, 12, 12, params.roomType, "lightblue")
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
}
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

