const API_URL = "https://series-tracker-backend-kh31.onrender.com";

export async function obtenerSeries(filtros = {}) {
  const params = new URLSearchParams();

  if (filtros.q) params.append("q", filtros.q);
  if (filtros.sort) params.append("sort", filtros.sort);
  if (filtros.order) params.append("order", filtros.order);
  if (filtros.page) params.append("page", filtros.page);
  if (filtros.limit) params.append("limit", filtros.limit);

  const url = `${API_URL}/series?${params.toString()}`;
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener las series desde el servidor");
  }

  return await respuesta.json();
}

export async function subirImagen(archivo) {
  const formData = new FormData();
  formData.append("image", archivo);

  const respuesta = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData
  });

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error || "No se pudo subir la imagen");
  }

  return datos.image_url;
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