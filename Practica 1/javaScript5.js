function miFuncion(cadena) {
  let invertido = "";

  for (let i = cadena.length - 1; i >= 0; i--) {
    invertido += cadena[i];
  }

  if (cadena === invertido) {
    return true;
  } else {
    return false;
  }
}

console.log(miFuncion("oruro")); 
console.log(miFuncion("hola")); 