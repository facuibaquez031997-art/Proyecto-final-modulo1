import { juegos } from "./data.js";

export function RenderizarJuegos() {
    const contenedor = document.getElementById("contenedor-juegos");
    contenedor.innerHTML = ""; //limpia el contenedor.

    juegos.forEach(juego => {
        const card = document.createElement("article");
        card.classList.add("juego-card", "oculto");
        
        card.innerHTML = 
        `
            <h3>${juego.nombre}</h3>
            <iframe src = "${juego.enlace}" width="100%" height="400" frameborder="0">Abrir Juego</a>
        `;

        contenedor.appendChild(card);
    });
};

RenderizarJuegos();