let numeros = [3, 8, 12, 5, 20, 7];

let numerosmayores = numeros.filter(n => n > 6);
console.log(numerosmayores); 

let dobles = numerosmayores.map(n => n * 2);
console.log(dobles);