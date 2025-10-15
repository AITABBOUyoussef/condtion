const prompt = require ("prompt-sync")();
const num = prompt("veullez saisir le nombre : ");
if (num==0){
    console.log("nul");
}
else if (num>0){
    console.log(" Positif");
}
else {
    console.log("Négatif");
}