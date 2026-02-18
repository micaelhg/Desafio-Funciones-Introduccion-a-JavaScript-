//Colores a negro:::::::::::::::::::::::::::::::::::::::::
const boxColor1 = document.querySelector("#boxColor1");
const boxColor2 = document.querySelector("#boxColor2");
const boxColor3 = document.querySelector("#boxColor3");
const boxColor4 = document.querySelector("#boxColor4");

boxColor1.addEventListener("click", () => {
    boxColor1.style.backgroundColor = "black"
    console.log("Esta entrando al evento")
})
boxColor2.addEventListener("click", () => {
    boxColor2.style.backgroundColor = "black"
    console.log("Esta entrando al evento")
})
boxColor3.addEventListener("click", () => {
    boxColor3.style.backgroundColor = "black"
    console.log("Esta entrando al evento")
})
boxColor4.addEventListener("click", () => {
    boxColor4.style.backgroundColor = "black"
    console.log("Esta entrando al evento")
})

//Cambio de color::::::::::::::::::::::::::::::::::::::::
const box = document.querySelector("#key")
function cambiaColor(parColor){
    key.style.backgroundColor = parColor;
    console.log("Entra a cambia color")
}
var color = "#9c9c9c"; //Color plomo por defecto.
cambiaColor(color); //Pinta color por defecto
document.addEventListener("keydown", (event) => {
    if (event.key === "a" || event.key === "A") {
        color = "pink";
        cambiaColor(color);
        console.log("pink")
    } else if(event.key === "s" || event.key === "S"){
        color = "orange"
        cambiaColor(color);
        console.log("orange")
        
    } else if(event.key === "d" || event.key === "D"){
        color = "SkyBlue"
        cambiaColor(color); 
        console.log("skyBlue")
    } 
});

//Crear nuevos Div's Box::::::::::::::::::::::::::::::::::::::::
const newBoxesContainer = document.querySelector("#newBoxesContainer")
function creaBox(color) {
    newBoxesContainer.innerHTML += `<div class="containerBox" style="background-color:${color}" ></div>`
    console.log("ENTRA A CREABOX")
}

let newBoxColor = "";
document.addEventListener("keydown", (event) => {
    if (event.key === "q" || event.key === "Q") {
        newBoxColor = "purple";
        creaBox(newBoxColor);
    } else if (event.key === "w" || event.key === "W") {
        newBoxColor = "gray";
        creaBox(newBoxColor);
        
    } else if (event.key === "e" || event.key === "E") {
        newBoxColor = "brown";
        creaBox(newBoxColor);
    }
});