const posts = [
  { id: 1, titulo: "Primer post", contenido: "Este es el primer post" },
  { id: 2, titulo: "Segundo post", contenido: "Este es el segundo post" },
];

function obtenerPosts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(posts);
    }, 1000); 
  });
}

function obtenerPostPorId(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const post = posts.find(p => p.id === id);
      if (post) {
        resolve(post);
      } else {
        reject(new Error(`Post con id ${id} no encontrado.`));
      }
    }, 1000);
  });
}

function agregarPost(nuevoPost) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!nuevoPost.titulo || !nuevoPost.contenido) {
        reject(new Error("El post debe tener título y contenido."));
        return;
      }

      const nuevoId = posts.length ? posts[posts.length - 1].id + 1 : 1;
      const postCompleto = { id: nuevoId, ...nuevoPost };

      posts.push(postCompleto);
      resolve(postCompleto);
    }, 1000);
  });
}

async function mostrarPosts() {
  const todos = await obtenerPosts();
  console.log('📋 Todos los posts:', todos);
}
mostrarPosts();