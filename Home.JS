  // Datos simulados
    const productos = {
      papeleria: [
        { nombre: "Libro", precio: "$45" },
        { nombre: "Pluma de arcoiris", precio: "$10" },
        { nombre: "Resaltador", precio: "$20" }
      ],
      electronica: [
        { nombre: "Calculadora cientifica", precio: "$350" },
        { nombre: "USB 64GB", precio: "$120" },
        { nombre: "Audífonos inalambricos", precio: "$250" }
      ],
      snacks: [
        { nombre: "Galletas", precio: "$15" },
        { nombre: "Jugo de manzana", precio: "$20" },
        { nombre: "Papas", precio: "$18" }
      ]
    };

    function mostrarProductos(categoria) {
      const contenedor = document.getElementById("contenido");
      contenedor.innerHTML = "";
      productos[categoria].forEach(p => {
        const div = document.createElement("div");
        div.className = "producto";
        div.innerHTML = `<strong>${p.nombre}</strong> - ${p.precio}`;
        contenedor.appendChild(div);
      });
    }

    // Registrar Service Worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js")
        .then(() => console.log("Service Worker registrado."))
        .catch(err => console.error("Error al registrar SW:", err));
    }