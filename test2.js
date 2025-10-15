const prompt = require ("prompt-sync")();
const age = prompt("veullez saisir age : ");
if(age>=18){
    console.log("Éligibldeux e au vote");
}
else{
    console.log("Non éligible");
}