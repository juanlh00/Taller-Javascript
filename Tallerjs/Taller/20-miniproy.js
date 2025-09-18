// ======================
// Carrito de Compras - Simulación
// ======================

// Lista de productos disponibles
const productos = [
  { id: 1, nombre: "Mouse", precio: 25 },
  { id: 2, nombre: "Teclado", precio: 60 },
  { id: 3, nombre: "Monitor", precio: 200 }
];

// Estructuras para carrito
const carrito = [];
const carritoIds = new Set();

// Renderizar lista de productos en el HTML
function renderProductos() {
  const ul = document.getElementById("productosList");
  if (!ul) return; // seguridad

  ul.innerHTML = "";
  productos.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.nombre} — $${p.precio} `;

    const btn = document.createElement("button");
    btn.textContent = "Añadir";
    btn.addEventListener("click", () => {
      agregarAlCarrito(p.id);
    });

    li.appendChild(btn);
    ul.appendChild(li);
  });
}

// Agregar producto al carrito
function agregarAlCarrito(id) {
  const producto = productos.find(x => x.id === id);
  if (!producto) {
    alert("Producto no encontrado.");
    return;
  }

  if (carritoIds.has(id)) {
    alert("Ese producto ya está en el carrito.");
    return;
  }

  carrito.push(producto);
  carritoIds.add(id);
  actualizarVistaCarrito();
}

// Mostrar carrito en el HTML
function actualizarVistaCarrito() {
  const ul = document.getElementById("carritoList");
  const totalEl = document.getElementById("total");
  if (!ul || !totalEl) return; // seguridad

  ul.innerHTML = "";
  carrito.forEach((p, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${p.nombre} — $${p.precio}`;
    ul.appendChild(li);
  });

  const total = carrito.reduce((s, p) => s + p.precio, 0);
  totalEl.textContent = `Total: $${total.toFixed(2)}`;
}

// ======================
// Inicializar al cargar
// ======================
document.addEventListener("DOMContentLoaded", () => {
  renderProductos();
  actualizarVistaCarrito();
});