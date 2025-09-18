const productos = [
  { id: 1, nombre: 'Laptop' },
  { id: 2, nombre: 'Mouse' },
  { id: 3, nombre: 'Teclado' }
];

function getProducto(id) {
  return new Promise((resolve, reject) => {
    const producto = productos.find(p => p.id === id);

    if (producto) {
      resolve(producto);
    } else {
      reject(new Error(`Producto con id ${id} no encontrado.`));
    }
  });
}
getProducto(1)
  .then(prod => {
    console.log('Producto encontrado:', prod);
  })
  .catch(err => {
    console.log('Error:', err.message);
  });