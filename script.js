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
var q4a1 = document.getElementById("q4a1");
var q4a2 = document.getElementById("q4a2");
var q4a3 = document.getElementById("q4a3");
var q4a4 = document.getElementById("q4a4");

//DOM for fifth question
var q5a1 = document.getElementById("q5a1");
var q5a2 = document.getElementById("q5a2");
var q5a3 = document.getElementById("q5a3");
var q5a4 = document.getElementById("q5a4");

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

q4a1.addEventListener("click", opossum);
q4a2.addEventListener("click", raccoon);
q4a3.addEventListener("click", skunk);
q4a4.addEventListener("click", rat);

q5a1.addEventListener("click", raccoon);
q5a2.addEventListener("click", opossum);
q5a3.addEventListener("click", rat);
q5a4.addEventListener("click", skunk);

//the function stuff going crazy yuhhhh

function raccoon() {
  raccoonScore += 1;
  questionCount += 1;
  
  if (questionCount >= 5){
      updateResult();
  }
}

function rat() {
  ratScore += 1;
  questionCount += 1;
  
  if (questionCount >= 5){
      updateResult();
  }
}

function skunk() {
  skunkScore += 1;
  questionCount += 1;
  
  if (questionCount >= 5){
      updateResult();
  }
}

function opossum() {
  opossumScore += 1;
  questionCount += 1;
  
  if (questionCount >= 5){
      updateResult();
  }
}



//yuhhhhhhhhhh get into it conditionals ah hah ha
var result = document.getElementById("result");
function updateResult(){
 if (raccoonScore >= 3){
         result.innerHTML = "♡ Raccoon!! ♡";
 }
 else if(ratScore >=3){
        result.innerHTML = "♡ Rat!! ♡";
 }
 else if(opossumScore >=3){
    result.innerHTML = "♡ Opossum!! ♡";
 }
 else if (skunkScore>= 3){
    result.innerHTML = "♡ Skunk!! ♡";
 }
 else{
    result.innerHTML = "Smh my head... apprently you are not a feral animal. Try again later :\\";
 }
}

function result1(){
  
  
  
}

//restarting da quiz
var restart = document.getElementById("restart");
restart.addEventListener("click", restartQuiz);
                                  
function restartQuiz() {
  result.innerHTML = "Your result is..."; 
  questionCount = 0; 
  raccoonScore = 0;
  ratScore = 0;
  opossumScore = 0;
  skunkScore = 0;
  enableQuestions(); 
}

//disabling buttons after choosing something :o
function disableQ1() {
  q1a1.disabled = true;
  q1a2.disabled = true;
  q1a3.disabled = true;
  q1a4.disabled = true;
}

q1a1.addEventListener("click", disableQ1);
q1a2.addEventListener("click", disableQ1);
q1a3.addEventListener("click", disableQ1);
q1a4.addEventListener("click", disableQ1);

function disableQ2() {
  q2a1.disabled = true;
  q2a2.disabled = true;
  q2a3.disabled = true;
  q2a4.disabled = true;
}

q2a1.addEventListener("click", disableQ2);
q2a2.addEventListener("click", disableQ2);
q2a3.addEventListener("click", disableQ2);
q2a4.addEventListener("click", disableQ2);

function disableQ3() {
  q3a1.disabled = true;
  q3a2.disabled = true;
  q3a3.disabled = true;
  q3a4.disabled = true;
}

q3a1.addEventListener("click", disableQ3);
q3a2.addEventListener("click", disableQ3);
q3a3.addEventListener("click", disableQ3);
q3a4.addEventListener("click", disableQ3);

function disableQ4() {
  q4a1.disabled = true;
  q4a2.disabled = true;
  q4a3.disabled = true;
  q4a4.disabled = true;
}

q4a1.addEventListener("click", disableQ4);
q4a2.addEventListener("click", disableQ4);
q4a3.addEventListener("click", disableQ4);
q4a4.addEventListener("click", disableQ4);

function disableQ5() {
  q5a1.disabled = true;
  q5a2.disabled = true;
  q5a3.disabled = true;
  q5a4.disabled = true;
}

q5a1.addEventListener("click", disableQ5);
q5a2.addEventListener("click", disableQ5);
q5a3.addEventListener("click", disableQ5);
q5a4.addEventListener("click", disableQ5);

function enableQuestions() {
  q1a1.disabled = false;
  q1a2.disabled = false;
  q1a3.disabled = false;
  q1a4.disabled = false;
  q2a1.disabled = false;
  q2a2.disabled = false;
  q2a3.disabled = false;
  q2a4.disabled = false;
  q3a1.disabled = false;
  q3a2.disabled = false;
  q3a3.disabled = false;
  q3a4.disabled = false;
  q4a1.disabled = false;
  q4a2.disabled = false;
  q4a3.disabled = false;
  q4a4.disabled = false;
  q5a1.disabled = false;
  q5a2.disabled = false;
  q5a3.disabled = false;
  q5a4.disabled = false;
}