const API_URL = "http://localhost:8080";

export async function obtenerSeries() {
  const respuesta = await fetch(`${API_URL}/series`);

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener las series desde el servidor");
  }

  return await respuesta.json();
}

export async function crearSerie(datosSerie) {
  const respuesta = await fetch(`${API_URL}/series`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(datosSerie)
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "No se pudo crear la serie");
  }

  return datos;
}

export async function actualizarSerie(id, datosSerie) {
  const respuesta = await fetch(`${API_URL}/series/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(datosSerie)
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "No se pudo actualizar la serie");
  }

  return datos;
}

export async function eliminarSerie(id) {
  const respuesta = await fetch(`${API_URL}/series/${id}`, {
    method: "DELETE"
  });

  if (!respuesta.ok) {
    let mensaje = "No se pudo eliminar la serie";

    try {
      const datos = await respuesta.json();
      mensaje = datos.error || mensaje;
    } catch {
    }

    throw new Error(mensaje);
  }
}