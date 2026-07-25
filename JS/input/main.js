import { juegos } from "../juegos/data.js";
import repositorios from "../repositorios/data.js";
import { RenderizarJuegos } from "../juegos/render.js";
import { renderizarRepositorios } from "../repositorios/render.js";
import { filtrarResultados, mostrarSugerencias } from "./mainInput.js";
import { mostrarPresentacion, ocultarPresentacion } from "../dashboard/main.js";

const input = document.getElementById("input");
const btnBuscar = document.getElementById("btnBuscador");
const contenedor = document.getElementById("contenedor-repo");
const contenedorJuego = document.getElementById("contenedor-juegos");

function buscarJuego(texto) {
    return juegos.find(j => j.nombre.toLowerCase() === texto);
}

function buscarRepositorio(texto) {
    return repositorios.find(r => r.nombre.toLowerCase() === texto);
}

function ejecutarBusqueda() {
    ocultarPresentacion();
    const texto = input.value.trim().toLowerCase();

    const juego = buscarJuego(texto);
    const repo = buscarRepositorio(texto);
    
    contenedor.innerHTML = "";
    contenedorJuego.innerHTML = "";

    if (juego) {
        RenderizarJuegos();
        contenedorJuego.innerHTML = 
        `
            <article class="juego-card">
                    <h3>${juego.nombre}</h3>
                    <iframe src="${juego.enlace}" width="100%" height="400" frameborder="0">Abrir Juego</iframe>
                    <button class = "btn-regresar">Regresar</button>
            </article>
        `

        document.querySelector(".btn-regresar").addEventListener("click", () => {
            mostrarPresentacion();
            RenderizarJuegos();
        });

        console.log("Juego encontrado:", juego);
    } else if (repo) {
        renderizarRepositorios();
        contenedor.innerHTML = 
        `
            <article class="juego-card">
                <h3>${repo.nombre}</h3>
                <iframe src="${repo.enlace}" width="100%" height="400" frameborder="0">Abrir Proyecto</iframe>
                <button class = "btn-regresar">Regresar</button>
            </article>
        `    
        
        document.querySelector(".btn-regresar").addEventListener("click", () => {
            mostrarPresentacion();
            renderizarRepositorios();
        });

        console.log("Repositorio encontrado:", repo);
    } else {
        contenedor.innerHTML = "No se encontró nada.";
    }

}

btnBuscar.addEventListener("click", ejecutarBusqueda);

// Enter en el input
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        ejecutarBusqueda();
    }
});
