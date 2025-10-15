const prompt = require("prompt-sync")();

const NomDutilisateur = "admin";
const MotdePasse = "1234";

let Nom = prompt("entrez votre nom  :");
let moteDepasse = prompt("entrez votre mote de passe  :");

if (Nom == NomDutilisateur && moteDepasse == MotdePasse) {
  console.log("Bienvenue Admin");
} else if (Nom == NomDutilisateur && moteDepasse != MotdePasse) {
  console.log("Mot de passe incorrect");
} else if (Nom != NomDutilisateur && moteDepasse == MotdePasse) {
  console.log("Mot de Utilisateur introuvable");
} 