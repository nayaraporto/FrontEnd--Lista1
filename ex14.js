const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Digite um valor em Dollar : ", (Dollar) => {
        
        let valor1 = Number(Dollar);
        let valor2 = valor1 * 5.29;

    console.log ("O valor em Reais é : " + valor2 );

    
    rl.close();

});