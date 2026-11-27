var boton = document.getElementById("boton-mensaje");
var mensaje = document.getElementById("mensaje");

boton.onclick = function () {
    mensaje.hidden = !mensaje.hidden;
};