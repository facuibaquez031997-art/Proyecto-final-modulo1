import { juegos } from "../juegos/data.js";
import repositorios from "../repositorios/data.js";

const input = document.getElementById("input");
const sugerencias = document.getElementById("sugerencias"); // un <ul> o <div> en tu HTML

function filtrarResultados(texto) {
    const textoLower = texto.toLowerCase();

    // Filtrar juegos y repositorios
    const juegosFiltrados = juegos.filter(j => j.nombre.toLowerCase().includes(textoLower));
    const reposFiltrados = repositorios.filter(r => r.nombre.toLowerCase().includes(textoLower));

    // Combinar resultados
    return [...juegosFiltrados, ...reposFiltrados];
}

function mostrarSugerencias(resultados) {
    sugerencias.innerHTML = ""; // limpiar lista

    if (resultados.length === 0) {
        sugerencias.innerHTML = "<li>No hay coincidencias</li>";
        return;
    }

    resultados.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.nombre;
        li.addEventListener("click", () => {
            input.value = item.nombre; // autocompletar input
            sugerencias.innerHTML = ""; // limpiar lista
        });
        sugerencias.appendChild(li);
    });
}

// Evento input: cada vez que se escribe algo
input.addEventListener("input", () => {
    const texto = input.value.trim();
    if (texto.length > 0) {
        const resultados = filtrarResultados(texto);
        mostrarSugerencias(resultados);
    } else {
        sugerencias.innerHTML = "";
    }
});

export {filtrarResultados, mostrarSugerencias};
