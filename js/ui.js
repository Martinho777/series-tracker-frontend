export function renderizarSeries(series, onEliminar, onEditar) {
  const contenedor = document.getElementById("listaSeries");

  contenedor.innerHTML = "";

  if (!series || series.length === 0) {
    contenedor.innerHTML = "<p>No hay series registradas.</p>";
    return;
  }

  series.forEach((serie) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-serie";

    tarjeta.innerHTML = `
      <img src="${serie.imagen_url || 'https://via.placeholder.com/300x450?text=Sin+imagen'}" alt="Portada de ${serie.titulo}">
      <div class="tarjeta-contenido">
        <h3>${serie.titulo}</h3>
        <p><strong>Género:</strong> ${serie.genero}</p>
        <p><strong>Año:</strong> ${serie.anio}</p>
        <p><strong>Temporadas:</strong> ${serie.temporadas}</p>
        <p>${serie.descripcion || "Sin descripción disponible."}</p>
        <div class="acciones-tarjeta">
          <button class="btn-editar" data-id="${serie.id}">Editar</button>
          <button class="btn-eliminar" data-id="${serie.id}">Eliminar</button>
        </div>
      </div>
    `;

    const botonEditar = tarjeta.querySelector(".btn-editar");
    const botonEliminar = tarjeta.querySelector(".btn-eliminar");

    botonEditar.addEventListener("click", () => {
      onEditar(serie);
    });

    botonEliminar.addEventListener("click", () => {
      onEliminar(serie.id);
    });

    contenedor.appendChild(tarjeta);
  });
}

export function mostrarError(mensaje) {
  const contenedor = document.getElementById("listaSeries");
  contenedor.innerHTML = `<p>${mensaje}</p>`;
}