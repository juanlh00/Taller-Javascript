let tareas = [];


function crearTarea(tarea) {
  tareas.push(tarea);
}

function leerTareas() {
  if (tareas.length === 0) {
    console.log("No hay tareas registradas");
  } else {
    console.log("Lista de tareas:");
    for (let i = 0; i < tareas.length; i++) {
      console.log((i + 1) + ". " + tareas[i]);
    }
  }
}


function actualizarTarea(indice, nuevaTarea) {
  if (indice >= 0 && indice < tareas.length) {
    tareas[indice] = nuevaTarea;
  } else {
    console.log("Índice inválido");
  }
}


function eliminarTarea(indice) {
  if (indice >= 0 && indice < tareas.length) {
    tareas.splice(indice, 1);
  } else {
    console.log("Índice inválido");
  }
}

crearTarea("Aprender ingles");
leerTareas();