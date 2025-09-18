let tareas = [
      "Estudiar JavaScript",
      "Practicar ejercicios",
      "Leer documentación"
    ];

    const root = document.getElementById("root");
    const lista = document.createElement("ul");
    root.appendChild(lista);

    function renderizarTareas() {
      lista.innerHTML = ""; 

      tareas.forEach((tarea, index) => {
        const item = document.createElement("li");
        item.textContent = tarea + " ";

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.dataset.index = index; 

        item.appendChild(btnEliminar);
        lista.appendChild(item);
      });
    }

    lista.addEventListener("click", function (e) {
      if (e.target.tagName === "BUTTON") {
        const indice = e.target.dataset.index;
        tareas.splice(indice, 1);
        renderizarTareas();
      }
    });

    
    renderizarTareas();