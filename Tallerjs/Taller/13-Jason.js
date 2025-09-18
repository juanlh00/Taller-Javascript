
const usuario = {
  nombre: "Ana",
  edad: 28,
  email: "ana@example.com"
};

const usuarioJSON = JSON.stringify(usuario);

localStorage.setItem('usuario', usuarioJSON);

const usuarioGuardadoJSON = localStorage.getItem('usuario');

const usuarioRecuperado = JSON.parse(usuarioGuardadoJSON);

console.log(usuarioRecuperado);