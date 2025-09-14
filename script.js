// ✅ Parte 1: Clase Usuario
class Usuario {
  constructor(nombre, edad, ocupacion) {
    this.nombre = nombre;
    this.edad = parseInt(edad);
    this.ocupacion = ocupacion;
  }

  describir() {
    return `${this.nombre}, ${this.edad} años, ${this.ocupacion}`;
  }

  esAdulto() {
    return this.edad >= 18;
  }
}

// Array global de usuarios
const usuarios = [];

// Referencias al DOM
const form = document.getElementById("formUsuario");
const lista = document.getElementById("listaUsuarios");
const btnAdultos = document.getElementById("filtrarAdultos");
const btnTodos = document.getElementById("mostrarTodos");

// Función para renderizar usuarios
function mostrarUsuarios(arr) {
  lista.innerHTML = "";
  arr.forEach(u => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");
    tarjeta.innerHTML = `
      <h3>${u.nombre}</h3>
      <p>Edad: ${u.edad}</p>
      <p>Ocupación: ${u.ocupacion}</p>
      <p>${u.esAdulto() ? "✅ Mayor de edad" : "⚠️ Menor de edad"}</p>
    `;
    lista.appendChild(tarjeta);
  });
}

// Evento submit del formulario
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const edad = document.getElementById("edad").value;
  const ocupacion = document.getElementById("ocupacion").value;

  const nuevoUsuario = new Usuario(nombre, edad, ocupacion);
  usuarios.push(nuevoUsuario);

  console.table(usuarios);

  mostrarUsuarios(usuarios);

  form.reset();
});

// Botón: mostrar solo adultos
btnAdultos.addEventListener("click", () => {
  const adultos = usuarios.filter(u => u.esAdulto());
  mostrarUsuarios(adultos);
});

// Botón: mostrar todos
btnTodos.addEventListener("click", () => {
  mostrarUsuarios(usuarios);
});
