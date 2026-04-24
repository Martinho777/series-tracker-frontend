import { obtenerSeries, eliminarSerie } from "./api.js";
import { renderizarSeries, mostrarError } from "./ui.js";
import { inicializarFormulario, cargarSerieEnFormulario } from "./form.js";
import { exportarSeriesCSV } from "./csv.js";

let pagina = 1;
let seriesActuales = [];

function obtenerFiltrosActuales() {
  return {
    q: document.getElementById("busqueda").value.trim(),
    sort: document.getElementById("ordenCampo").value,
    order: document.getElementById("ordenDireccion").value,
    page: pagina,
    limit: Number(document.getElementById("limite").value)
  };
}

async function cargarSeries() {
  try {
    const filtros = obtenerFiltrosActuales();
    const series = await obtenerSeries(filtros);

    seriesActuales = series;

    renderizarSeries(series, manejarEliminacion, manejarEdicion);
    document.getElementById("paginaActual").textContent = `Página ${pagina}`;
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

function configurarEventosDeFiltros() {
  document.getElementById("btnBuscar").addEventListener("click", () => {
    pagina = 1;
    cargarSeries();
  });

  document.getElementById("btnAnterior").addEventListener("click", () => {
    if (pagina > 1) {
      pagina--;
      cargarSeries();
    }
  });

  document.getElementById("btnSiguiente").addEventListener("click", () => {
    pagina++;
    cargarSeries();
  });

  document.getElementById("limite").addEventListener("change", () => {
    pagina = 1;
    cargarSeries();
  });

  document.getElementById("ordenCampo").addEventListener("change", () => {
    pagina = 1;
    cargarSeries();
  });

  document.getElementById("ordenDireccion").addEventListener("change", () => {
    pagina = 1;
    cargarSeries();
  });

  document.getElementById("btnExportarCSV").addEventListener("click", () => {
    exportarSeriesCSV(seriesActuales);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  cargarSeries();
  inicializarFormulario(cargarSeries);
  configurarEventosDeFiltros();
});