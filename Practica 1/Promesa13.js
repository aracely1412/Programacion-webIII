function paso1() {
  return Promise.resolve("Inicio");
}

function paso2() {
  return Promise.resolve(10);
}

function paso3(num) {
  return Promise.resolve(num * 2);
}

function paso4(num) {
  return Promise.resolve(num + 5);
}

async function ejecutar() {
  let res1 = await paso1();
  console.log(res1); // Inicio

  let res2 = await paso2();
  console.log(res2); // 10

  let res3 = await paso3(res2);
  console.log(res3); // 20

  let res4 = await paso4(res3);
  console.log(res4); // 25

  console.log("Fin del proceso");
}

ejecutar();