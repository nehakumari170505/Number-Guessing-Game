const max = prompt("Enter your maximum number");

const random = Math.floor(Math.random() * max) + 1;

let guess = prompt("Guess the number");

while(true) {
    if(guess == "quit") {
        break;
    }
    if(guess == random) {
        console.log("You are right! congrats! random number was ", random);
        break;
     }  else if(guess < random) {
        guess = prompt("Your guess was too small. please try again");
     } else {
        guess = prompt("Your guess was too large. please try again");
     }
     
}