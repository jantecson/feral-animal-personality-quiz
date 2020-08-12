//Global Variables
//This is where you will define the variables you will be using in your project.
//#TODO: Create four variables to track each possible quiz outcome
var questionCount = 0;
var raccoonScore = 0;
var ratScore = 0;
var opossumScore = 0;
var skunkScore = 0;


//#TODO: Use the DOM to create variables for the first quiz question.
var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");
var q1a3 = document.getElementById("q1a3");
var q1a4 = document.getElementById("q1a4");


// DOM for second question


// DOM for third question


// DOM for fourth question



//#TODO: Add Event Listeners to your answer choice variables.
q1a1.addEventListener("click", raccoon);
q1a2.addEventListener("click", skunk);
q1a3.addEventListener("click", rat);
q1a4.addEventListener("click", opossum);


function raccoon() {
  raccoonScore += 1;
  questionCount += 1;
}
alert("One Point to Gryffindor!");
}

function rat() {
  ratScore += 1;
  questionCount += 1;
}

function skunk() {
  skunkScore += 1;
  questionCount += 1;
}

function opossum() {
  opossumScore += 1;
  questionCount += 1;
}



//#TODO: Define quiz functions here
function result1(){
  
  
  
}