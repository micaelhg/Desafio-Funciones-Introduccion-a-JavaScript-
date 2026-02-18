//Codigo original::::::::::::::::::::::

/* function pintar() {
    ele.style.backgroundColor = 'yellow'
}

const ele = document.getElementById("ele1")
ele.addEventListener("click", pintar); */



// Solucion 2.2::::::::::::::::::::::::::

/* const ele = document.getElementById("ele1")
ele.addEventListener("click", function () {
    ele.style.backgroundColor = 'yellow'
}); */



// Solucion 2.3::::::::::::::::::::::::::

function pintar(color) {
    ele.style.backgroundColor = color;
}

const ele = document.getElementById("ele1")
ele.style.backgroundColor = "green";
ele.addEventListener("click", function () {
    pintar("yellow")
});
