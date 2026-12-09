let input;
let output;
let button;
let textValue = "";
let submitted = false;

function setup() {
  createCanvas(400, 300);

  input = createInput('');
input.position(80, 20);
input.size(150);

input.elt.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    submit();
  }
});
  

  output = createInput('');
  output.position(60, 120);
  output.size(250);
 
  
  button = createButton('Submit');
  button.position(input.x + input.width + 10, 20);
  button.mousePressed(submit);
 
}

function submit() {
  textValue = input.value();
  submitted = true;

  output.value("Your guess: " + textValue);
}



function draw() {
  background(250);

  textSize(14);

  text("How much water do you think CA uses every year?", 40, 70);
  text("Write your guess above and see how far off you are.", 40, 90);

   if (submitted === true) {
  text("The real answer is over 13 million gallons.", 68, 210);
  
}
}

