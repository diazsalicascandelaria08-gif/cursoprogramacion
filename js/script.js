// Alerta solo en la página principal (index.html), no en cookies-chocolate.html
if (!window.location.pathname.endsWith("cookies-chocolate.html")) {
  alert("¡Bienvenidos! Preparense para cocinar las mejores recetas dulces.");
}

function modoOscuro() {
  document.body.classList.add("modo-oscuro");
}

function modoDiurno() {
  document.body.classList.remove("modo-oscuro");
}

function datosCreador() {
  alert("Sitio web creado por Candelaria Diaz - Curso de Programación Web Front End (Tramo 1).");
}