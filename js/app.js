// ============================================================================
// CONFIGURACIÓN DE CONEXIÓN A SUPABASE
// ============================================================================
const SUPABASE_URL = 'https://ewyomeivgnsnbkzmoobr.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_YI3abwYczfqwnNxekIlhzg_cOjiwsec';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Referencias al DOM - Buscador y Resultados
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsGrid = document.getElementById('results-grid');
const loader = document.getElementById('loader');
const statusMessage = document.getElementById('status-message');
const btnShowAll = document.getElementById('btn-show-all');
const tagButtons = document.querySelectorAll('.tag-btn:not(#btn-show-all)');

// Referencias al DOM - Modal de Retroalimentación
const modalFeedback = document.getElementById('modal-feedback');
const btnOpenModal = document.getElementById('btn-open-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const formFeedback = document.getElementById('form-feedback');
const selectProducto = document.getElementById('select-producto');
const ratingValInput = document.getElementById('rating-val');
const starRatingContainer = document.getElementById('star-rating');
const inputAdversos = document.getElementById('input-adversos');
const inputComentarios = document.getElementById('input-comentarios');
const feedbackStatus = document.getElementById('feedback-status');

// ============================================================================
// 1. CONSULTA AL CATÁLOGO DE CONSULTAS (VISTA)
// ============================================================================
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

// ============================================================================
// 2. LÓGICA DEL MODAL Y ENVÍO A LA TABLA 'retroalimentacion' EN SUPABASE
// ============================================================================

// Cargar lista de productos para el dropdown del modal
async function loadProductsForSelect() {
    try {
        const { data, error } = await supabaseClient
            .from('producto')
            .select('id_producto, nombre_producto')
            .order('nombre_producto', { ascending: true });

        if (error) throw error;

        selectProducto.innerHTML = '<option value="">Selecciona un producto...</option>';
        if (data && data.length > 0) {
            data.forEach(prod => {
                const opt = document.createElement('option');
                opt.value = prod.id_producto;
                opt.textContent = prod.nombre_producto;
                selectProducto.appendChild(opt);
            });
        }
    } catch (err) {
        console.error('Error al cargar productos:', err);
        selectProducto.innerHTML = '<option value="">Error al cargar lista</option>';
    }
}

// Control del Modal
btnOpenModal.addEventListener('click', () => {
    modalFeedback.classList.remove('hidden');
    loadProductsForSelect();
});

btnCloseModal.addEventListener('click', () => {
    modalFeedback.classList.add('hidden');
    resetFeedbackForm();
});

window.addEventListener('click', (e) => {
    if (e.target === modalFeedback) {
        modalFeedback.classList.add('hidden');
        resetFeedbackForm();
    }
});

// Selección de Estrellas (1 a 5)
starRatingContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('star')) {
        const selectedVal = parseInt(e.target.getAttribute('data-value'));
        ratingValInput.value = selectedVal;

        const stars = starRatingContainer.querySelectorAll('.star');
        stars.forEach((star, idx) => {
            if (idx < selectedVal) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }
});

// Enviar formulario directamente a Supabase
formFeedback.addEventListener('submit', async (e) => {
    e.preventDefault();

    const idProductoVal = parseInt(selectProducto.value);
    const efectividadVal = parseInt(ratingValInput.value);
    const adversosVal = inputAdversos.value.trim() || 'Ninguno';
    const comentariosVal = inputComentarios.value.trim() || null;

    if (!idProductoVal) {
        showFeedbackStatus('Por favor selecciona un producto.', 'error');
        return;
    }

    try {
        showFeedbackStatus('Guardando en Supabase...', 'info');

        const { data, error } = await supabaseClient
            .from('retroalimentacion')
            .insert([
                {
                    id_producto: idProductoVal,
                    efectividad_percibida: efectividadVal,
                    efectos_adversos: adversosVal,
                    comentarios_usuario: comentariosVal
                }
            ]);

        if (error) throw error;

        showFeedbackStatus('¡Gracias! Tu retroalimentación ha sido registrada exitosamente en Supabase.', 'success');
        setTimeout(() => {
            modalFeedback.classList.add('hidden');
            resetFeedbackForm();
        }, 2200);

    } catch (err) {
        console.error('Error al insertar en retroalimentacion:', err);
        showFeedbackStatus('Error al guardar en la base de datos: ' + err.message, 'error');
    }
});

function showFeedbackStatus(msg, type) {
    feedbackStatus.textContent = msg;
    feedbackStatus.className = 'status-message';
    if (type === 'success') feedbackStatus.classList.add('status-success');
    if (type === 'error') feedbackStatus.classList.add('status-error');
    feedbackStatus.classList.remove('hidden');
}

function resetFeedbackForm() {
    formFeedback.reset();
    ratingValInput.value = '5';
    const stars = starRatingContainer.querySelectorAll('.star');
    stars.forEach(s => s.classList.add('active'));
    feedbackStatus.classList.add('hidden');
}

// ============================================================================
// UTILIDADES Y EVENTOS INICIALES
// ============================================================================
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
