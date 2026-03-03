const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Valor da nota1: ", (valor1) => {
    rl.question("Valor da nota2: ", (valor2) => {
        rl.question("Valor da nota3: ", (valor3) => {

            let n1 = Number(valor1);
            let n2 = Number(valor2);
            let n3 = Number(valor3);

            console.log("A média aritmética das notas é: ")
            console.log ((n1 + n2 + n3) / 3)

        })
    })
     rl.close();
});