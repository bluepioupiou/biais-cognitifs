// Gestion de la page d'accueil
let currentFilter = 'all';
let searchTerm = '';

// Mapping entre les numéros de quadrant et leurs identifiants
const quadrantMapping = {
    '1': 'trop-info',
    '2': 'sens',
    '3': 'action',
    '4': 'memoire'
};

const reverseQuadrantMapping = {
    'trop-info': '1',
    'sens': '2',
    'action': '3',
    'memoire': '4'
};

// Vérifier si un filtre est passé dans l'URL
function getFilterFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const quadrant = params.get('quadrant');
    if (quadrant && quadrantMapping[quadrant]) {
        return quadrantMapping[quadrant];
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

    grid.innerHTML = filtered.map(bias => `
        <a href="bias.html?id=${bias.id}" class="bias-card">
            <h3>${bias.name}</h3>
            <span class="category-tag">${categories[bias.category]}</span>
            <p>${bias.shortDescription}</p>
        </a>
    `).join('');
}

// Filtres
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        
        // Mettre à jour l'URL
        const url = new URL(window.location);
        if (currentFilter === 'all') {
            url.searchParams.delete('quadrant');
        } else {
            const quadrantNum = reverseQuadrantMapping[currentFilter];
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
renderBiases();
