//let battersea;
let img;
let coordinates;
let locations;
//let wandle;
let rings = [];

async function setup() {
        img = await loadImage('assets/new wandle.png');
      img3 = await loadImage('assets/new wandle.png');
    coordinates = await loadTable('assets/coordinates.csv', ',', 'header');
    locations = await loadTable('assets/wandle_air.csv', ',', 'header');
    createCanvas(1500, 900);
    angleMode(DEGREES);

}

function draw() {
background(86, 113, 148);
//image(img3, 0, -100, 1500, 1000);
image(img3, 0, -100, 1500, 1000);
//console.log(cols[0])
//fill("rgb(93, 176, 212)")
let cent = 750
let peak = 700

    //console.log(battersea)
    //console.log(battersea.pm2p5);
    let numRows = locations.getRowCount();
    let gap = 5.5;
    let heightMod = 0.5;

let x = coordinates.getColumn('X');
let y = coordinates.getColumn('Y');
    let voc = locations.getColumn('voc');
    let humi = locations.getColumn('humidity');
    let co2 = locations.getColumn('co2');
    let temp = locations.getColumn('temp');
    let pm2 = locations.getColumn('pm2p5');
    let pm1 = locations.getColumn('pm1');
    let nox = locations.getColumn('nox');
//console.log(voc[1])
//console.log(locations.getColumn('voc'));





    for (let i = 0; i < numRows; i++) {
        //noStroke();
        //fill(9, 102, 93, 100);
        stroke(0);
        strokeWeight(2);
        noFill();
        circle(x[i], y[i], 10);

    }

 
//console.log(battersea.rows[186])
//console.log(voc)
push()
strokeWeight(1)
//text(mouseX + ',' + mouseY, mouseX, mouseY)
pop()
noStroke()
fill(200)
rect(1250, 640, 160, 240)
let opaci = 175;
textSize(18)
stroke(3, 145, 20);
fill(3, 145, 20);
text('VOC', 1280, 690);
stroke(54, 184, 31);
fill(54, 184, 31);
text('Humidity', 1280, 715);
stroke(125, 235, 47);
fill(125, 235, 47);
text('Co2', 1280, 740);
stroke(150, 237, 88);
fill(150, 237, 88);
text('Temperature', 1280, 765);
stroke(194, 242, 160);
fill(194, 242, 160);
text('pm2p5', 1280, 790);
stroke(219, 245, 201);
fill(219, 245, 201);
text('pm1', 1280, 815);
stroke(237, 247, 230);
fill(237, 247, 230);
text('NOX', 1280, 840);

    for (let i = 0; i < numRows; i++) {
        noStroke();
        //fill(9, 102, 93, 100);
        fill(3, 145, 20, opaci);
        strokeWeight(2);
        arc(x[i], y[i], (voc[i]/2), (voc[i]/2), (360/7), (360/7)*2);
        fill(54, 184, 31, opaci);
        arc(x[i], y[i], (humi[i]), (humi[i]), (360/7)*2, (360/7)*3);
        fill(125, 235, 47, opaci);
        arc(x[i], y[i], (co2[i])/4, (co2[i])/4, (360/7)*3, (360/7)*4);
        fill(150, 237, 88, opaci);
        arc(x[i], y[i], (temp[i])*3, (temp[i])*3, (360/7)*4, (360/7)*5);
        fill(194, 242, 160, opaci);
        arc(x[i], y[i], (pm2[i])*15, (pm2[i])*15, (360/7)*5, (360/7)*6);
        fill(219, 245, 201, opaci);
        arc(x[i], y[i], (pm1[i])*15, (pm1[i])*15, (360/7)*6, (360/7)*7);
        fill(237, 247, 230, opaci);
        arc(x[i], y[i], (nox[i]*30), (nox[i]*30), (360/7)*7, (360/7));
        //noStroke();
        //fill(9, 102, 93, 100);
        stroke(3, 145, 20, opaci);
        strokeWeight(2);
        noFill();
        circle(x[i], y[i], (voc[i]/2));
        stroke(54, 184, 31, opaci);
        circle(x[i], y[i], (humi[i]));
        stroke(125, 235, 47, opaci);
        circle(x[i], y[i], (co2[i])/4);
        stroke(150, 237, 88, opaci);
        circle(x[i], y[i], (temp[i])*3);
        stroke(194, 242, 160, opaci);
        circle(x[i], y[i], (pm2[i])*15);
        stroke(219, 245, 201, opaci);
        circle(x[i], y[i], (pm1[i])*15);
        stroke(237, 247, 230, opaci);
        circle(x[i], y[i], (nox[i]*30));
      fill(2);
      circle(x[i], y[i], 5);
    }

  // Add a new ring every 30 frames
  if (frameCount % 60 === 0) {
    rings.push(new Ring(width /2, height / 2));
  }

  // Update and display all rings
  for (let i = rings.length - 1; i >= 0; i--) {
    rings[i].update();
    rings[i].show();
    
    // Remove rings that are off-screen
    if (rings[i].isDead()) {
      rings.splice(i, 1);
    }
  }

stroke(0)
let cRadius = 30;

  for (let i = 0; i < numRows; i++) {
    if (dist(mouseX, mouseY, x[i], y[i]) < cRadius) {
      noStroke();
      fill(255, 75);
      rect(mouseX, mouseY-35, 125, 140);
      textSize(12)
      stroke(0)
      strokeWeight(1)
      fill(0); // Turn green when hovered
      text('Location: ' + [i+1], mouseX+10, mouseY-15);
      text('VOC: ' + voc[i], mouseX+10, mouseY);
      text('Humidity: ' + humi[i], mouseX+10, mouseY+15);
      text('Co2: ' + co2[i], mouseX+10, mouseY+30);
      text('Temperature: ' + temp[i], mouseX+10, mouseY+45);
      text('pm2p5: ' + pm2[i], mouseX+10, mouseY+60);
      text('pm1: ' + pm1[i], mouseX+10, mouseY+75);
      text('NOX: ' + nox[i], mouseX+10, mouseY+90);
    }
  }

}

class Ring {

  constructor(x, y) {
    this.diameter = 0;
    this.opacity = 255;
  }

  update() {
    this.diameter += 0.5;
    //this.opacity -= 1; // Fade out
  }

  show() {
    let numRows = locations.getRowCount();
    let gap = 5.5;
    let heightMod = 0.5;
    let x = coordinates.getColumn('X');
    let y = coordinates.getColumn('Y');
    let voc = locations.getColumn('voc');
    let humi = locations.getColumn('humidity');
    let co2 = locations.getColumn('co2');
    let temp = locations.getColumn('temp');
    let pm2 = locations.getColumn('pm2p5');
    let pm1 = locations.getColumn('pm1');
    let nox = locations.getColumn('nox');
    
    for (let i = 0; i < numRows; i++) {
    stroke(3, 145, 20, this.opacity);
    noFill()
    if (this.diameter > voc[i]) {
    }else {
    arc(x[i], y[i], (this.diameter), (this.diameter), (360/7), (360/7)*2);
    }
    stroke(54, 184, 31, this.opacity);
    //translate(0, -1)
    if (this.diameter > (humi[i]*2)) {
    }else {
    arc(x[i], y[i], (this.diameter), (this.diameter), (360/7)*2, (360/7)*3);
    }
       stroke(125, 235, 47, this.opacity);
    if (this.diameter > (co2[i]/2)) {
    }else {
    arc(x[i], y[i], (this.diameter), (this.diameter), (360/7)*3, (360/7)*4);
    }
    stroke(150, 237, 88, this.opacity);
    if (this.diameter > (temp[i]*6)) {
    }else {
    arc(x[i], y[i], (this.diameter), (this.diameter), (360/7)*4, (360/7)*5);
    }
    stroke(194, 242, 160, this.opacity);
    if (this.diameter > (pm2[i]*25)) {
    }else {
    arc(x[i], y[i], (this.diameter), (this.diameter), (360/7)*5, (360/7)*6);
    }
    stroke(219, 245, 201, this.opacity);
    if (this.diameter > (pm1[i]*25)) {
    }else {
    arc(x[i], y[i], (this.diameter), (this.diameter), (360/7)*6, (360/7)*7);
    }
    stroke(237, 247, 230, this.opacity);
    if (this.diameter > (nox[i]*60)) {
    }else {
    arc(x[i], y[i], (this.diameter), (this.diameter), (360/7)*7, (360/7));
    }
}

}

  isDead() {
    return this.opacity <= 0;
  }


  

}



