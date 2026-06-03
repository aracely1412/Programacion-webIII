function paso1() {
  return Promise.resolve("Hola");
}

function paso2() {
  return Promise.resolve("Mundo");
}

async function ejecutar() {
  let res1 = await paso1();
  console.log(res1);

  let res2 = await paso2();
  console.log(res2);
}

ejecutar();