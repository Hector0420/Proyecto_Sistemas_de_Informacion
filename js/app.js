// ============================================================================
// CONFIGURACIÓN DE CONEXIÓN A SUPABASE
// ============================================================================
const SUPABASE_URL = 'https://ewyomeivgnsnbkzmoobr.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_YI3abwYczfqwnNxekIlhzg_cOjiwsec';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsGrid = document.getElementById('results-grid');
const loader = document.getElementById('loader');
const statusMessage = document.getElementById('status-message');
const btnShowAll = document.getElementById('btn-show-all');
const tagButtons = document.querySelectorAll('.tag-btn:not(#btn-show-all)');

async function fetchCatalog(query = '') {
    showLoader(true);
    resultsGrid.innerHTML = '';
    statusMessage.classList.add('hidden');

    try {
        let request = supabaseClient
            .from('vista_catalogo_consultas')
            .select('*');

        if (query.trim() !== '') {
            const searchTerm = `%${query.trim()}%`;
            request = request.or(
                `sintomas_asociados.ilike.${searchTerm},nombre_afeccion.ilike.${searchTerm},nombre_producto.ilike.${searchTerm}`
            );
        }

        const { data, error } = await request;

        if (error) {
            throw error;
        }

        renderResults(data);

    } catch (err) {
        console.error('Error al consultar Supabase:', err);
        showStatus('Ocurrió un error al conectar con la base de datos. Verifica tu conexión.');
    } finally {
        showLoader(false);
    }
}

function renderResults(products) {
    if (!products || products.length === 0) {
        showStatus('No se encontraron productos o prescripciones asociadas a esa búsqueda.');
        return;
    }

    products.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card';

        card.innerHTML = `
            <div class="card-header">
                <div class="card-tags">
                    <span class="tag tag-tipo">${escapeHtml(item.forma_farmaceutica)}</span>
                    <span class="tag tag-via">${escapeHtml(item.via_administracion_gral)}</span>
                </div>
                <h2 class="card-title">${escapeHtml(item.nombre_producto)}</h2>
            </div>
            <div class="card-body">
                <p><strong>Indicado para:</strong> ${escapeHtml(item.nombre_afeccion)}</p>
                <p><strong>Dosis recomendada:</strong> ${escapeHtml(item.dosis_sugerida)}</p>
                <p><strong>Frecuencia:</strong> ${escapeHtml(item.frecuencia_aplicacion)}</p>
                
                <div class="alert-contraindicacion">
                    <strong>Precaución:</strong> ${escapeHtml(item.contraindicaciones)}
                </div>
            </div>
        `;

        resultsGrid.appendChild(card);
    });
}

function showLoader(isLoading) {
    loader.classList.toggle('hidden', !isLoading);
}

function showStatus(message) {
    statusMessage.textContent = message;
    statusMessage.classList.remove('hidden');
}

function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

searchBtn.addEventListener('click', () => {
    fetchCatalog(searchInput.value);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchCatalog(searchInput.value);
    }
});

btnShowAll.addEventListener('click', () => {
    searchInput.value = '';
    fetchCatalog('');
});

tagButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const query = btn.getAttribute('data-query');
        searchInput.value = query;
        fetchCatalog(query);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    fetchCatalog('');
});
