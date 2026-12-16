const readline = require('readline-sync');
const nome = readline.question("Nome: ")
const idade = readline.questionInt("Idade: ");
const Cidade = readline.question("Cidade: ");

console.log(`Nome: ${nome} | Idade: ${idade} | Cidade: ${Cidade}`);
console.log(`Ola, ${nome}! Voce tem ${idade} anos e mora em ${Cidade}`);