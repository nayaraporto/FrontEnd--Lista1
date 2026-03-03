const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Digite o valor do consumo em kWh : ", (n1) => {
    rl.question(" Digite o valor do kWh: ", (n2) => {
        
        let valor1 = Number(n1);
        let valor2 = Number(n2);
        let media = valor1 * valor2;

    console.log ("O valor total do consumo é : " + (media));

    rl.close();

    });
});
 