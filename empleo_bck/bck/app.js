// Copiado desde assets/app.js
// --- DATA ---
const productData = [
    { id: 1, cat: 'Pagos', name: 'SENCILLO APP', user: 'Ciudadanos/Usuarios', desc: 'Plataforma de pagos integral (QR, servicios, transporte, seguros) y apertura de cuenta bancaria en línea.' },
    { id: 2, cat: 'Pagos', name: 'SENCILLO Link Pay', user: 'Comercios y Clientes', desc: 'Enlace de pago compartido por correo o teléfono, con Débito Inmediato, Pago Móvil o Transferencia.' },
    { id: 3, cat: 'Financiamiento', name: 'CONFIAO APP', user: 'Financiadores, Tiendas y Clientes', desc: 'Plataforma de créditos preaprobados, adquisición de dinero electrónico, cálculo de cuotas y cobranza.' },
    { id: 4, cat: 'Gestión', name: 'SENCILLO BUSINESS', user: 'Pymes / Comercios', desc: 'Software administrativo con gestión de inventario, líneas de crédito propias, reportes y Botón de Pago (B’PAY).' },
    { id: 5, cat: 'Gestión', name: 'DAILY SERVICES', user: 'Entidades Gubernamentales / Empresas', desc: 'Plataforma ITSM (ITIL V4) para gestión de solicitudes, control de procesos, soporte y gestión documental.' },
    { id: 6, cat: 'Recaudación', name: 'TFE - ATENEA', user: 'Admin. Tributaria y Ciudadanos', desc: 'Plataforma web para la gestión, pago inmediato y generación de Timbres Fiscales Electrónicos con QR.' },
    { id: 7, cat: 'Recaudación', name: 'Impuesto 1x1000', user: 'SATMIR, Sector Público y Bancario', desc: 'Plataforma web para la declaración eficiente del Impuesto Estadal 1x1000, con botones de pago.' },
    { id: 8, cat: 'Recaudación', name: 'TEMIS (App de Multas)', user: 'Cuerpos Policiales y Ciudadanos', desc: 'Sistema móvil y web para administración y pago inmediato de sanciones (multas) de tránsito y convivencia.' },
    { id: 9, cat: 'Recaudación', name: 'SNE - HELIOS', user: 'Cuerpo de Bomberos y Ciudadanos', desc: 'Plataforma web para la gestión, pago y generación de certificados y permisos de Servicios No Emergentes (SNE).' },
    { id: 10, cat: 'Banca', name: 'BURSÁTIL 360', user: 'Bolsas de Valores, Inversionistas', desc: 'Módulo de Renta Variable. Solución integral para gestión de instrumentos, ejecución de órdenes y motor de coincidencia.' }
];

const valuesData = [
    { name: 'INTEGRIDAD', desc: 'Ser coherente con lo que piensas, dices y haces; cumplir los compromisos y proteger la información sensible.' },
    { name: 'INNOVACIÓN', desc: 'Investigar tendencias permanentemente; buscar activamente nuevos conocimientos y soluciones creativas.' },
    { name: 'EMPATÍA', desc: 'Respetar el punto de vista del compañero, entender que no siempre tenemos la razón y ponerse en los zapatos del otro.' },
    { name: 'AUDACES', desc: 'Asumir retos; dar respuestas inteligentes y rápidas; superar los miedos y estar dispuesto a salir de la zona de confort.' },
    { name: 'FRATERNIDAD', desc: 'Trabajar juntos hacia el objetivo común; compartir las responsabilidades y éxitos; fomentar un ambiente inclusivo.' },
    { name: 'ÁGILES', desc: 'Producir más con el mínimo esfuerzo; planificación (PHVA); buscar siempre optimizar los procesos y encontrar la solución más eficiente.' },
    { name: 'ALEGRÍA', desc: 'Transmitir buen ánimo y energía; reír; buena actitud ante las adversidades; disfrutar lo que hacemos y celebrar los triunfos.' }
];

const techData = {
    categories: ['Frontend (Web/App)', 'Backend (API)', 'Bases de Datos', 'DevOps/Recursos'],
    counts: [5, 3, 3, 4],
    details: [
        ['Angular', 'React', 'Next.js', 'Flutter', 'JavaScript/TypeScript'],
        ['Node.js', 'PHP / Laravel', 'Java'],
        ['PostgreSQL', 'MySQL', 'Oracle'],
        ['Grafana', 'Git', 'Kafka', 'Figma']
    ]
};
        
const alliesData = {
    sectors: ['Gobierno/Sector Público', 'Comercial y Financiero', 'Tecnología y Banca'],
    counts: [3, 7, 2],
    details: [
        ['Gobernación Bolivariana de Miranda', 'Policía del Estado Miranda', 'Cuerpo de Bomberos del Estado Miranda'],
        ['Cooperativas de Transporte (Coche-Vargas R.L.)', 'ESTA-PARK', 'VITRAF', 'IPASME', 'ISUM', 'Unión Central Clínico', 'Posada Nativa'],
        ['Banking Technologies Consulting', 'R4 Sencillo']
    ]
};
        
const formUrls = {
    'Informática': 'https://forms.google.com/sencillo/Form_Informática_2026',
    'Mercadotecnia': 'https://forms.google.com/sencillo/Form_Mercadotecnia_2026',
    'Contaduría': 'https://forms.google.com/sencillo/Form_Contaduría_2026',
    'RR.HH.': 'https://forms.google.com/sencillo/Form_RRHH_2026'
};

// Sub-opciones por carrera (para el acordeón visual)
const careerOptions = {
    'Informática': [
        { label: 'Infraestructura', pill: 'pill-purple' },
        { label: 'Soporte', pill: 'pill-purple' },
        { label: 'Desarrollo', pill: 'pill-purple' },
        { label: 'Pasantía Informática', pill: 'pill-purple' }
    ],
    'Mercadotecnia': [
        { label: 'Mercadotecnia', pill: 'pill-pink' },
        { label: 'Pasantía Mercadotecnia', pill: 'pill-pink' }
    ],
    'Contaduría': [
        { label: 'Contaduría', pill: 'pill-green' },
        { label: 'Pasantía Contaduría', pill: 'pill-green' }
    ],
    'RR.HH.': [
        { label: 'RR.HH.', pill: 'pill-yellow' },
        { label: 'Pasantía RR.HH.', pill: 'pill-yellow' }
    ]
};

// --- GLOBAL STATE ---
let activeTab = 'todos';
let activeTechDetail = -1;
let activeAllyDetail = -1;
let selectedCareer = null;

// Obtener el valor de la variable CSS para el color de texto oscuro
const colorTextDark = getComputedStyle(document.documentElement).getPropertyValue('--color-text-dark').trim() || '#080446';


// --- CHART COLORS (Actualizados a la paleta SENCILLO) ---
const chartColors = [
    '#5C4ADC',
    '#B545F9',
    '#080446',
    '#10B981', 
    '#F59E0B'
];

// --- RENDER FUNCTIONS ---
function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';
    const filteredProducts = productData.filter(p => activeTab === 'todos' || p.cat === activeTab);
            
    if (filteredProducts.length === 0) {
        grid.innerHTML = `<p class="text-gray-600 col-span-full text-center text-base">No hay soluciones en esta categoría.</p>`;
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="p-6">
                <span class="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold" style="background-color: var(--color-primary-dark); color: white;">${product.cat}</span>
                <h3 class="mt-3 text-lg sm:text-xl font-semibold">${product.name}</h3>
                <p class="mt-2 text-sm font-medium text-gray-500">Para: ${product.user}</p>
                <p class="mt-3 text-sm text-gray-700">${product.desc}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}
        
function renderValues() {
    const grid = document.getElementById('values-grid');
    grid.innerHTML = '';
    valuesData.forEach((value, index) => {
        const card = document.createElement('div');
        card.className = 'value-card';
        card.dataset.index = index;
        card.innerHTML = `
            <h4 class="text-lg font-semibold" style="color: var(--color-accent-magenta);">${value.name}</h4>
            <p class="description text-gray-600 text-sm">${value.desc}</p>
        `;
        grid.appendChild(card);
    });
}

function renderTechChart() {
    const ctx = document.getElementById('techStackChart').getContext('2d');
            
    if (Chart.getChart(ctx)) {
        Chart.getChart(ctx).destroy();
    }

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: techData.categories,
            datasets: [{
                label: 'Nº de Tecnologías Clave',
                data: techData.counts,
                backgroundColor: chartColors.slice(0, techData.categories.length),
                borderColor: chartColors.map(c => c + 'B3'),
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (context) => ` ${context.parsed.x} tecnologías clave`
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: { stepSize: 1 }
                },
                y: {
                    ticks: {
                        color: colorTextDark,
                        callback: function(value) {
                            const label = this.getLabelForValue(value);
                            return label.length > 20 ? label.substring(0, 20) + '...' : label;
                        }
                    }
                }
            },
            onClick: (e, elements) => {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    activeTechDetail = (activeTechDetail === index) ? -1 : index;
                    updateTechDetails();
                }
            }
        }
    });
}
        
function renderAlliesChart() {
    const ctx = document.getElementById('alliesChart').getContext('2d');

    if (Chart.getChart(ctx)) {
        Chart.getChart(ctx).destroy();
    }

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: alliesData.sectors,
            datasets: [{
                label: 'Nº de Aliados',
                data: alliesData.counts,
                backgroundColor: chartColors.slice(0, alliesData.sectors.length),
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { 
                    position: 'bottom', 
                    labels: { color: colorTextDark } 
                },
                tooltip: {
                    callbacks: {
                        label: (context) => ` ${context.label}: ${context.parsed} aliados`
                    }
                }
            },
            onClick: (e, elements) => {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    activeAllyDetail = (activeAllyDetail === index) ? -1 : index;
                    updateAllyDetails();
                }
            }
        }
    });
}
        
// --- UPDATE FUNCTIONS ---
function updateTabs(selectedTab) {
    activeTab = selectedTab.dataset.filter;
    document.querySelectorAll('#tabs-container .tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn === selectedTab);
        btn.classList.toggle('inactive', btn !== selectedTab);
    });
    renderProducts();
}

function updateValueCards(selectedCard) {
    document.querySelectorAll('#values-grid .value-card').forEach(card => {
        if (card === selectedCard) {
            card.classList.toggle('open');
        } else {
            card.classList.remove('open');
        }
    });
}
        
function updateTechDetails() {
    const container = document.getElementById('tech-details');
    if (activeTechDetail === -1) {
        container.innerHTML = `<p class=\"text-gray-500 text-base\">Haga clic en una categoría del gráfico para ver detalles.</p>`;
    } else {
        const title = techData.categories[activeTechDetail];
        const items = techData.details[activeTechDetail].map(item => `<span class=\"inline-block text-sm font-medium m-1 px-3 py-1 rounded-full\" style=\"background-color: var(--color-primary-dark); color: white;\">${item}</span>`).join('');
        container.innerHTML = `
            <h4 class=\"text-lg font-semibold\" style=\"color: var(--color-primary-dark);\">${title}</h4>
            <div class=\"mt-2 flex flex-wrap justify-center\">${items}</div>
        `;
    }
}
        
function updateAllyDetails() {
    const titleEl = document.getElementById('ally-title');
    const listEl = document.getElementById('ally-list');
    listEl.innerHTML = '';

    if (activeAllyDetail === -1) {
        titleEl.innerText = 'Nuestros Aliados';
        listEl.innerHTML = `<li class=\"text-base\">Seleccione un sector del gráfico para ver la lista.</li>`;
    } else {
        const title = alliesData.sectors[activeAllyDetail];
        const items = alliesData.details[activeAllyDetail];
        titleEl.innerText = `Aliados: ${title}`;
        items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            li.classList.add('text-sm');
            listEl.appendChild(li);
        });
    }
}
        
function updateNavScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    let currentSection = 'inicio';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80;
        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });
            
    navLinks.forEach(link => {
        const isActive = link.dataset.section === currentSection;
                
        link.classList.toggle('active', isActive);

        if(link.dataset.section === 'aplica') {
            if (isActive) {
                link.style.backgroundColor = 'var(--color-primary-dark)';
                link.style.color = 'white';
            } else {
                link.style.backgroundColor = 'var(--color-accent-magenta)';
                link.style.color = 'white';
            }
        } else {
            if (isActive) {
                link.style.backgroundColor = 'var(--color-primary-dark)';
                link.style.color = 'white';
            } else {
                link.style.backgroundColor = '';
                link.style.color = ''; 
            }
        }
    });
}
        
function updateApplyButton(career) {
    selectedCareer = career;
    const btn = document.getElementById('apply-btn');
    const linkContainer = document.getElementById('form-link-container');
    const linkEl = document.getElementById('form-link');
            
    document.querySelectorAll('.career-card').forEach(card => {
        card.classList.remove('selected');
    });

    if (career) {
        const selectedCard = document.querySelector(`.career-card[data-career="${career}"]`);
        if (selectedCard) {
            selectedCard.classList.add('selected');
        }

        const formUrl = formUrls[career];

        btn.classList.remove('bg-gray-400', 'cursor-not-allowed');
                
        btn.style.backgroundColor = 'var(--color-primary-dark)';
        btn.classList.add('hover:bg-gray-700'); 
        btn.disabled = false;
        btn.textContent = `2. Aplicar a ${career}`;

        linkEl.href = formUrl;
        linkEl.textContent = formUrl;
        linkEl.style.color = 'var(--color-primary-dark)';
        linkContainer.classList.remove('h-0', 'opacity-0');
        linkContainer.classList.add('h-auto', 'opacity-100');

    } else {
        btn.classList.remove('hover:bg-gray-700');
        btn.classList.add('bg-gray-400', 'cursor-not-allowed');
        btn.style.backgroundColor = '';
        btn.disabled = true;
        btn.textContent = '1. Selecciona tu Carrera';
                
        linkContainer.classList.add('h-0', 'opacity-0');
        linkContainer.classList.remove('h-auto', 'opacity-100');
        linkEl.href = '#';
        linkEl.textContent = '';
    }
}


// --- EVENT LISTENERS ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderValues();
    renderTechChart();
    renderAlliesChart();
    updateTechDetails();
    updateAllyDetails();
            
    document.getElementById('tabs-container').addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            updateTabs(e.target);
        }
    });

    document.getElementById('values-grid').addEventListener('click', (e) => {
        const card = e.target.closest('.value-card');
        if (card) {
            updateValueCards(card);
        }
    });
            
    // Crear sub-listas (acordeón) y listeners
    document.querySelectorAll('.career-card').forEach(card => {
        const career = card.dataset.career;
        const subContainer = document.createElement('div');
        subContainer.className = 'career-sublist';

        (careerOptions[career] || []).forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `career-subbtn ${opt.pill}`;
            btn.textContent = opt.label;
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                updateApplyButton(career);
            });
            subContainer.appendChild(btn);
        });

        card.appendChild(subContainer);

        card.addEventListener('click', () => {
            // toggle actual y cerrar otros
            document.querySelectorAll('.career-sublist').forEach(list => {
                if (list !== subContainer) {
                    list.classList.remove('open');
                }
            });
            subContainer.classList.toggle('open');
        });
    });

    document.getElementById('apply-btn').addEventListener('click', () => {
        if (selectedCareer && formUrls[selectedCareer]) {
            window.open(formUrls[selectedCareer], '_blank');
        } else {
            const msg = document.getElementById('apply-message');
            msg.textContent = 'Por favor, selecciona una carrera antes de aplicar.';
            msg.classList.remove('hidden');
        }
    });

    document.querySelectorAll('a[href^="#"]:not(#form-link)').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
                    
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
                    
            if (window.innerWidth < 768) {
                document.getElementById('mobile-menu').classList.add('hidden');
            }
        });
    });

    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        menuBtn.classList.toggle('open');
    });
    mobileMenu.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
            mobileMenu.classList.add('hidden');
            menuBtn.classList.remove('open');
        }
    });

    updateNavScroll();
});


