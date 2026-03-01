// Script pour la page d'accueil

// Fonction pour calculer les statistiques de complétion
function calculateCompletionStats() {
    // Compter le total de biais depuis biasesStructure
    let totalBiases = 0;
    const statsByQuadrant = {};
    
    // Initialiser les statistiques par quadrant
    for (const [key, quadrant] of Object.entries(quadrants)) {
        statsByQuadrant[key] = {
            name: quadrant.name,
            color: quadrant.color,
            completed: 0,
            total: 0
        };
    }
    
    // Compter le total par quadrant depuis biasesStructure
    if (typeof biasesStructure !== 'undefined') {
        Object.entries(biasesStructure).forEach(([quadKey, quadrant]) => {
            const quadrantId = Object.keys(quadrants).find(k => quadrants[k].id === quadKey);
            if (quadrantId && statsByQuadrant[quadrantId]) {
                Object.values(quadrant.groups).forEach(group => {
                    const biasCount = group.biases.length;
                    statsByQuadrant[quadrantId].total += biasCount;
                    totalBiases += biasCount;
                });
            }
        });
    }
    
    // Compter les biais complétés par quadrant
    biasesData.forEach(bias => {
        if (statsByQuadrant[bias.quadrant]) {
            statsByQuadrant[bias.quadrant].completed++;
        }
    });
    
    const completedBiases = biasesData.length;
    const percentage = totalBiases > 0 ? Math.round((completedBiases / totalBiases) * 100) : 0;
    
    return {
        total: totalBiases,
        completed: completedBiases,
        percentage: percentage,
        byQuadrant: statsByQuadrant
    };
}

// Fonction pour afficher le cartouche de complétion
function renderCompletionStats() {
    const container = document.getElementById('completion-stats');
    if (!container) return;
    
    const stats = calculateCompletionStats();
    const circumference = 2 * Math.PI * 50; // rayon de 50
    const offset = circumference - (stats.percentage / 100) * circumference;
    
    let categoriesHTML = '';
    for (const [key, data] of Object.entries(stats.byQuadrant)) {
        const categoryPercentage = data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0;
        categoriesHTML += `
            <div class="completion-category" style="border-left-color: ${data.color};">
                <h4>${data.name}</h4>
                <div class="completion-category-bar">
                    <div class="completion-category-progress" 
                         style="width: ${categoryPercentage}%; background: ${data.color};"></div>
                </div>
                <p>${data.completed} / ${data.total} biais complétés (${categoryPercentage}%)</p>
            </div>
        `;
    }
    
    container.innerHTML = `
        <h3>📊 Progression du projet</h3>
        <div class="completion-overview">
            <div class="completion-circle">
                <svg width="120" height="120">
                    <circle class="completion-circle-bg" cx="60" cy="60" r="50"></circle>
                    <circle class="completion-circle-progress" 
                            cx="60" cy="60" r="50"
                            stroke-dasharray="${circumference}"
                            stroke-dashoffset="${offset}"></circle>
                </svg>
                <div class="completion-percentage">${stats.percentage}%</div>
            </div>
            <div class="completion-text">
                <p class="big-number">${stats.completed} / ${stats.total}</p>
                <p>biais cognitifs documentés</p>
            </div>
        </div>
        <div class="completion-categories">
            ${categoriesHTML}
        </div>
    `;
}

// Initialiser le cartouche au chargement de la page
renderCompletionStats();
