let persona = { nombre: "Camilo", edad: 25, profesion:"Doctor" };
let personaCopia = {...persona, padre:"Ignacio" };

console.log(personaCopia);

function Promedio(...numeros){

    const suma= numeros.reduce((acc,n) => acc + n, 0)
    return suma/numeros.length;

};

console.log(Promedio(2,3,4,5));