const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(" Digite o valor do raio do círculo: ", (raio) => {

     let r = Number(raio);
     const pi =3.14;
     perimetro = 2 * pi *r;

            console.log("A medida do perímetro é: ", perimetro);
            
            rl.close();
});
