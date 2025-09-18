Usuarios=[
    { id:1, usuario:"maria"},
    { id:2, usuario:"Carlos"},
    { id:3, usuario:"Pedro"}
]


let encuentro= Usuarios.find(n => n.id==2) || {}
console.log(Usuarios);