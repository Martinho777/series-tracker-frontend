# Series Tracker Frontend

Cliente web del proyecto **Series Tracker**, desarrollado con **HTML, CSS y JavaScript vanilla**.  
Este frontend consume una **API REST** publicada y permite visualizar, crear, editar y eliminar series, además de aplicar búsqueda, ordenamiento, paginación, exportación a CSV y subida de imágenes.

---

## Descripción general

Este frontend fue construido sin frameworks ni librerías externas de interfaz.  
Su responsabilidad es:

- consumir la API del backend mediante `fetch()`
- mostrar las series en pantalla
- permitir crear nuevas series
- permitir editar series existentes
- permitir eliminar series con confirmación
- aplicar búsqueda, ordenamiento y paginación
- exportar la lista actual a CSV
- subir imágenes desde la interfaz

La interfaz fue organizada en archivos separados para mantener responsabilidades claras:

- `index.html` → estructura principal
- `css/styles.css` → estilos de la interfaz
- `js/api.js` → comunicación con la API
- `js/ui.js` → renderizado visual
- `js/form.js` → manejo del formulario
- `js/csv.js` → exportación manual a CSV
- `js/main.js` → coordinación general del frontend

---

## Enlaces

- **Frontend publicado:** https://69eae19b24172729b3d9f709--timely-narwhal-27f5ff.netlify.app/ 
- **Repositorio del backend:** https://github.com/Martinho777/series-tracker-backend 
- **API publicada:** https://series-tracker-backend-kh31.onrender.com 
- **Swagger UI:** https://series-tracker-backend-kh31.onrender.com/docs/

---

## Screenshot

![Vista de la app](./screenshots/base.png)
![Vista de la app](./screenshots/create.png)
![Vista de la app](./screenshots/created.png)


---

## Tecnologías utilizadas

- **HTML**
- **CSS**
- **JavaScript vanilla**
- **Fetch API**
- **Netlify** para el deploy del frontend

---

## Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/Martinho777/series-tracker-frontend 
cd series-tracker-frontend
```

### 2. Abrir el proyecto en VS Code

Abre la carpeta del proyecto en Visual Studio Code.

### 3. Verificar la URL del backend

En el archivo `js/api.js`, asegúrate de que la constante `API_URL` apunte al backend correcto.

Ejemplo:

```javascript
const API_URL = "https://series-tracker-backend-kh31.onrender.com ";
```

Si deseas trabajar localmente, puedes cambiarla temporalmente por:

```javascript
const API_URL = "http://localhost:8080";
```

### 4. Ejecutar con Live Server

Se recomienda abrir `index.html` usando la extensión **Live Server** de VS Code.

Pasos:

1. abrir la carpeta del proyecto
2. abrir `index.html`
3. clic derecho
4. seleccionar **Open with Live Server**

Esto abrirá una URL tipo:

```text
http://127.0.0.1:5500/index.html
```

---

## Funcionalidades principales

- Listado de series desde la API
- Creación de series desde formulario
- Edición de series existentes
- Eliminación de series con confirmación
- Búsqueda por título
- Ordenamiento por distintos campos
- Paginación visual
- Exportación manual a CSV
- Subida de imágenes desde el frontend

---

## Estructura del proyecto

```text
series-tracker-frontend/
│
├── assets/
├── css/
│   └── styles.css
├── js/
│   ├── api.js
│   ├── csv.js
│   ├── form.js
│   ├── main.js
│   └── ui.js
├── screenshots/
│   └── frontend-home.png
├── index.html
├── .gitignore
└── README.md
```

---

## Flujo general del frontend

El flujo principal del proyecto es:

1. el navegador carga `index.html`
2. `main.js` coordina la carga de datos
3. `api.js` hace peticiones `fetch()` al backend
4. `ui.js` renderiza las tarjetas de series
5. `form.js` maneja el formulario de creación y edición
6. `csv.js` genera manualmente el archivo CSV para descarga

Esto permite una separación clara entre interfaz, lógica visual y comunicación con el backend.

---

## Requisitos cumplidos

- Cliente desarrollado con **HTML + CSS + JavaScript vanilla**
- Consumo de API mediante **fetch()**
- Muestra las series desde la interfaz
- Permite crear, editar y eliminar series desde la interfaz
- Separación clara entre cliente y servidor
- Proyecto publicado en internet y funcionando
- Repositorio separado para frontend
- README con instrucciones, screenshot, challenges y reflexión

---

## Challenges implementados

- Calidad visual del cliente
- Organización del código en archivos separados
- Búsqueda por nombre con `?q=`
- Ordenamiento con `?sort=` y `?order=`
- Paginación con `?page=` y `?limit=`
- Exportación manual a CSV desde JavaScript
- Subida de imágenes desde la interfaz

---

## Cómo usar la interfaz

### Crear una serie
1. llenar el formulario
2. seleccionar imagen si se desea
3. presionar **Guardar serie**

### Editar una serie
1. presionar **Editar** en la tarjeta deseada
2. modificar datos
3. seleccionar una nueva imagen si se quiere cambiar
4. presionar **Actualizar serie**

### Eliminar una serie
1. presionar **Eliminar**
2. confirmar la acción

### Buscar, ordenar y paginar
- usar el campo de búsqueda
- seleccionar campo y dirección de ordenamiento
- elegir límite por página
- usar botones **Anterior** y **Siguiente**

### Exportar CSV
- presionar **Exportar CSV**
- el navegador descargará un archivo con las series actuales visibles según filtros aplicados

---

## Integración con el backend

Este frontend fue diseñado para consumir un backend separado.  
No conoce detalles internos de PostgreSQL ni del servidor Go.  
La comunicación ocurre únicamente mediante endpoints REST como:

- `GET /series`
- `POST /series`
- `PUT /series/:id`
- `DELETE /series/:id`
- `POST /upload`

Esto cumple con el objetivo del laboratorio de separar completamente cliente y servidor.

---

## Reflexión

Para este proyecto decidí trabajar el frontend con JavaScript vanilla porque quería entender mejor cómo funciona la comunicación entre una interfaz web y una API REST sin depender de frameworks. Aunque eso implicó escribir manualmente la lógica de renderizado, eventos, formularios y peticiones HTTP, también me ayudó a comprender mejor cómo se construye una aplicación web desde lo más básico. Esta parte fue especialmente útil para reforzar conceptos como `fetch()`, manipulación del DOM y separación entre cliente y servidor.

También considero que la organización en archivos como `api.js`, `ui.js`, `form.js`, `csv.js` y `main.js` ayudó bastante a que el proyecto no se volviera confuso a medida que iba creciendo. Me gustó especialmente haber implementado la exportación manual a CSV sin librerías externas, porque eso me obligó a entender el formato del archivo y cómo generar una descarga desde el navegador. Sí volvería a usar este stack en proyectos pequeños o medianos, especialmente cuando quiera mantener control total de la lógica del frontend y reforzar fundamentos de desarrollo web.
