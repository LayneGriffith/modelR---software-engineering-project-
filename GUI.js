"use strict";

//creates the GUI
const gui = new lil.GUI();

// Dictionary to store GUI settings
const params = {
  roomWidth: 10,
  roomLength: 12,
  roomType: "Kitchen",
  addPresetFurniture: true,
  //creates the preset room options
  addRoomPreset: function (x = 2, y = 2) {
    let newRoom = new Room(x, y, 12, 12, params.roomType, "lightblue");
    currentFloorPlan.addRoom(newRoom);
    //if preset is selected
    if (params.addPresetFurniture === true) {
      //if kitchen is selected
      if (params.roomType === "Kitchen") {
        //draws and places the furniture to create a kitchen like layout
        let stove = new furniture("Stove", "lightblue", 2.5, 2, newRoom);

        //stores stove coordinates
        stove.x = 2;
        stove.y = 2;

        //adds to array
        newRoom.furniture.push(stove);

        //the following do the same as the previous stove example, just with different furniture
        let dishwasher = new furniture(
          "Dishwasher",
          "lightblue",
          2,
          2,
          newRoom
        );

        dishwasher.x = 9.3;
        dishwasher.y = 2;

        newRoom.furniture.push(dishwasher);

        let counter = new furniture(
          "Kitchen Counter",
          "lightblue",
          5,
          2,
          newRoom
        );
        counter.x = 5.8;
        counter.y = 2;
        newRoom.furniture.push(counter);
        let counter2 = new furniture(
          "Kitchen Counter",
          "lightblue",
          5,
          2,
          newRoom
        );
        counter2.x = 5.8;
        counter2.y = 10;
        newRoom.furniture.push(counter2);
        let sink = new furniture("Sink", "lightblue", 2, 1.5, newRoom);

        sink.x = 2.2;
        sink.y = 10;

        //rotates the sink 180 degrees
        sink.rotateItem();
        sink.rotateItem();

        newRoom.furniture.push(sink);
        let fridge = new furniture("Fridge", "lightblue", 2, 2, newRoom);

        fridge.x = 9.3;
        fridge.y = 10;

        newRoom.furniture.push(fridge);
      }

      //if bathroom is selected
      if (params.roomType === "Bathroom") {
        let toilet = new furniture("Toilet", "lightblue", 1.5, 2.5, newRoom);

        toilet.x = 2;
        toilet.y = 2;

        newRoom.furniture.push(toilet);

        let sink = new furniture("Sink", "lightblue", 2, 1.5, newRoom);

        sink.x = 5;
        sink.y = 2;

        let counter = new furniture(
          "Kitchen Counter",
          "lightblue",
          5,
          2,
          newRoom
        );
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
      //if bedroom is selected
      if (params.roomType === "Bedroom") {
        let bed = new furniture("Bed", "lightblue", 5, 6, newRoom);

        bed.x = 6;
        bed.y = 4;

        newRoom.furniture.push(bed);

        let bedsideTable1 = new furniture(
          "Small Table",
          "lightblue",
          1.5,
          1.5,
          newRoom
        );

        bedsideTable1.x = 2.5;
        bedsideTable1.y = 2;

        newRoom.furniture.push(bedsideTable1);

        let bedsideTable2 = new furniture(
          "Small Table",
          "lightblue",
          1.5,
          1.5,
          newRoom
        );

        bedsideTable2.x = 9.5;
        bedsideTable2.y = 2;

        newRoom.furniture.push(bedsideTable2);
      }

      //if living room is selected
      if (params.roomType === "Living Room") {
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

        let coffeeTable = new furniture(
          "Small Table",
          "lightblue",
          3,
          2,
          newRoom
        );

        coffeeTable.x = 6;
        coffeeTable.y = 5;

        newRoom.furniture.push(coffeeTable);

        let tv = new furniture("TV", "lightblue", 4, 1, newRoom);

        tv.x = 6;
        tv.y = 10;

        newRoom.furniture.push(tv);
      }
      //if laundry room is selected
      if (params.roomType === "Laundry Room") {
        let washer = new furniture(
          "Washing Machine",
          "lightblue",
          2.5,
          2.5,
          newRoom
        );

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
        let foldingCounter = new furniture(
          "Kitchen Counter",
          "lightblue",
          5,
          2,
          newRoom
        );

        foldingCounter.x = 6;
        foldingCounter.y = 10;

        newRoom.furniture.push(foldingCounter);
      }
      //if office is selected
      if (params.roomType === "Office") {
        let desk = new furniture("Desk", "lightblue", 5, 2.5, newRoom);
        desk.x = 6;
        desk.y = 3;
        newRoom.furniture.push(desk);

        let officeChair = new furniture(
          "Regular Chair",
          "lightblue",
          1,
          1,
          newRoom
        );
        officeChair.x = 6;
        officeChair.y = 1;
        newRoom.furniture.push(officeChair);

        let bookshelf = new furniture("Bookshelf", "lightblue", 4, 1, newRoom);
        bookshelf.x = 2.5;
        bookshelf.y = 10;
        newRoom.furniture.push(bookshelf);

        let storageTable = new furniture(
          "Small Table",
          "lightblue",
          1.5,
          1.5,
          newRoom
        );
        storageTable.x = 10;
        storageTable.y = 3;
        newRoom.furniture.push(storageTable);

        let readingChair = new furniture(
          "Comfy Chair",
          "lightblue",
          2,
          2,
          newRoom
        );
        readingChair.x = 1.5;
        readingChair.y = 8;
        readingChair.rotateItem();
        readingChair.rotateItem();
        readingChair.rotateItem();
        newRoom.furniture.push(readingChair);
      }
      //if dining room is selected
      if (params.roomType === "Dining Room") {
        // Dining table
        let diningTable = new furniture(
          "Dining Table",
          "lightblue",
          5,
          3,
          newRoom
        );
        diningTable.x = 6;
        diningTable.y = 6;
        newRoom.furniture.push(diningTable);

        let servingTable = new furniture(
          "Small Table",
          "lightblue",
          2,
          1.5,
          newRoom
        );
        servingTable.x = 3;
        servingTable.y = 10;
        newRoom.furniture.push(servingTable);
      }
    }
  },
  furnitureType: "Bed",
  //adds furniture baded on what user selects
  addFurniture: function () {
    //if no room is being edited
    if (editingRoom === null) {
      //no furniture can be added
      return;
    }
    //if a bed is selected, draw a bed
    if (params.furnitureType === "Bed") {
      newFurniture = new furniture("Bed", "lightblue", 3, 4, editingRoom);
    }
    //if a couch is selected, draw a couch
    if (params.furnitureType === "Couch") {
      newFurniture = new furniture("Couch", "lightblue", 5, 2, editingRoom);
    }
    //if a comfy chair is selected, draw a comfy chair
    if (params.furnitureType === "Comfy Chair") {
      newFurniture = new furniture(
        "Comfy Chair",
        "lightblue",
        2,
        2,
        editingRoom
      );
    }
    //if a regaurl chair is selected, draw a regular chair
    if (params.furnitureType === "Regular Chair") {
      newFurniture = new furniture(
        "Regular Chair",
        "lightblue",
        1,
        1,
        editingRoom
      );
    }
    //if a toilet is selected, draw a regular toilet
    if (params.furnitureType === "Toilet") {
      newFurniture = new furniture(
        "Toilet",
        "lightblue",
        1.5,
        2.5,
        editingRoom
      );
    }
    //if a sink is selected, draw a sink
    if (params.furnitureType === "Sink") {
      newFurniture = new furniture("Sink", "lightblue", 2, 1.5, editingRoom);
    }
    //if a small table is selected, draw a small table
    if (params.furnitureType === "Small Table") {
      newFurniture = new furniture(
        "Small Table",
        "lightblue",
        1.5,
        1.5,
        editingRoom
      );
    }
    //if a dining table is selected, draw a dining table
    if (params.furnitureType === "Dining Table") {
      newFurniture = new furniture(
        "Dining Table",
        "lightblue",
        5,
        2,
        editingRoom
      );
    }
    //if a stove is selected, draw a stove
    if (params.furnitureType === "Stove") {
      newFurniture = new furniture("Stove", "lightblue", 2.5, 2, editingRoom);
    }
    //if a bath is selected, draw a bath
    if (params.furnitureType === "Bath") {
      newFurniture = new furniture("Bath", "lightblue", 2, 3.5, editingRoom);
    }
    //if a shower is selected, draw a shower
    if (params.furnitureType === "Shower") {
      newFurniture = new furniture("Shower", "lightblue", 2, 2, editingRoom);
    }
    //if a counter is selected, draw a counter
    if (params.furnitureType === "Kitchen Counter") {
      newFurniture = new furniture(
        "Kitchen Counter",
        "lightblue",
        5,
        2,
        editingRoom
      );
    }
    //if a fridge is selected, draw a fridge
    if (params.furnitureType === "Fridge") {
      newFurniture = new furniture("Fridge", "lightblue", 2, 2, editingRoom);
    }
    //if a dishwasher is selected, draw a dishwasher
    if (params.furnitureType === "Dishwasher") {
      newFurniture = new furniture(
        "Dishwasher",
        "lightblue",
        2,
        2,
        editingRoom
      );
    }
    //if a TV is selected, draw a TV
    if (params.furnitureType === "TV") {
      newFurniture = new furniture("TV", "lightblue", 2, 0.5, editingRoom);
    }
    //if a washing machine is selected, draw a washing machine
    if (params.furnitureType === "Washing Machine") {
      newFurniture = new furniture(
        "Washing Machine",
        "lightblue",
        2.5,
        2.5,
        editingRoom
      );
    }
    //if a dryer is selected, draw a dryer
    if (params.furnitureType === "Dryer") {
      newFurniture = new furniture("Dryer", "lightblue", 2.5, 2.5, editingRoom);
    }
    //if a desk is selected, draw a desk
    if (params.furnitureType === "Desk") {
      newFurniture = new furniture("Desk", "lightblue", 5, 2.5, editingRoom);
    }
    //if a bookshelf is selected, draw a bookshelf
    if (params.furnitureType === "Bookshelf") {
      newFurniture = new furniture("Bookshelf", "lightblue", 4, 1, editingRoom);
    }
    //add all new furniture to the array of furniture in the room being edited
    editingRoom.furniture.push(newFurniture);
  },
  // stores the doors position and size
  doorWall: "top",
  doorSize: 3,
  //stores the hallways width and length
  hallwayWidth: 4,
  hallwayLength: 12,

  placeDoor: function () {
    //if there is no editing room, a door can not be added
    if (editingRoom === null) {
      print("Double-click a room first!");
      return;
    }
    //if there is, you can place a door
    placingDoor = true;
  },

  addFloor: function () {
    //creates a new floorplan object
    let newFloor = new floorPlan();
    //adds it to the new floor to the floor array
    floors.push(newFloor);
    //updates the current floor to the index of the created floor
    currentFloor = floors.length - 1;
    //defines current floor plan as the newly created floor
    currentFloorPlan = floors[currentFloor];

    //if include preset floor is clicked (true), the present floor plan will be drawn
    if (params.includePresetFloor === true) {
      //save the original room type so we can change it to draw the present, but restore it after
      let originalRoomType = params.roomType;

      // creates a bedroom
      params.roomType = "Bedroom";
      params.addRoomPreset(2, 2);
      //defines the current bedroom as bedroom 1, allow us to access it later (when drawing doors)
      let bedroom1 = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

      // creates a second bedroom
      params.addRoomPreset(14, 2);
      //defines it was bedroom 2
      let bedroom2 = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

      // creates a bathroom
      params.roomType = "Bathroom";
      params.addRoomPreset(26, 2);
      //defines it as a bathroom, (just incase we add more bathrooms and need to access a specific one)
      let bathroom = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

      // creates a kicthen
      params.roomType = "Kitchen";
      params.addRoomPreset(2, 18);
      //defines as a kitchen incase we need to access
      let kitchen = currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

      // creates a dining room
      params.roomType = "Dining Room";
      params.addRoomPreset(14, 18);
      //defines as a dining room incase we need to access
      let diningRoom =
        currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

      // creates a living room
      params.roomType = "Living Room";
      params.addRoomPreset(26, 18);
      //defines as a living room incase we need to access
      let livingRoom =
        currentFloorPlan.rooms[currentFloorPlan.rooms.length - 1];

      // restores the original room type for manual drawing purposes
      params.roomType = originalRoomType;

      // adds a door in bedroom one (dimensions are determined by room wall position and size) (this is where bedroom 1 comes in handy so we know which one to add it to!)
      let door1 = new roomElements(
        "Door",
        0,
        0,
        0,
        0,
        bedroom1,
        "bottom",
        4.5,
        3
      );
      //add it to the room elements array
      bedroom1.roomElements.push(door1);

      //does the same for the second bedroom, bathroom, kitchen, dining room, and living room.
      let door2 = new roomElements(
        "Door",
        0,
        0,
        0,
        0,
        bedroom2,
        "bottom",
        4.5,
        3
      );
      bedroom2.roomElements.push(door2);

      // bathroom door
      let bathroomDoor = new roomElements(
        "Door",
        0,
        0,
        0,
        0,
        bathroom,
        "bottom",
        4.5,
        3
      );
      bathroom.roomElements.push(bathroomDoor);

      // kitchen door
      let kitchenDoor = new roomElements(
        "Door",
        0,
        0,
        0,
        0,
        kitchen,
        "top",
        4.5,
        3
      );
      kitchen.roomElements.push(kitchenDoor);

      //dining room door
      let diningDoor = new roomElements(
        "Door",
        0,
        0,
        0,
        0,
        diningRoom,
        "top",
        4.5,
        3
      );
      diningRoom.roomElements.push(diningDoor);

      // living room door
      let livingDoor = new roomElements(
        "Door",
        0,
        0,
        0,
        0,
        livingRoom,
        "top",
        4.5,
        3
      );
      livingRoom.roomElements.push(livingDoor);

      //hallway 
      let hallway = new roomElements("Hallway", 2, 14, 36, 4);
      currentFloorPlan.hallways.push(hallway);

      //to calculate how to put the entire floorplan in the center...
      // calculate the boundaries of the entire preset floor plan
let layoutLeft = 2;
let layoutRight = 38;
let layoutTop = 2;
let layoutBottom = 30;

// calculate the centre of the floor plan
let layoutCenterX = (layoutLeft + layoutRight) / 2;
let layoutCenterY = (layoutTop + layoutBottom) / 2;

// calculate how far to move the floor plan to centre it
let shiftX = width / 2 / roomScale - layoutCenterX;
let shiftY = height / 2 / roomScale - layoutCenterY;

// move every room to its new position
for (let i = 0; i < currentFloorPlan.rooms.length; i++) {
  currentFloorPlan.rooms[i].x += shiftX;
  currentFloorPlan.rooms[i].y += shiftY;
}

// move the hallway to its new position
for (let i = 0; i < currentFloorPlan.hallways.length; i++) {
  currentFloorPlan.hallways[i].x += shiftX;
  currentFloorPlan.hallways[i].y += shiftY;
}
    }
  },
  addHallway: function () {
    //create a hallway as a new room element object
    let newHallway = new roomElements(
      "Hallway",
      20,
      2,
      params.hallwayWidth,
      params.hallwayLength
    );
    //add it to the floor plan hallways array
    currentFloorPlan.hallways.push(newHallway);
  },
  //stores the value of false for the present vals
  includePresetFloor: false,
  removeDoor: function () {
    //sets remove door as true and placing door as false when remove door is clicked
    removingDoor = true;
    placingDoor = false;
  },
};
