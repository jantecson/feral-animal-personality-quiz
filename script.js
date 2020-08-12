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
var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");
var q2a3 = document.getElementById("q2a3");
var q2a4 = document.getElementById("q2a4");

// DOM for third question
var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");
var q3a3 = document.getElementById("q3a3");
var q3a4 = document.getElementById("q3a4");

// DOM for fourth question



//#TODO: Add Event Listeners to your answer choice variables.

q1a1.addEventListener("click", raccoon);
q1a2.addEventListener("click", skunk);
q1a3.addEventListener("click", rat);
q1a4.addEventListener("click", opossum);

q2a1.addEventListener("click", skunk);
q2a2.addEventListener("click", rat);
q2a3.addEventListener("click", opossum);
q2a4.addEventListener("click", raccoon);

q3a1.addEventListener("click", raccoon);
q3a2.addEventListener("click", opossum);
q3a3.addEventListener("click", rat);
q3a4.addEventListener("click", skunk);

//the function stuff going crazy yuhhhh

function raccoon() {
  raccoonScore += 1;
  questionCount += 1;
  
  if (questionCount >= 3){
      updateResult();
  }
}

function rat() {
  ratScore += 1;
  questionCount += 1;
  
  if (questionCount >= 3){
      updateResult();
  }
}

function skunk() {
  skunkScore += 1;
  questionCount += 1;
  
  if (questionCount >= 3){
      updateResult();
  }
}

function opossum() {
  opossumScore += 1;
  questionCount += 1;
  
  if (questionCount >= 3){
      updateResult();
  }
}



//#TODO: Define quiz functions here
var result = document.getElementById("result");
function updateResult(){
 if (raccoonScore >= 2){
         result.innerHTML = "Raccoon!!";
 }
 else if(ratScore >=2){
        result.innerHTML = "Rat!!";
 }
 else if(opossumScore >=2){
    result.innerHTML = "Opossum!!";
 }
 else if (skunkScore>= 2){
    result.innerHTML = "Skunk!!";
 }
 else{
    result.innerHTML = "Smh my head... apprently you are not a feral animal. Try again later.";
 }
}

function result1(){
  
  
  
}