const moviesGrid = document.getElementById('moviesGrid');
const yearInput = document.getElementById('yearInput');
const searchBtn = document.getElementById('searchBtn');
const resultsTitle = document.getElementById('resultsTitle');
const errorMsg = document.getElementById('errorMsg');

// Configuración de la API
const API_KEY = "673a9b11b53e35ee4a76aaffc34109ef";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

// Función para obtener películas de TMDB
const fetchMovies = async (year) => {
    const url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=es-ES&sort_by=vote_average.desc&vote_count.gte=100&primary_release_year=${year}&page=1`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Error ${response.status}`);
        const data = await response.json();
        const results = data.results || [];
        // Procesar los resultados para obtener solo lo que necesitamos
        const movies = results.slice(0, 10).map((movie) => ({
            id: movie.id,
            title: movie.title || "Sin título",
            rating: movie.vote_average ? movie.vote_average.toFixed(1) : "?",
            year: movie.release_date ? movie.release_date.split("-")[0] : year,
            overview: movie.overview || "Sin descripción disponible.",
            poster: movie.poster_path ? `${IMG_URL}${movie.poster_path}` : "https://placehold.co/500x750/1e2438/aaa?text=Sin+imagen",
            original_language: movie.original_language || "??"
        }));
        return movies;
    } catch (error) {
        mostrarError(error.message);
        return [];
    }
};

// Función para mostrar las películas en el grid
const displayMovies = (movies, year) => {
    if (!movies.length) {
        moviesGrid.innerHTML = `<div style="text-align:center; padding:2rem;">No hay películas para el año ${year}</div>`;
        resultsTitle.textContent = `Sin resultados para ${year}`;
        return;
    }
    resultsTitle.textContent = `Top ${movies.length} películas de ${year}`;
    const moviesHTML = movies.map((movie, index) => `
        <div class="card">
            <div class="card__poster-wrap">
                <span class="card__rank">Top ${index + 1}</span>
                <img class="card-img" src="${movie.poster}" alt="${movie.title}" loading="lazy" 
                     onerror="this.src='https://placehold.co/500x750/1e2438/aaa?text=Error+imagen'">
            </div>
            <div class="card-info">
                <div class="card-title">${escapeHtml(movie.title)}</div>
                <div class="rating">⭐ ${movie.rating} / 10</div>
                <div class="year">📅 ${movie.year}</div>
                <div class="desc">${escapeHtml(movie.overview.substring(0, 100))}${movie.overview.length > 100 ? "…" : ""}</div>
            </div>
        </div>
    `).join('');
    moviesGrid.innerHTML = moviesHTML;
};

// Función de error
function mostrarError(mensaje) {
    errorMsg.textContent = mensaje;
    errorMsg.classList.remove("oculto");
    setTimeout(() => errorMsg.classList.add("oculto"), 5000);
}

// Función para limpiar y mostrar loading
function limpiarGrid() {
    moviesGrid.innerHTML = '<div style="text-align:center; padding:2rem;">Cargando...</div>';
}

// Escape HTML (seguridad)
function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>]/g, function(m) {
        if (m === "&") return "&amp;";
        if (m === "<") return "&lt;";
        if (m === ">") return "&gt;";
        return m;
    });
}

// Búsqueda principal (similar a la lógica de buscar año)
async function buscar() {
    const year = yearInput.value.trim();
    if (!year || isNaN(year) || year < 1900 || year > new Date().getFullYear()) {
        mostrarError("⚠️ Ingresa un año válido entre 1900 y " + new Date().getFullYear());
        return;
    }
    limpiarGrid();
    const movies = await fetchMovies(year);
    displayMovies(movies, year);
}

// Eventos
searchBtn.addEventListener("click", buscar);
yearInput.addEventListener("keypress", (e) => { if (e.key === "Enter") buscar(); });

// Cargar año actual por defecto
yearInput.value = new Date().getFullYear();
buscar();