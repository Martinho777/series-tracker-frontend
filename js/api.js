const API_URL = "http://localhost:8080";

export async function obtenerSeries() {
  const respuesta = await fetch(`${API_URL}/series`);

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener las series desde el servidor");
  }

  return await respuesta.json();
}