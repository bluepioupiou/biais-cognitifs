// Génération de la carte circulaire SVG
const svgNS = "http://www.w3.org/2000/svg";
const centerX = 400;
const centerY = 400;
const outerRadius = 350;
const innerRadius = 80;

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
        x: centerX + (radius * Math.cos(angleInRadians)),
        y: centerY + (radius * Math.sin(angleInRadians))
    };
}

function createArc(x, y, radius, startAngle, endAngle) {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
        "M", start.x, start.y,
        "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y
    ].join(" ");
}

function createQuadrantPath(startAngle, endAngle) {
    const outerStart = polarToCartesian(centerX, centerY, outerRadius, startAngle);
    const outerEnd = polarToCartesian(centerX, centerY, outerRadius, endAngle);
    const innerStart = polarToCartesian(centerX, centerY, innerRadius, startAngle);
    const innerEnd = polarToCartesian(centerX, centerY, innerRadius, endAngle);
    
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return [
        "M", outerStart.x, outerStart.y,
        "A", outerRadius, outerRadius, 0, largeArcFlag, 1, outerEnd.x, outerEnd.y,
        "L", innerEnd.x, innerEnd.y,
        "A", innerRadius, innerRadius, 0, largeArcFlag, 0, innerStart.x, innerStart.y,
        "Z"
    ].join(" ");
}

function createBiasWedge(bias, index, totalInQuadrant, quadrant) {
    const angleRange = 90;
    const anglePerBias = angleRange / totalInQuadrant;
    const startAngle = quadrant.startAngle + (index * anglePerBias);
    const endAngle = startAngle + anglePerBias;
    
    // Créer le chemin pour le biais
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", createQuadrantPath(startAngle, endAngle));
    path.setAttribute("class", "bias-wedge");
    path.setAttribute("data-bias-id", bias.id);
    path.style.fill = quadrant.color;
    path.style.opacity = "0.7";
    path.style.stroke = "#fff";
    path.style.strokeWidth = "2";
    path.style.cursor = "pointer";
    
    // Événements
    path.addEventListener("mouseenter", function() {
        this.style.opacity = "1";
        this.style.strokeWidth = "3";
        showTooltip(bias, event);
    });
    
    path.addEventListener("mouseleave", function() {
        this.style.opacity = "0.7";
        this.style.strokeWidth = "2";
        hideTooltip();
    });
    
    path.addEventListener("click", function() {
        window.location.href = `bias.html?id=${bias.id}`;
    });
    
    // Ajouter le texte
    const midAngle = (startAngle + endAngle) / 2;
    const textRadius = (outerRadius + innerRadius) / 2;
    const textPos = polarToCartesian(centerX, centerY, textRadius, midAngle);
    
    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("x", textPos.x);
    text.setAttribute("y", textPos.y);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "middle");
    text.setAttribute("class", "bias-label");
    text.setAttribute("pointer-events", "none");
    text.style.fill = "#333";
    text.style.fontSize = "11px";
    text.style.fontWeight = "500";
    
    // Rotation du texte pour suivre l'arc
    const rotation = midAngle;
    text.setAttribute("transform", `rotate(${rotation}, ${textPos.x}, ${textPos.y})`);
    
    // Découper le nom en plusieurs lignes si nécessaire
    const words = bias.name.split(' ');
    if (words.length > 2) {
        const tspan1 = document.createElementNS(svgNS, "tspan");
        tspan1.setAttribute("x", textPos.x);
        tspan1.setAttribute("dy", "-0.6em");
        tspan1.textContent = words.slice(0, 2).join(' ');
        text.appendChild(tspan1);
        
        const tspan2 = document.createElementNS(svgNS, "tspan");
        tspan2.setAttribute("x", textPos.x);
        tspan2.setAttribute("dy", "1.2em");
        tspan2.textContent = words.slice(2).join(' ');
        text.appendChild(tspan2);
    } else {
        text.textContent = bias.name;
    }
    
    return { path, text };
}

function createQuadrantLabel(quadrantKey, quadrant) {
    const group = document.createElementNS(svgNS, "g");
    
    // Titre du quadrant
    const midAngle = (quadrant.startAngle + quadrant.endAngle) / 2;
    const titleRadius = outerRadius + 40;
    const titlePos = polarToCartesian(centerX, centerY, titleRadius, midAngle);
    
    const title = document.createElementNS(svgNS, "text");
    title.setAttribute("x", titlePos.x);
    title.setAttribute("y", titlePos.y);
    title.setAttribute("text-anchor", "middle");
    title.setAttribute("class", "quadrant-title");
    title.style.fill = quadrant.color;
    title.style.fontSize = "18px";
    title.style.fontWeight = "bold";
    title.textContent = quadrant.name;
    
    // Description
    const descRadius = outerRadius + 60;
    const descPos = polarToCartesian(centerX, centerY, descRadius, midAngle);
    
    const desc = document.createElementNS(svgNS, "text");
    desc.setAttribute("x", descPos.x);
    desc.setAttribute("y", descPos.y);
    desc.setAttribute("text-anchor", "middle");
    desc.setAttribute("class", "quadrant-desc");
    desc.style.fill = "#666";
    desc.style.fontSize = "12px";
    desc.textContent = quadrant.description;
    
    group.appendChild(title);
    group.appendChild(desc);
    
    return group;
}

function renderMap() {
    const svg = document.getElementById("bias-map-svg");
    svg.innerHTML = "";
    
    // Grouper les biais par quadrant
    const biasesByQuadrant = {};
    Object.keys(quadrants).forEach(key => {
        biasesByQuadrant[key] = biasesData.filter(b => b.quadrant === key);
    });
    
    // Créer les sections pour chaque quadrant
    Object.entries(quadrants).forEach(([key, quadrant]) => {
        const biasesInQuadrant = biasesByQuadrant[key];
        
        // Si aucun biais défini, créer une section grisée
        if (biasesInQuadrant.length === 0) {
            const emptyPath = document.createElementNS(svgNS, "path");
            emptyPath.setAttribute("d", createQuadrantPath(quadrant.startAngle, quadrant.endAngle));
            emptyPath.style.fill = "#e0e0e0";
            emptyPath.style.opacity = "0.3";
            emptyPath.style.stroke = "#ccc";
            emptyPath.style.strokeWidth = "2";
            svg.appendChild(emptyPath);
            
            // Texte "À définir"
            const midAngle = (quadrant.startAngle + quadrant.endAngle) / 2;
            const textRadius = (outerRadius + innerRadius) / 2;
            const textPos = polarToCartesian(centerX, centerY, textRadius, midAngle);
            
            const text = document.createElementNS(svgNS, "text");
            text.setAttribute("x", textPos.x);
            text.setAttribute("y", textPos.y);
            text.setAttribute("text-anchor", "middle");
            text.style.fill = "#999";
            text.style.fontSize = "14px";
            text.style.fontStyle = "italic";
            text.textContent = "À définir";
            svg.appendChild(text);
        } else {
            // Créer les wedges pour chaque biais
            biasesInQuadrant.forEach((bias, index) => {
                const { path, text } = createBiasWedge(bias, index, biasesInQuadrant.length, quadrant);
                svg.appendChild(path);
                svg.appendChild(text);
            });
        }
        
        // Ajouter le label du quadrant
        const label = createQuadrantLabel(key, quadrant);
        svg.appendChild(label);
    });
    
    // Cercle central
    const centerCircle = document.createElementNS(svgNS, "circle");
    centerCircle.setAttribute("cx", centerX);
    centerCircle.setAttribute("cy", centerY);
    centerCircle.setAttribute("r", innerRadius);
    centerCircle.style.fill = "#fff";
    centerCircle.style.stroke = "#667eea";
    centerCircle.style.strokeWidth = "3";
    svg.appendChild(centerCircle);
    
    // Texte central
    const centerText = document.createElementNS(svgNS, "text");
    centerText.setAttribute("x", centerX);
    centerText.setAttribute("y", centerY - 10);
    centerText.setAttribute("text-anchor", "middle");
    centerText.style.fill = "#667eea";
    centerText.style.fontSize = "16px";
    centerText.style.fontWeight = "bold";
    centerText.textContent = "Biais";
    svg.appendChild(centerText);
    
    const centerText2 = document.createElementNS(svgNS, "text");
    centerText2.setAttribute("x", centerX);
    centerText2.setAttribute("y", centerY + 10);
    centerText2.setAttribute("text-anchor", "middle");
    centerText2.style.fill = "#667eea";
    centerText2.style.fontSize = "16px";
    centerText2.style.fontWeight = "bold";
    centerText2.textContent = "Cognitifs";
    svg.appendChild(centerText2);
}

// Tooltip
const tooltip = document.getElementById("map-tooltip");

function showTooltip(bias, event) {
    tooltip.innerHTML = `
        <strong>${bias.name}</strong><br>
        <span style="font-size: 0.9em;">${bias.shortDescription}</span>
    `;
    tooltip.style.display = "block";
    updateTooltipPosition(event);
}

function hideTooltip() {
    tooltip.style.display = "none";
}

function updateTooltipPosition(event) {
    const x = event.clientX;
    const y = event.clientY;
    tooltip.style.left = (x + 15) + "px";
    tooltip.style.top = (y + 15) + "px";
}

document.addEventListener("mousemove", (e) => {
    if (tooltip.style.display === "block") {
        updateTooltipPosition(e);
    }
});

// Initialisation
renderMap();

// Légende
const legend = document.getElementById("map-legend");
const definedCount = biasesData.length;
legend.innerHTML = `
    <div style="display: flex; align-items: center; gap: 1rem; justify-content: center; flex-wrap: wrap;">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <div style="width: 20px; height: 20px; background: #4ECDC4; border-radius: 4px;"></div>
            <span>Biais définis (${definedCount})</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <div style="width: 20px; height: 20px; background: #e0e0e0; border-radius: 4px;"></div>
            <span>À définir</span>
        </div>
    </div>
`;
