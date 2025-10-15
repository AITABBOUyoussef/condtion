const prompt = require("prompt-sync")();
console.log("entrez une annee :");
let annee = Number(prompt()) ;

if( (annee % 4 == 0 && annee % 100 !== 0) || (annee % 400 == 0) ){
    console.log(annee,"est une année bissextile.");
}else {

    console.log(annee,"n'est pas une année bissextile.");
}
