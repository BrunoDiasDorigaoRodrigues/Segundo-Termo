const readline = require('readline-sync');
const Numero1 = readline.questionInt(`Digite o primeiro numero: `);
const Numero2 = readline.questionInt(`Digite o segundo numero: `);
const soma = Numero1 + Numero2;
const subtracao = Numero1 - Numero2;
const multiplicacao = Numero1 * Numero2;
const divisao = Numero1 / Numero2;
const resto = Numero1 % Numero2

console.log(`${Numero1} e ${Numero2} -> Soma: ${soma} | Subtracao: ${subtracao} | Multiplicacao: ${multiplicacao} | Divisao: ${divisao} | Resto: ${resto} `);
