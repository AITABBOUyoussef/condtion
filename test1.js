const prompt = require ("prompt-sync")();
const num = prompt("veullez saisir le nombre : ");
if (num%2==0){
    console.log("le nombre et pair");
}
else {
    console.log("le nombre est impair");
}
