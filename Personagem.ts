//nome, energia, vida, ataque, defesa

import prompt from "prompt-sync";

class Personagem {
     constructor(
          public nome: string,
          public energia: number,
          public vida: number,
          public ataque: number,
          public defesa: number
     ) {
          
     }
}
let sansa: Personagem = new Personagem("Sansa Stark", 100, 40, 20, 20);

// let sansa = new Personagem("Sansa Stark", 100, 40, 20, 20);

let teclado = prompt();
let option: number = 0;
while(option != 9){
     console.log("+==== Personagem ====+|");
     console.log("|1. Treinar Ataque    |");
     console.log("|2- Treinar Defesa    |");
     console.log("|3- Imprimir atributos|");
     console.log("|9 - Sair             |");
     console.log("|=====================|");

     option = +teclado ('Escolha uma opção');

     switch(option){
          case 1:
              sansa.ataque += 2;
               break;
               case 3:
                    console.log("sansa :>>", sansa);
          default:
               break;

}

}