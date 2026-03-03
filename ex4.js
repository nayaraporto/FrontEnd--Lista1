const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite qual o seu Peso (kG): ", (valor1) => {
    rl.question("Digite qual a sua altura (M):", (valor2) => {

        let n1 = Number(valor1);
        let n2 = Number(valor2);

        console.log("Seu IMC é: ");
        console.log(valor1 / (valor2 * valor2));

    })
     rl.close();
  
});