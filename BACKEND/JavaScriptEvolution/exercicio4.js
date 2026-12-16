const readline = require('readline-sync');
const nome = readline.question("Nome: ");
const nota1 = readline.questionInt("Nota: ");
const nota2 = readline.questionInt("Nota: ");
const nota3 = readline.questionInt("Nota: ");
const nota4 = readline.questionInt("Nota: ");
const media1 = nota1+nota2+nota3+nota4;
const media2 = media1 / 4;

console.log(`${nome} | ${nota1}, ${nota2}, ${nota3}, ${nota4} -> Media: ${media2}`);

