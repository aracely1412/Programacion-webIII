function obtenerPersona() {
  return new Promise(function(resolve) {
    setTimeout(function() {
      resolve({ nombre: "Ana", edad: 21 });
    }, 2000);
  });
}

function usarCallback(callback) {
  obtenerPersona().then(function(persona) {
    callback(persona);
  });
}

usarCallback(function(p) {
  console.log("Nombre:", p.nombre);
  console.log("Edad:", p.edad);
});