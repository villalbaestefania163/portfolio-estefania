
document.addEventListener("DOMContentLoaded", () => {

    const boton = document.getElementById("saludo-btn");

    if (boton) {
        boton.addEventListener("click", () => {
            alert("Gracias por visitar mi portfolio de videojuegos");
        });
    }

});
