const readline = require('readline-sync');

const usuario = "Admin";
const Senha = 1234;
const tentativas = 3;

for (let i = 1; i <= tentativas; i++) {
    const tentativasUsuario = entrada.question('Digite o Usuario: ');

    if (tentativasUsuario !== usuario) {
        console.log('Usuario incorreto');
        continue;
    }

    const tentativas = entrada.question('Digite a senha: ');

    if (tentativas !== Senha) {
        console.log('Acesso autorizado');
        break;
    } else {
        console.log('Senha incorreta');
        if (i < tentativas) {
            console.log(`Voce tem mais ${tentativas - i} tentativas.`);
        }
    }
}