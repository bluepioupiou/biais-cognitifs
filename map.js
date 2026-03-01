// Gestion du zoom de la carte
const mapContainer = document.getElementById('map-container');
const mapImage = document.getElementById('map-image');
let scale = 1;
let panning = false;
let pointX = 0;
let pointY = 0;
let start = { x: 0, y: 0 };

// Zoom avec la molette
mapContainer.addEventListener('wheel', (e) => {
    e.preventDefault();
    
    const xs = (e.clientX - pointX) / scale;
    const ys = (e.clientY - pointY) / scale;
    
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    scale = Math.min(Math.max(1, scale + delta), 4);
    
    pointX = e.clientX - xs * scale;
    pointY = e.clientY - ys * scale;
    
    updateTransform();
});

// Pan avec la souris
mapContainer.addEventListener('mousedown', (e) => {
    e.preventDefault();
    start = { x: e.clientX - pointX, y: e.clientY - pointY };
    panning = true;
    mapContainer.style.cursor = 'grabbing';
});

mapContainer.addEventListener('mousemove', (e) => {
    if (!panning) return;
    e.preventDefault();
    pointX = e.clientX - start.x;
    pointY = e.clientY - start.y;
    updateTransform();
});

mapContainer.addEventListener('mouseup', () => {
    panning = false;
    mapContainer.style.cursor = scale > 1 ? 'grab' : 'default';
});

mapContainer.addEventListener('mouseleave', () => {
    panning = false;
    mapContainer.style.cursor = scale > 1 ? 'grab' : 'default';
});

function updateTransform() {
    mapImage.style.transform = `translate(${pointX}px, ${pointY}px) scale(${scale})`;
    mapContainer.style.cursor = scale > 1 ? 'grab' : 'default';
}

// Boutons de contrôle
document.getElementById('zoom-in').addEventListener('click', () => {
    scale = Math.min(scale + 0.2, 4);
    updateTransform();
});

document.getElementById('zoom-out').addEventListener('click', () => {
    scale = Math.max(scale - 0.2, 1);
    if (scale === 1) {
        pointX = 0;
        pointY = 0;
    }
    updateTransform();
});

document.getElementById('zoom-reset').addEventListener('click', () => {
    scale = 1;
    pointX = 0;
    pointY = 0;
    updateTransform();
});

// Zones cliquables pour les biais
// Coordonnées approximatives basées sur l'image (à ajuster selon vos besoins)
const biasAreas = [
    // Format: { id: "id-du-biais", x: pourcentage, y: pourcentage, width: pourcentage, height: pourcentage }
    { id: "confirmation", x: 15, y: 35, width: 8, height: 5 },
    { id: "ancrage", x: 25, y: 35, width: 8, height: 5 },
    { id: "disponibilite", x: 35, y: 35, width: 8, height: 5 },
];

// Créer les zones cliquables
function createClickableAreas() {
    const overlay = document.getElementById('map-overlay');
    
    biasAreas.forEach(area => {
        const bias = biasesData.find(b => b.id === area.id);
        if (!bias) return;
        
        const hotspot = document.createElement('a');
        hotspot.href = `bias.html?id=${area.id}`;
        hotspot.className = 'bias-hotspot';
        hotspot.style.left = `${area.x}%`;
        hotspot.style.top = `${area.y}%`;
        hotspot.style.width = `${area.width}%`;
        hotspot.style.height = `${area.height}%`;
        hotspot.title = bias.name;
        
        // Tooltip au survol
        const tooltip = document.createElement('div');
        tooltip.className = 'bias-tooltip';
        tooltip.textContent = bias.name;
        hotspot.appendChild(tooltip);
        
        overlay.appendChild(hotspot);
    });
}

// Initialisation
createClickableAreas();

// Instructions pour l'utilisateur
const instructions = document.createElement('div');
instructions.className = 'map-instructions';
instructions.innerHTML = `
    <p>💡 Utilisez la molette pour zoomer • Cliquez et glissez pour déplacer</p>
    <p style="font-size: 0.9em; margin-top: 0.5rem; opacity: 0.8;">
        ⚠️ Zones cliquables en cours de configuration - Pour l'instant, seuls quelques biais sont cliquables
    </p>
`;
mapContainer.parentElement.insertBefore(instructions, mapContainer);
