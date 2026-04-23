import { obtenerSeries } from "./api.js";
import { renderizarSeries, mostrarError } from "./ui.js";
import { inicializarFormulario } from "./form.js";

async function cargarSeries() {
  try {
    const series = await obtenerSeries();
    renderizarSeries(series);
  } catch (error) {
    console.error(error);
    mostrarError("Ocurrió un error al cargar las series.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  cargarSeries();
  inicializarFormulario(cargarSeries);
});