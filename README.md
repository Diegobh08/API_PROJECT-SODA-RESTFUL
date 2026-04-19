# Proyectos de Consultas a APIs Públicas 

![Panel](Screenshots/Panel.png)


Este repositorio contiene **dos proyectos** que consultan APIs públicas:
- **TMDB API**: Top 10 películas por año.
- **API SODA Colombia**: Filtro de proyectos de investigación (Datos Abiertos).

Ambos proyectos están integrados en un **panel principal** (`index.html`) desde el que puedes acceder a cada uno.

---

## Project one: Top 10 Películas (TMDB)
[![TMDB API](https://img.shields.io/badge/TMDB-API-01d277?logo=themoviedatabase&logoColor=white)](https://developers.themoviedb.org/3)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Flex%20%7C%20Grid-1572b6?logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)


![principal](/Screenshots/movie.png)

## De que trata?
Aplicación web sencilla y elegante que muestra el **Top 10 de películas por año** utilizando la API de **TMDB (The Movie Database)**. Diseño oscuro, responsivo y fácil de usar.

## Tecnologías utilizadas
- **HTML5** semántico
- **CSS3** (Flexbox, Grid, variables CSS)
- **JavaScript ES6+** (async/await, fetch)
- **TMDB API v3** (datos de películas)


## Características

- **Búsqueda por año** (desde 1900 hasta el año actual).
- **Top 10 películas** con mejor rating (mínimo 100 votos).
- **Póster**, título, puntuación, año y descripción corta.
- **Diseño responsivo** (se adapta a móviles, tablets y escritorio).
- **Mensajes de error** claros (API inválida, sin resultados, etc.).
- **Código limpio** y separado en HTML, CSS y JS.

![Interfaz de búsqueda](Screenshots/Interfaz-busqueda.png)
## Cómo funciona:
1. Abre `TMDB/tmdb.html` o haz clic en la tarjeta desde el panel principal.
2. Escribe un año (ej. 2024) y presiona "Buscar".
3. Visualiza el top 10.

## API Que se uso:
```
Endpoint: https://api.themoviedb.org/3/discover/movie
Ejemplo: https://api.themoviedb.org/3/discover/movie?api_key=TU_CLAVE&language=es-ES&sort_by=vote_average.desc&vote_count.gte=100&primary_release_year=2024&page=1
```
### Respuesta a la consulta:
![consulta](/Screenshots/movie2.png)

---
# Project Two:  Proyectos de Investigación (Datos Gobierno)
![Banner](Screenshots/Banner.png)
![Vistaprevia](Screenshots/Vista-previa.png)
## De que trata?
Herramienta que permite filtrar proyectos de investigación publicados por una entidad gubernamental. El usuario selecciona:
- **Tipo de proyecto:** Cofinanciado o Interno.
- **Facultad:** Unidad académica específica.

Al hacer clic en "Buscar proyectos", la app consulta la API y muestra los proyectos que coinciden con ambos filtros.

## Tecnologías utilizadas:
- HTML5
- CSS3 (diseño limpio, bordes redondeados, inputs personalizados)
- JavaScript ES6+ (fetch, manipulación del DOM, normalización de texto)
- SODA( (Socrata Open Data API))

## Como funciona?
1. Abre `gov.html` en tu navegador.
2. Selecciona el **tipo de proyecto** (Cofinanciado / Interno).
3. Selecciona la **facultad** de la lista desplegable.
4. Presiona el botón **"Buscar proyectos"**.
5. Visualiza los resultados: título del proyecto, tipo y facultad.

## API que se uso
```
Dataset: Proyectos de investigación
Endpoint: https://www.datos.gov.co/resource/wy5g-wxbb.json
Consulta SQL embebida: ?$query=SELECT nro, tipo_de_proyecto, c_digo_del_proyecto, proyecto_de_investigaci_n, unidad_academica
```
## Respuesta a la consulta:
```
[
  {
    "nro": "1",
    "tipo_de_proyecto": "COFINANCIADO",
    "proyecto_de_investigaci_n": "Estudio de biodiversidad",
    "unidad_academica": "FACULTAD DE CIENCIA Y TECNOLOGÍA"
  }
]
```
---
# Estructura del Proyecto
```
/
├── index.html          # Panel principal
├── README.md
├── TMDB/
│   ├── tmdb.html
│   ├── tmdb.css
│   └── tmdb.js
└── gov/
├── gov.html
├── gov.css
└── gov.js
```
# Instalación y uso local
1. Clona o descarga el repositorio.
2. Asegúrate de tener la estructura de carpetas indicada.
3. Abre ```index.html``` en tu navegador.
4. Haz clic en la tarjeta del proyecto que desees explorar.
5. No necesitas servidor local; funciona directamente en el navegador.

# Personalización
* TMDB: Cambia el número de resultados ```(slice(0,10))``` o el mínimo de votos ```(vote_count.gte)```.
* Gobierno: Agrega más facultades en el array ```facultades``` o modifica la consulta SQL en la URL

---
# Créditos
* Desarrolladores: ```Diego Barrios (TMDB)``` y ```Richard Montes (Gobierno)```
* APIs: TMDB, Datos Abiertos Colombia (SODA)
  
***⭐ Si te gusta este proyecto unificado, dale una estrella en GitHub.***



