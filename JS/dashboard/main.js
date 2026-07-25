const presentacion = document.querySelector(".presentacion");
const btnDash = document.querySelector("btn-dash");

window.addEventListener("DOMContentLoaded", () => {
    mostrarPresentacion();
});

// btnDash.addEventListener("click", mostrarPresentacion);

export function mostrarPresentacion() {
    presentacion.style.display = "block";
};

export function ocultarPresentacion() {
    presentacion.style.display = "none";
};