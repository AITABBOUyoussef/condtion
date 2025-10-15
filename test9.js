const prompt = require("prompt-sync")();

let nb = Number(prompt("entrez un nombre  :"));

switch (true) {
  case nb % 3 == 0:
    console.log("Fizz");
    break;

  case nb % 5 == 0:
    console.log("buzz");
    break;

  case nb % 3 == 0 && nb % 5 == 0:
    console.log("FizzBuzz");
    break;

  default:
    console.log(nb);
    break;
}