import { RenderizarJuegos } from "./render.js";
import { juegos } from "./data.js";
import { mostrarPresentacion, ocultarPresentacion } from "../dashboard/main.js";

const buttons = document.querySelectorAll(".btn");

document.querySelector("details:nth-of-type(2)").addEventListener("toggle", function() {
    if(this.open) {
        ocultarPresentacion();
        RenderizarJuegos();
    };
});

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const nombre = btn.textContent.trim();
        const juegoEncontrado = juegos.find(j => j.nombre === nombre);
        if (juegoEncontrado) {
            const contenedor = document.getElementById("contenedor-juegos");
            contenedor.innerHTML = `
                <article class="juego-card">
                    <h3>${juegoEncontrado.nombre}</h3>
                    <iframe src="${juegoEncontrado.enlace}" width="100%" height="400" frameborder="0">Abrir Juego</iframe>
                    <button class = "btn-regresar">Regresar</button>
                </article>
            `;
            
            document.querySelector(".btn-regresar").addEventListener("click", () => {
                mostrarPresentacion();
                RenderizarJuegos();
            });
        }
    });
});

