import { obtenerSeries, eliminarSerie } from "./api.js";
import { renderizarSeries, mostrarError } from "./ui.js";
import { inicializarFormulario, cargarSerieEnFormulario } from "./form.js";

async function cargarSeries() {
  try {
    const series = await obtenerSeries();
    renderizarSeries(series, manejarEliminacion, manejarEdicion);
  } catch (error) {
    console.error(error);
    mostrarError("Ocurrió un error al cargar las series.");
  }
}

async function manejarEliminacion(id) {
  const confirmar = confirm("¿Seguro que deseas eliminar esta serie?");

  if (!confirmar) {
    return;
  }

  try {
    await eliminarSerie(id);
    await cargarSeries();
  } catch (error) {
    alert(error.message);
  }
}

function manejarEdicion(serie) {
  cargarSerieEnFormulario(serie);
}

document.addEventListener("DOMContentLoaded", () => {
  cargarSeries();
  inicializarFormulario(cargarSeries);
});