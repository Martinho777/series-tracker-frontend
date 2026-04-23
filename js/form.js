import { crearSerie } from "./api.js";

export function inicializarFormulario(onSerieCreada) {
  const formulario = document.getElementById("serieForm");

  formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nuevaSerie = {
      titulo: document.getElementById("titulo").value.trim(),
      genero: document.getElementById("genero").value.trim(),
      anio: Number(document.getElementById("anio").value),
      temporadas: Number(document.getElementById("temporadas").value),
      imagen_url: document.getElementById("imagen").value.trim(),
      descripcion: document.getElementById("descripcion").value.trim()
    };

    try {
      await crearSerie(nuevaSerie);
      formulario.reset();
      onSerieCreada();
    } catch (error) {
      alert(error.message);
    }
  });
}