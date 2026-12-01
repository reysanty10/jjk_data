let codexData = {
    fundamentos: [],
    tecnicasRituales: [],
    dominios: [],
    ataduras: []
};

// Referencias al DOM
const fundamentosGrid = document.getElementById('fundamentosGrid');
const tecnicasGrid = document.getElementById('tecnicasGrid');
const dominiosGrid = document.getElementById('dominiosGrid');
const atadurasGrid = document.getElementById('atadurasGrid');
const globalSearch = document.getElementById('globalSearch');

const modal = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModal');

// 1. Obtener datos desde data.json
async function initCodex() {
    try {
        const response = await fetch('./data.json');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        
        codexData = await response.json();
        renderAll('');
    } catch (error) {
        console.error('Error cargando data.json:', error);
        document.querySelector('main').innerHTML = `
            <div style="text-align:center; padding: 4rem 1rem; color: var(--accent-crimson);">
                <h2>Error al cargar la base de datos</h2>
                <p>Asegúrate de ejecutar el proyecto mediante un servidor local (ej. Live Server en VS Code).</p>
            </div>
        `;
    }
}

// 2. Renderizar todas las secciones aplicando el filtro de búsqueda
function renderAll(query) {
    const q = query.toLowerCase().trim();

    renderFundamentos(q);
    renderTecnicas(q);
    renderDominios(q);
    renderAtaduras(q);
}

function renderFundamentos(q) {
    const filtered = codexData.fundamentos.filter(item =>
        item.titulo.toLowerCase().includes(q) ||
        item.descripcion.toLowerCase().includes(q)
    );

    fundamentosGrid.innerHTML = filtered.length ? '' : '<p class="empty-msg">Sin coincidencias en Fundamentos.</p>';

    filtered.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card card-fundamento';
        card.innerHTML = `
            <div>
                <span class="badge">${item.subtitulo}</span>
                <h3>${item.titulo}</h3>
                <p>${item.descripcion}</p>
            </div>
        `;
        fundamentosGrid.appendChild(card);
    });
}

function renderTecnicas(q) {
    const filtered = codexData.tecnicasRituales.filter(tec =>
        tec.nombre.toLowerCase().includes(q) ||
        tec.explicacion.toLowerCase().includes(q) ||
        tec.usuarios.some(u => u.toLowerCase().includes(q))
    );

    tecnicasGrid.innerHTML = filtered.length ? '' : '<p class="empty-msg">Sin coincidencias en Técnicas Rituales.</p>';

    filtered.forEach(tec => {
        const card = document.createElement('article');
        card.className = 'card card-tecnica interactive';
        
        const usuariosHTML = tec.usuarios
            .map(user => `<span class="user-pill">${user}</span>`)
            .join('');

        card.innerHTML = `
            <div>
                <span class="badge badge-crimson">${tec.tipo}</span>
                <h3>${tec.nombre}</h3>
                <p>${tec.resumen}</p>
            </div>
            <div>
                <div class="users-list">
                    <strong>Usuarios:</strong><br>
                    ${usuariosHTML}
                </div>
                <div class="read-more">Clic para ver funcionamiento detallado &rarr;</div>
            </div>
        `;

        card.addEventListener('click', () => {
            openModal({
                badge: tec.tipo,
                badgeClass: 'badge-crimson',
                title: tec.nombre,
                subtitle: `Portadores: ${tec.usuarios.join(', ')}`,
                body: tec.explicacion
            });
        });

        tecnicasGrid.appendChild(card);
    });
}

function renderDominios(q) {
    const filtered = codexData.dominios.filter(dom =>
        dom.nombre.toLowerCase().includes(q) ||
        dom.usuario.toLowerCase().includes(q) ||
        dom.explicacion.toLowerCase().includes(q)
    );

    dominiosGrid.innerHTML = filtered.length ? '' : '<p class="empty-msg">Sin coincidencias en Extensiones de Dominio.</p>';

    filtered.forEach(dom => {
        const card = document.createElement('article');
        card.className = 'card card-dominio interactive';
        card.innerHTML = `
            <div>
                <span class="badge badge-purple">${dom.tipoBarrera}</span>
                <h3>${dom.nombre}</h3>
                <p><strong>Efecto:</strong> ${dom.efecto}</p>
            </div>
            <div>
                <div class="users-list">
                    <strong>Usuario:</strong> <span class="user-pill">${dom.usuario}</span>
                </div>
                <div class="read-more">Clic para analizar el dominio &rarr;</div>
            </div>
        `;

        card.addEventListener('click', () => {
            openModal({
                badge: dom.tipoBarrera,
                badgeClass: 'badge-purple',
                title: dom.nombre,
                subtitle: `Usuario: ${dom.usuario}`,
                body: dom.explicacion
            });
        });

        dominiosGrid.appendChild(card);
    });
}

function renderAtaduras(q) {
    const filtered = codexData.ataduras.filter(ata =>
        ata.nombre.toLowerCase().includes(q) ||
        ata.ejemplos.toLowerCase().includes(q) ||
        ata.explicacion.toLowerCase().includes(q)
    );

    atadurasGrid.innerHTML = filtered.length ? '' : '<p class="empty-msg">Sin coincidencias en Ataduras y Votos.</p>';

    filtered.forEach(ata => {
        const card = document.createElement('article');
        card.className = 'card card-atadura';
        card.innerHTML = `
            <div>
                <span class="badge badge-amber">${ata.categoria}</span>
                <h3>${ata.nombre}</h3>
                <p>${ata.explicacion}</p>
            </div>
            <div class="users-list">
                <strong>Casos notables:</strong> ${ata.ejemplos}
            </div>
        `;
        atadurasGrid.appendChild(card);
    });
}

// 3. Control del Modal
function openModal({ badge, badgeClass, title, subtitle, body }) {
    modalBody.innerHTML = `
        <span class="badge ${badgeClass}">${badge}</span>
        <h2 style="font-size: 1.65rem; margin-bottom: 0.25rem;">${title}</h2>
        <p style="color: var(--accent-cyan); font-size: 0.9rem; font-weight: 600;">${subtitle}</p>
        <p class="modal-body-text">${body}</p>
    `;
    modal.showModal();
}

// 4. Eventos
globalSearch.addEventListener('input', (e) => renderAll(e.target.value));
closeModalBtn.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});

// Arrancar
initCodex();