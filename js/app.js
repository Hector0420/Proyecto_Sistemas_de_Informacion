// Configuración de Supabase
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

// Referencias - Modal 1: Retroalimentación
const modalFeedback = document.getElementById('modal-feedback');
const btnOpenFeedback = document.getElementById('btn-open-feedback');
const btnCloseFeedback = document.getElementById('btn-close-feedback');
const formFeedback = document.getElementById('form-feedback');
const selectProductoFB = document.getElementById('select-producto');
const ratingValInput = document.getElementById('rating-val');
const starRatingContainer = document.getElementById('star-rating');
const inputAdversos = document.getElementById('input-adversos');
const inputComentarios = document.getElementById('input-comentarios');
const feedbackStatus = document.getElementById('feedback-status');

// Referencias - Modal 2: Registro de Producto / Receta
const modalRegistro = document.getElementById('modal-registro');
const btnOpenRegistro = document.getElementById('btn-open-registro');
const btnCloseRegistro = document.getElementById('btn-close-registro');
const registroStatus = document.getElementById('registro-status');

// Formulario Producto
const formNuevoProducto = document.getElementById('form-nuevo-producto');
const prodTipoSelect = document.getElementById('prod-tipo');

// Formulario Receta
const formNuevaReceta = document.getElementById('form-nueva-receta');
const recetaProductoSelect = document.getElementById('receta-producto');
const recetaPlantaSelect = document.getElementById('receta-planta');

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
// 2. CARGA DE OPCIONES DINÁMICAS DESDE SUPABASE
// ============================================================================

async function loadDropdownOptions() {
    try {
        // Cargar Tipos de Producto
        const { data: tipos } = await supabaseClient
            .from('tipo_producto')
            .select('id_tipo, categoria')
            .order('categoria');

        if (tipos) {
            prodTipoSelect.innerHTML = '<option value="">Selecciona tipo...</option>';
            tipos.forEach(t => {
                const opt = document.createElement('option');
                opt.value = t.id_tipo;
                opt.textContent = t.categoria;
                prodTipoSelect.appendChild(opt);
            });
        }

        // Cargar Productos
        const { data: prods } = await supabaseClient
            .from('producto')
            .select('id_producto, nombre_producto')
            .order('nombre_producto');

        if (prods) {
            selectProductoFB.innerHTML = '<option value="">Selecciona producto...</option>';
            recetaProductoSelect.innerHTML = '<option value="">Selecciona producto...</option>';
            prods.forEach(p => {
                const opt1 = document.createElement('option');
                opt1.value = p.id_producto;
                opt1.textContent = p.nombre_producto;
                selectProductoFB.appendChild(opt1);

                const opt2 = document.createElement('option');
                opt2.value = p.id_producto;
                opt2.textContent = p.nombre_producto;
                recetaProductoSelect.appendChild(opt2);
            });
        }

        // Cargar Plantas
        const { data: plantas } = await supabaseClient
            .from('planta')
            .select('id_planta, nombre_comun')
            .order('nombre_comun');

        if (plantas) {
            recetaPlantaSelect.innerHTML = '<option value="">Selecciona planta...</option>';
            plantas.forEach(pl => {
                const opt = document.createElement('option');
                opt.value = pl.id_planta;
                opt.textContent = pl.nombre_comun;
                recetaPlantaSelect.appendChild(opt);
            });
        }

    } catch (err) {
        console.error('Error al cargar opciones:', err);
    }
}

// ============================================================================
// 3. REGISTRO DE RETROALIMENTACIÓN (MODAL 1)
// ============================================================================

btnOpenFeedback.addEventListener('click', () => {
    modalFeedback.classList.remove('hidden');
    loadDropdownOptions();
});

btnCloseFeedback.addEventListener('click', () => {
    modalFeedback.classList.add('hidden');
});

// Estrellas
starRatingContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('star')) {
        const val = parseInt(e.target.getAttribute('data-value'));
        ratingValInput.value = val;
        const stars = starRatingContainer.querySelectorAll('.star');
        stars.forEach((s, idx) => {
            if (idx < val) s.classList.add('active');
            else s.classList.remove('active');
        });
    }
});

formFeedback.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idProducto = parseInt(selectProductoFB.value);
    const efectividad = parseInt(ratingValInput.value);
    const adversos = inputAdversos.value.trim() || 'Ninguno';
    const comentarios = inputComentarios.value.trim() || null;

    try {
        showMsg(feedbackStatus, 'Guardando en Supabase...', 'info');

        const { error } = await supabaseClient
            .from('retroalimentacion')
            .insert([{ id_producto: idProducto, efectividad_percibida: efectividad, efectos_adversos: adversos, comentarios_usuario: comentarios }]);

        if (error) throw error;

        showMsg(feedbackStatus, '¡Gracias! Evaluación registrada exitosamente.', 'success');
        setTimeout(() => {
            modalFeedback.classList.add('hidden');
            formFeedback.reset();
            feedbackStatus.classList.add('hidden');
        }, 1800);

    } catch (err) {
        showMsg(feedbackStatus, 'Error: ' + err.message, 'error');
    }
});

// ============================================================================
// 4. REGISTRO DE NUEVO PRODUCTO Y RECETA (MODAL 2)
// ============================================================================

btnOpenRegistro.addEventListener('click', () => {
    modalRegistro.classList.remove('hidden');
    loadDropdownOptions();
});

btnCloseRegistro.addEventListener('click', () => {
    modalRegistro.classList.add('hidden');
});

// Pestañas
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        btn.classList.add('active');
        const targetTab = btn.getAttribute('data-tab');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Enviar Nuevo Producto
formNuevoProducto.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('prod-nombre').value.trim();
    const idTipo = parseInt(prodTipoSelect.value);
    const presentacion = document.getElementById('prod-presentacion').value.trim();
    const vida = document.getElementById('prod-vida').value.trim();
    const conservacion = document.getElementById('prod-conservacion').value.trim();

    try {
        showMsg(registroStatus, 'Guardando producto...', 'info');

        const { error } = await supabaseClient
            .from('producto')
            .insert([{ id_tipo: idTipo, nombre_producto: nombre, presentacion_volumen: presentacion, tiempo_vida_util: vida, instrucciones_conservacion: conservacion }]);

        if (error) throw error;

        showMsg(registroStatus, '¡Producto guardado con éxito!', 'success');
        formNuevoProducto.reset();
        await loadDropdownOptions();
        fetchCatalog(); // Actualizar buscador

        setTimeout(() => registroStatus.classList.add('hidden'), 2500);

    } catch (err) {
        showMsg(registroStatus, 'Error al guardar producto: ' + err.message, 'error');
    }
});

// Enviar Nueva Receta (Formulación + Padecimiento + Prescripción)
formNuevaReceta.addEventListener('submit', async (e) => {
    e.preventDefault();

    const idProducto = parseInt(recetaProductoSelect.value);
    const idPlanta = parseInt(recetaPlantaSelect.value);
    const parte = document.getElementById('receta-parte').value.trim();
    const extraccion = document.getElementById('receta-extraccion').value.trim();
    const gramaje = parseFloat(document.getElementById('receta-gramaje').value);
    const vehiculo = document.getElementById('receta-vehiculo').value.trim();

    const afeccion = document.getElementById('receta-afeccion').value.trim();
    const sistema = document.getElementById('receta-sistema').value;
    const sintomas = document.getElementById('receta-sintomas').value.trim();

    const dosis = document.getElementById('receta-dosis').value.trim();
    const frecuencia = document.getElementById('receta-frecuencia').value.trim();
    const duracion = document.getElementById('receta-duracion').value.trim();
    const contraindicaciones = document.getElementById('receta-contraindicaciones').value.trim();

    try {
        showMsg(registroStatus, 'Guardando receta e información de cura...', 'info');

        // 1. Insertar o recuperar padecimiento
        let idPadecimiento = null;

        const { data: existingPad } = await supabaseClient
            .from('padecimiento')
            .select('id_padecimiento')
            .eq('nombre_afeccion', afeccion)
            .single();

        if (existingPad) {
            idPadecimiento = existingPad.id_padecimiento;
        } else {
            const { data: newPad, error: errPad } = await supabaseClient
                .from('padecimiento')
                .insert([{ nombre_afeccion: afeccion, sistema_organico: sistema, sintomas_asociados: sintomas }])
                .select('id_padecimiento')
                .single();

            if (errPad) throw errPad;
            idPadecimiento = newPad.id_padecimiento;
        }

        // 2. Insertar Formulación
        const { error: errForm } = await supabaseClient
            .from('formulacion')
            .insert([{ id_producto: idProducto, id_planta: idPlanta, parte_utilizada: parte, tecnica_extraccion: extraccion, proporcion_gramaje: gramaje, vehiculo_excipiente: vehiculo }]);

        if (errForm && !errForm.message.includes('duplicate')) throw errForm;

        // 3. Insertar Prescripción
        const { error: errPresc } = await supabaseClient
            .from('prescripcion')
            .insert([{ id_producto: idProducto, id_padecimiento: idPadecimiento, dosis_sugerida: dosis, frecuencia_aplicacion: frecuencia, duracion_maxima: duracion, contraindicaciones: contraindicaciones }]);

        if (errPresc) throw errPresc;

        showMsg(registroStatus, '¡Receta y prescripción registradas exitosamente en Supabase!', 'success');
        formNuevaReceta.reset();
        fetchCatalog(); // Refrescar catálogo

        setTimeout(() => registroStatus.classList.add('hidden'), 2500);

    } catch (err) {
        showMsg(registroStatus, 'Error al registrar receta: ' + err.message, 'error');
    }
});

// Modal Close en Overlay
window.addEventListener('click', (e) => {
    if (e.target === modalFeedback) modalFeedback.classList.add('hidden');
    if (e.target === modalRegistro) modalRegistro.classList.add('hidden');
});

// ============================================================================
// UTILIDADES
// ============================================================================
function showLoader(isLoading) {
    loader.classList.toggle('hidden', !isLoading);
}

function showStatus(message) {
    statusMessage.textContent = message;
    statusMessage.classList.remove('hidden');
}

function showMsg(element, msg, type) {
    element.textContent = msg;
    element.className = 'status-message';
    if (type === 'success') element.classList.add('status-success');
    if (type === 'error') element.classList.add('status-error');
    if (type === 'info') element.classList.add('status-info');
    element.classList.remove('hidden');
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
