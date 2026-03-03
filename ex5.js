const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Digite o valor da altura:", (valor1) => {
    rl.question(" Digite o valor da base : ", (valor2) => {

        let n1 = Number(valor1);
        let n2 = Number(valor2);

        console.log("O valor da Área do Triangulo é: ");
        console.log(Área = n1 * n2);
    })
    rl.close();
})