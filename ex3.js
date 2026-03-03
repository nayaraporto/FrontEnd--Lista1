const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o valor da temperatura: ", (valor) => {
let n = Number(valor);

console.log("A Conversão de Celsius para Fahrenheit: ");
console.log((valor) * 9/5) + (32);

 rl.close();

});

