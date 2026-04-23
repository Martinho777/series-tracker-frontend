import { crearSerie, actualizarSerie } from "./api.js";

let serieEnEdicionId = null;

export function inicializarFormulario(onCambioExitoso) {
  const formulario = document.getElementById("serieForm");
  const botonSubmit = formulario.querySelector("button[type='submit']");

  formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const datosSerie = {
      titulo: document.getElementById("titulo").value.trim(),
      genero: document.getElementById("genero").value.trim(),
      anio: Number(document.getElementById("anio").value),
      temporadas: Number(document.getElementById("temporadas").value),
      imagen_url: document.getElementById("imagen").value.trim(),
      descripcion: document.getElementById("descripcion").value.trim()
    };

    try {
      if (serieEnEdicionId === null) {
        await crearSerie(datosSerie);
      } else {
        await actualizarSerie(serieEnEdicionId, datosSerie);
      }

      formulario.reset();
      serieEnEdicionId = null;
      botonSubmit.textContent = "Guardar serie";
      onCambioExitoso();
    } catch (error) {
      alert(error.message);
    }
  });
}

export function cargarSerieEnFormulario(serie) {
  document.getElementById("titulo").value = serie.titulo;
  document.getElementById("genero").value = serie.genero;
  document.getElementById("anio").value = serie.anio;
  document.getElementById("temporadas").value = serie.temporadas;
  document.getElementById("imagen").value = serie.imagen_url || "";
  document.getElementById("descripcion").value = serie.descripcion || "";

  serieEnEdicionId = serie.id;

  const formulario = document.getElementById("serieForm");
  const botonSubmit = formulario.querySelector("button[type='submit']");
  botonSubmit.textContent = "Actualizar serie";
}