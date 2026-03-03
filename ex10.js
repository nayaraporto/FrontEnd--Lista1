const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Digite o valor da altura :", (valor1) => {
    rl.question(" Digite o valor da largura : ", (valor2) => {
        rl.question(" Digite o valor do comprimento :", (valor3) => {

            let altura = Number(valor1);
            let largura = Number(valor2);
            let comprimento = Number(valor3);

            console.log("O valor do volume é: ");
            console.log(Volume = valor1 * valor2 * valor3);
            rl.close();
        });
    });
});
