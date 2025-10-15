const prompt = require ("prompt-sync")();
const clr = prompt("entrez une colore rouge jaune ou vert :");
switch(true){
   case clr == "rouge" :
   console.log("Arrêt") ;
break;
case clr == "jaune" :
console.log("Préparez-vous") ;
break;
case clr == "vert" :
console.log("Allez") ;
break;
}
 