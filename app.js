// Gestion de la page catalogue
let currentFilter = 'all';
let searchTerm = '';

// Mapping entre les numéros de quadrant et leurs identifiants
function getQuadrantIdFromNumber(num) {
    for (const [key, value] of Object.entries(quadrants)) {
        if (value.id === num) return key;
    }
    return null;
}

function getQuadrantNumberFromId(id) {
    return quadrants[id] ? quadrants[id].id : null;
}

// Vérifier si un filtre est passé dans l'URL
function getFilterFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const quadrantNum = params.get('quadrant');
    if (quadrantNum) {
        return getQuadrantIdFromNumber(quadrantNum) || 'all';
    }
    return 'all';
}

function renderBiases() {
    const grid = document.getElementById('biases-grid');
    
    const filtered = biasesData.filter(bias => {
        const matchesCategory = currentFilter === 'all' || bias.quadrant === currentFilter;
        const matchesSearch = bias.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            bias.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">Aucun biais trouvé</p>';
        return;
    }

    grid.innerHTML = filtered.map(bias => {
        const quadrant = quadrants[bias.quadrant];
        const quadrantColor = quadrant ? quadrant.color : '#667eea';
        const quadrantName = quadrant ? quadrant.name : categories[bias.category];
        
        return `
            <a href="bias.html?id=${bias.id}" class="bias-card">
                <h3 style="color: ${quadrantColor};">${bias.name}</h3>
                <span class="category-tag" style="background: ${quadrantColor}20; color: ${quadrantColor}; border: 1px solid ${quadrantColor}40;">
                    ${quadrantName}
                </span>
                <p>${bias.shortDescription}</p>
            </a>
        `;
    }).join('');
}

// Filtres
document.querySelectorAll('.filter-btn').forEach(btn => {
    const category = btn.dataset.category;
    
    // Appliquer la couleur du quadrant au bouton
    if (category !== 'all' && quadrants[category]) {
        btn.style.setProperty('--filter-color', quadrants[category].color);
    }
    
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = category;
        
        // Mettre à jour l'URL
        const url = new URL(window.location);
        if (currentFilter === 'all') {
            url.searchParams.delete('quadrant');
        } else {
            const quadrantNum = getQuadrantNumberFromId(currentFilter);
            if (quadrantNum) {
                url.searchParams.set('quadrant', quadrantNum);
            }
        }
        window.history.pushState({}, '', url);
        
        renderBiases();
    });
});

// Recherche
document.getElementById('search').addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderBiases();
});

// Initialisation avec filtre depuis l'URL si présent
currentFilter = getFilterFromUrl();
// Activer le bon bouton de filtre
const filterBtn = document.querySelector(`[data-category="${currentFilter}"]`);
if (filterBtn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    filterBtn.classList.add('active');
}

// Afficher les biais
renderBiases();
