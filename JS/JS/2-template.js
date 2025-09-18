

function Rol(usuario){
    return `${usuario.Nombre} tiene el rol de ${usuario.Rol}`;
}

const usuario={
    Nombre:"Ana",
    Rol:"Administrador"
};

console.log(Rol(usuario));



