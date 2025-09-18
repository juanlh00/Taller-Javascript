   productos=
 [
     { nombre: "Teclado", precio: 60 },
     { nombre: "Monitor", precio: 200 },
     { nombre: "Mouse", precio: 25 }
]

productos.sort((a,b) => a.precio - b.precio);
console.log(productos);
