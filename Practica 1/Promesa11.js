let promesa = new Promise(function(resolve){
    resolve(2);
});

promesa
.then(function(num){
    return num * 2;
})
.then(function(num){
    return num * 3;
})
.then(function(resultado){
    console.log(resultado);
});