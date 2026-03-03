const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Digite o valor de um produto : ", (produto) => {
    rl.question(" Digite o valor do desconto do produto: ", (desconto) => {
        
        let valor1 = Number(produto);
        let valor2 = Number(desconto);
        let percentual = valor1 - (valor1 *(valor2 / 100));

    console.log ("O valor total do consumo é : " + (percentual) );

    rl.close();
    });

});