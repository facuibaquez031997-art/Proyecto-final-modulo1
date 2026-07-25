import repositorios from "./data.js";

export function renderizarRepositorios() {
    const contenedor = document.getElementById("contenedor-repo");
    contenedor.innerHTML = ""; //limpia el contenedor.

    repositorios.forEach(repositorio => {
        const card = document.createElement("article");
        card.classList.add("repo-card", "repo-oculto");
        
        card.innerHTML = 
        `
            <h3>${repositorio.nombre}</h3>
            <p>${repositorio.descripcion}</p>
            <iframe src = "${repositorio.enlace}" width="100%" height="400" frameborder="0">Abrir Proyecto</a>
        `;

        contenedor.appendChild(card);
    });
};

renderizarRepositorios();