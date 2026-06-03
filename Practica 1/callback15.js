function obtenerPersona(callback) {
  setTimeout(function() {
    callback({ nombre: "Luis", edad: 25 });
  }, 2000);
}

function obtenerPersonaPromesa() {
  return new Promise(function(resolve) {
    obtenerPersona(function(persona) {
      resolve(persona);
    });
  });
}

// Uso
obtenerPersonaPromesa().then(function(p) {
  console.log("Nombre:", p.nombre);
  console.log("Edad:", p.edad);
});