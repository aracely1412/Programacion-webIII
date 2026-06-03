function miFuncion(cadena){
    let invertido = "";
    for(let i = cadena.length -1; i >= 0; i--){
        invertido += cadena[i];
    }
    return invertido;
}
let cad = miFuncion("abcd");
console.log(cad);