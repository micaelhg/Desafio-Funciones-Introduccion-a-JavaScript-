//Funcion original (funcion de expresion)
let suma = function (a, b) {
    return a+b
}

//Funcion Arrow
let sumaArrow = (a, b) => a + b;

//Testing
console.log("Fucion original:"+ suma(1,1))
console.log("Fucion Arrow:"+ sumaArrow(1,1))