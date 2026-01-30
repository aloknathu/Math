const randomNumber = Math.floor(Math.random() * 100) + 1;

const userScoreString = "75";
const userScore = Number(userScoreString);

const difference = randomNumber - userScore;

const roundedSquareRoot = Math.round(Math.sqrt(randomNumber));

const piValue = Math.PI;

const implicitResult = "50" * 2;




console.log("Random number :",randomNumber);
console.log("User Score :",userScoreString);
console.log("Difference:", difference);
console.log("Rounded Square Root of User Score:", roundedSquareRoot);
console.log("PI Value:", piValue);
console.log("Implicit Conversion Result:", implicitResult);

