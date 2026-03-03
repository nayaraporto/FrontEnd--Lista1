const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Digite um valor em Reais : ", (Real) => {
        
        let valor1 = Number(Real);
        let Dollar = valor1 / 5.29;

    console.log ("O valor em Dollar é : " + (Dollar) );

    
    rl.close();

});