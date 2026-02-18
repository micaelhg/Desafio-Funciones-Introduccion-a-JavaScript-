//Funcion original --> Declaración de funcion
function example(a, b, c) {
    return a + b + c
}

//Funcion transformada a funcion de expresión
const suma = function(a, b, c){
    return a + b + c;
}

//Testing
console.log("Fucion example:"+ example(1,1,1))
console.log("Fucion de expresion suma:"+ suma(1,1,1))