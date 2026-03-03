const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Valor da nota1: ", (n1) => {
    rl.question("Valor da nota2: ", (n2) => {
        rl.question("Valor da nota3: ", (n3) => {

           let valor1 = Number(n1);
           let valor2 = Number(n2);
           let valor3 = Number(n3);

            let media = ((n1 * 2) + (n2 * 3) + (n3 * 5)) / 10;

            console.log("A média ponderada das notas é: " + (media));
            
              rl.close();

        });
    });
    
});