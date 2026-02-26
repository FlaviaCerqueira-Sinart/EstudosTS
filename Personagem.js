"use strict";
//nome, energia, vida, ataque, defesa
Object.defineProperty(exports, "__esModule", { value: true });
var prompt_sync_1 = require("prompt-sync");
var Personagem = /** @class */ (function () {
    function Personagem(nome, energia, vida, ataque, defesa) {
        this.nome = nome;
        this.energia = energia;
        this.vida = vida;
        this.ataque = ataque;
        this.defesa = defesa;
    }
    return Personagem;
}());
var sansa = new Personagem("Sansa Stark", 100, 40, 20, 20);
// let sansa = new Personagem("Sansa Stark", 100, 40, 20, 20);
var teclado = (0, prompt_sync_1.default)();
var option = 0;
while (option != 9) {
    console.log("+==== Personagem ====+|");
    console.log("|1. Treinar Ataque    |");
    console.log("|2- Treinar Defesa    |");
    console.log("|3- Imprimir atributos|");
    console.log("|9 - Sair             |");
    console.log("|=====================|");
    option = +teclado('Escolha uma opção');
    switch (option) {
        case 1:
            sansa.ataque += 2;
            break;
        case 3:
            console.log("sansa :>>", sansa);
        default:
            break;
    }
}
