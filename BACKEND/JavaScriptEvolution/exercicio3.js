const readline = require('readline-sync');
const preco = readline.questionFloat("Preco: ");
const quantidade = readline.questionInt("Quantidade: ");
const total = (preco*quantidade);

console.log(`Salgado | R$${preco} | Quantiade: ${quantidade} | Total: ${total}`);

