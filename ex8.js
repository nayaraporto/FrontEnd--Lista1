const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Digite o valor do salário: ", (salário) => {
   salário = Number(salário);

     let total = salário + (salário * 0.10);

    console.log ("O salário com 10% de bônus é de: " + total );
    
    rl.close();

});