function escaparValorCSV(valor) {
  if (valor === null || valor === undefined) {
    return '""';
  }

  const texto = String(valor).replace(/"/g, '""').replace(/\n/g, " ").replace(/\r/g, " ");
  return `"${texto}"`;
}

export function exportarSeriesCSV(series) {
  if (!series || series.length === 0) {
    alert("No hay series para exportar.");
    return;
  }

  const encabezados = [
    "id",
    "titulo",
    "genero",
    "anio",
    "temporadas",
    "imagen_url",
    "descripcion"
  ];

  const filas = series.map((serie) => [
    escaparValorCSV(serie.id),
    escaparValorCSV(serie.titulo),
    escaparValorCSV(serie.genero),
    escaparValorCSV(serie.anio),
    escaparValorCSV(serie.temporadas),
    escaparValorCSV(serie.imagen_url),
    escaparValorCSV(serie.descripcion)
  ]);

  const contenidoCSV = [
    encabezados.join(","),
    ...filas.map((fila) => fila.join(","))
  ].join("\n");

  const blob = new Blob([contenidoCSV], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "series_tracker_export.csv";
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);

  URL.revokeObjectURL(url);
}