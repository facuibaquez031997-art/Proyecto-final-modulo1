import repositorios from "./data.js";
import { renderizarRepositorios } from "./render.js";
import { mostrarPresentacion, ocultarPresentacion } from "../dashboard/main.js";

const buttons = document.querySelectorAll(".btn-rep");

document.querySelector("details:nth-of-type(1)").addEventListener("toggle", function() {
    if(this.open) {
        ocultarPresentacion();
        renderizarRepositorios();
    };
});

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const nombre = btn.textContent.trim();
        const repoEncontrado = repositorios.find(r => r.nombre === nombre);
        if (repoEncontrado) {
            const contenedor = document.getElementById("contenedor-repo");
            contenedor.innerHTML = `
                <article class="repo-card">
                    <h3>${repoEncontrado.nombre}</h3>
                    <p>${repoEncontrado.descripcion}</p>
                    <iframe src="${repoEncontrado.enlace}" width="100%" height="400" frameborder="0">Abrir Proyecto</iframe>
                    <button class = "btn-regresar">Regresar</button>
                </article>
            `;
            
            document.querySelector(".btn-regresar").addEventListener("click", () => {
                mostrarPresentacion();
                renderizarRepositorios();
            });
        }
    });
});
