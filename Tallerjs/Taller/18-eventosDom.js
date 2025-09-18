const tareas = [
  "Estudiar JavaScript",
  "Practicar ejercicios",
  "Leer documentación"
];

const root = document.getElementById("root");

const lista = document.createElement("ul");

tareas.forEach(tarea => {
  const item = document.createElement("li");
  item.textContent = tarea;

  // Crear botón eliminar
  const boton = document.createElement("button");
  boton.textContent = "Eliminar";

  // Evento de clic en el botón
  boton.addEventListener("click", () => {
    lista.removeChild(item);
  });

  item.appendChild(boton);
  lista.appendChild(item);
});

root.appendChild(lista);