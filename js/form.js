import { crearSerie, actualizarSerie, subirImagen } from "./api.js";

let serieEnEdicionId = null;
let imagenActualURL = "";

export function inicializarFormulario(onCambioExitoso) {
  const formulario = document.getElementById("serieForm");
  const botonSubmit = formulario.querySelector("button[type='submit']");

  formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const inputImagen = document.getElementById("imagen");
    const archivoImagen = inputImagen.files[0];

    let imageUrlFinal = imagenActualURL;

    try {
      if (archivoImagen) {
        imageUrlFinal = await subirImagen(archivoImagen);
      }

      const datosSerie = {
        titulo: document.getElementById("titulo").value.trim(),
        genero: document.getElementById("genero").value.trim(),
        anio: Number(document.getElementById("anio").value),
        temporadas: Number(document.getElementById("temporadas").value),
        imagen_url: imageUrlFinal,
        descripcion: document.getElementById("descripcion").value.trim()
      };

      if (serieEnEdicionId === null) {
        await crearSerie(datosSerie);
      } else {
        await actualizarSerie(serieEnEdicionId, datosSerie);
      }

      formulario.reset();
      serieEnEdicionId = null;
      imagenActualURL = "";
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
  document.getElementById("descripcion").value = serie.descripcion || "";
  document.getElementById("imagen").value = "";

  serieEnEdicionId = serie.id;
  imagenActualURL = serie.imagen_url || "";

  const formulario = document.getElementById("serieForm");
  const botonSubmit = formulario.querySelector("button[type='submit']");
  botonSubmit.textContent = "Actualizar serie";
}