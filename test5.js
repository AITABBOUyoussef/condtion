const  prompt = require ("prompt-sync")();
const note = prompt("entrez une note :");
switch(true){
    case note > 100:
        console.log("Ne depassez pas 100");
        break;
        case note <= 100 && note >= 90 :
            console.log("a");
             break;
        case  note >= 80 :    
          console.log("b");
           break;
          case  note >= 70 :    
          console.log("c");
           break;
          case  note >= 60 :    
          console.log("d");
           break;
          case  note < 60 :    
          console.log("f");
          break;
}
