function miFuncion(arreglo){
    let resultado = {
        mayor: arreglo[0],
        menor: arreglo[0]
    };
    for(let i = 0; i < arreglo.length; i++){
        if(arreglo[i]> resultado.mayor){
            resultado.mayor = arreglo[i];
        }
        if (arreglo[i] < resultado.menor){
            resultado.menor = arreglo[i];
        } 
    }
    return resultado;
}

let obj = miFuncion([3, 1, 5, 4, 2]);
console.log(obj);