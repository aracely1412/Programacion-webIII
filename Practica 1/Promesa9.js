let promesa = new Promise(function(resolve) {
  setTimeout(function() {
    resolve("Exito");
  }, 2000);
});

promesa.then(function(res) {
  console.log(res);
});