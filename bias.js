// Gestion de la page détail d'un biais
function getBiasFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    return biasesData.find(bias => bias.id === id);
}

function renderBiasDetail() {
    const bias = getBiasFromUrl();
    
    if (!bias) {
        document.getElementById('bias-content').innerHTML = '<p>Biais non trouvé</p>';
        return;
    }

    const quadrant = quadrants[bias.quadrant];
    const quadrantColor = quadrant ? quadrant.color : '#667eea';
    const quadrantName = quadrant ? quadrant.name : categories[bias.category];
    const quadrantNum = quadrant ? quadrant.id : '1';

    document.title = `${bias.name} - Biais Cognitifs`;
    document.getElementById('bias-title').textContent = bias.name;
    document.getElementById('bias-title').style.color = quadrantColor;
    
    const categoryLink = document.getElementById('bias-category-link');
    categoryLink.textContent = quadrantName;
    categoryLink.style.background = `${quadrantColor}20`;
    categoryLink.style.color = quadrantColor;
    categoryLink.style.border = `1px solid ${quadrantColor}40`;
    categoryLink.href = `catalog.html?quadrant=${quadrantNum}`;
    categoryLink.title = `Voir tous les biais de la catégorie "${quadrantName}"`;
    
    document.getElementById('bias-definition').textContent = bias.definition;

    // Exemples (déplacés en 2ème position)
    if (bias.examples && bias.examples.length > 0) {
        document.getElementById('bias-examples').innerHTML = bias.examples.map(example => `
            <div class="example-item">
                <h4>${example.title}</h4>
                <p>${example.description}</p>
            </div>
        `).join('');
    } else {
        document.getElementById('examples-section').style.display = 'none';
    }

    // Historique
    if (bias.history) {
        document.getElementById('bias-history').innerHTML = `<p>${bias.history}</p>`;
    } else {
        document.getElementById('history-section').style.display = 'none';
    }

    // Limites
    if (bias.limits && bias.limits.length > 0) {
        document.getElementById('bias-limits').innerHTML = `
            <ul>
                ${bias.limits.map(limit => `<li>${limit}</li>`).join('')}
            </ul>
        `;
    } else {
        document.getElementById('limits-section').style.display = 'none';
    }

    // Moyens de lutte
    if (bias.counterMeasures && bias.counterMeasures.length > 0) {
        document.getElementById('bias-counter').innerHTML = `
            <ul>
                ${bias.counterMeasures.map(measure => `<li>${measure}</li>`).join('')}
            </ul>
        `;
    } else {
        document.getElementById('counter-section').style.display = 'none';
    }

    // Exercices
    if (bias.exercises && bias.exercises.length > 0) {
        document.getElementById('bias-exercises').innerHTML = bias.exercises.map(exercise => `
            <div class="exercise-item">
                <h4>${exercise.title}</h4>
                <p>${exercise.description}</p>
            </div>
        `).join('');
    } else {
        document.getElementById('exercises-section').style.display = 'none';
    }

    // Références
    if (bias.references && bias.references.length > 0) {
        document.getElementById('bias-references').innerHTML = `
            <ul class="references-list">
                ${bias.references.map(ref => `
                    <li>
                        ${ref.url ? `<a href="${ref.url}" target="_blank" rel="noopener noreferrer">${ref.title}</a>` : ref.title}
                        ${ref.authors ? `<span class="ref-authors"> - ${ref.authors}</span>` : ''}
                        ${ref.year ? `<span class="ref-year"> (${ref.year})</span>` : ''}
                        ${ref.description ? `<p class="ref-description">${ref.description}</p>` : ''}
                    </li>
                `).join('')}
            </ul>
        `;
    } else {
        document.getElementById('references-section').style.display = 'none';
    }
}

renderBiasDetail();
