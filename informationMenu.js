"use strict"
//creates menu where users can learn how to use the program
function displayHelp() {
  // draws the information button
  fill("white");
  stroke(0);
  strokeWeight(1);
  ellipse(width - 30, 30, 30, 30);

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(20);
  text("i", width - 30, 30);

  // draws the menu popup
  //if the button is clicked and show help is true
  if (showHelp === true) {
    //draw the menu
    fill("white");
    stroke(0);
    strokeWeight(2);
    rectMode(CORNER);
    //draw the background
    rect(width / 2 - 250, height / 2 - 325, 500, 650, 10);

    // draw the title
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(20);
    text("How to Use the Floor Planner", width / 2, height / 2 - 290);
    //draws the instructions
    fill(0);
    noStroke();
    textAlign(LEFT, TOP);
    textSize(16);

    text("SWITCH BETWEEN FLOORS", 280, 220);
    text("Use the < and > buttons to navigate between floors.", 280, 245);

    text("ADDING ROOMS", 280, 285);
    text("Select the desired room type and click Create Room.", 280, 310);
    text(
      "Check Add Preset Furniture to automatically populate the room.",
      280,
      330
    );
    text(
      "Move the room to its desired position before creating another.",
      280,
      350
    );

    text("EDITING MODE", 280, 390);
    text("Double-click a room to enter & exit Editing Mode.", 280, 415);
    text("Add furniture and change dimensions in Editing Mode.", 280, 435);

    text("DELETING ROOMS", 280, 475);
    text(
      "Click the trash can inside the room while editing to delete it.",
      280,
      500
    );

    text("ADDING FURNITURE", 280, 540);
    text(
      "Select the desired furniture type and click Add Furniture.",
      280,
      565
    );
    text(
      "You can move, rotate, and arrange furniture within the room.",
      280,
      585
    );

    text("DOORS AND HALLWAYS", 280, 625);
    text(
      "Use Room Element controls to customize doors and hallways.",
      280,
      650
    );
    text(
      "TO ADD A DOOR: Enter Editing Mode, select the desired  position,",
      280,
      670
    );
    text("and click Place Door. Click the desired spot on the wall.", 280, 690);
    text("TO REMOVE A DOOR: Enter Editing Mode, click Remove Door,", 280, 710);
    text("and then click the door you want to delete.", 280, 730);
    text(
      "TO ADD A HALLWAY: Use the hallway controls to create a hallway.",
      280,
      750
    );
    text("TO DELETE A HALLWAY: Double click", 280, 770);
    text("You can move and rotate hallways on the floor plan.", 280, 790);

    // draws the red close button
    fill("red");
    stroke(0);
    strokeWeight(1);
    ellipse(width / 2 + 220, height / 2 - 300, 22, 22);

    // draws the x of the close button
    fill("white");
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(16);
    text("x", width / 2 + 220, height / 2 - 301);
  }
}
