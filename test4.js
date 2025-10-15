const  prompt = require ("prompt-sync")();
const num1=prompt("veillez saisir le 1er nombre :");
const num2=prompt("veillez saisir le 2er nombre :");
if (num1>num2){
    console.log (num1) ;
}
else {
    console.log (num2);
}