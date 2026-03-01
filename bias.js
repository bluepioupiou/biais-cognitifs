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

    document.title = `${bias.name} - Biais Cognitifs`;
    document.getElementById('bias-title').textContent = bias.name;
    document.getElementById('bias-category').textContent = categories[bias.category];
    document.getElementById('bias-definition').textContent = bias.definition;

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

    // Exemples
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
}

renderBiasDetail();
