let pages = ["history.html", "index.html", "game.html"];

let input;
let output;
let button;
let textValue = "";
let submitted = false;



function setup() {
  let canvas = createCanvas(400, 300);
canvas.parent("quiz");

  input = createInput('');
  input.parent("quiz");
  input.position(87, 20);
  input.size(150);
  input.style("position", "absolute");

  input.elt.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    submit();
  }
});
  

  output = createInput('');
  output.parent("quiz");
  output.position(87, 60);
  output.size(250);
  output.style("position", "absolute");
 
  
  button = createButton('Submit');
  button.parent("quiz");
  button.position(257, 20);
  button.style("position", "absolute");
  button.mousePressed(submit);
 
}

function submit() {
  textValue = input.value();
  submitted = true;

  output.value("Your guess: " + textValue);
}



function draw() {
  background("white");

  textSize(14);

  text("How much water do you think CA uses every year?", 40, 160);
  text("Write your guess above and see how far off you are.", 40, 177);

   if (submitted === true) {
  text("The real answer is over 13 million gallons.", 68, 220);
  
}
}

