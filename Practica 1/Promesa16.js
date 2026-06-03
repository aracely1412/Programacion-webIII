function obtenerNumero() {
  return Promise.resolve(5);
}

function multiplicar(num) {
  return Promise.resolve(num * 2);
}

function sumar(num) {
  return Promise.resolve(num + 10);
}

// Con promesas
obtenerNumero()
  .then(function(n) {
    console.log("Número:", n);
    return multiplicar(n);
  })
  .then(function(m) {
    console.log("Multiplicado:", m);
    return sumar(m);
  })
  .then(function(s) {
    console.log("Resultado final:", s);
  });



// Con async/await
async function ejecutar() {
  let n = await obtenerNumero();
  console.log("Número:", n);

  let m = await multiplicar(n);
  console.log("Multiplicado:", m);

  let s = await sumar(m);
  console.log("Resultado final:", s);

  console.log("Proceso terminado");
}

ejecutar();