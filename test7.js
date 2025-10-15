const prompt = require ("prompt-sync")();
const mdp = prompt("Veuillez saisir le mot de passe : ");
const tes=/\d/.test(mdp);
const ts=/[^a-zA-Z0-9\s]/.test(mdp);
if (mdp.length <6 ){
    console.log("Faible");
}
else if (mdp.length>=8 && ts==true){
    console.log("Fort");}
else if (mdp.length>=6 && tes==true ){
    console.log("Moyen");
}