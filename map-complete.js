// Carte circulaire complète avec hiérarchie
const svgNS = "http://www.w3.org/2000/svg";
const centerX = 500;
const centerY = 500;
const outerRadius = 450;
const innerRadius = 100;

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
        x: centerX + (radius * Math.cos(angleInRadians)),
        y: centerY + (radius * Math.sin(angleInRadians))
    };
}

function createWedgePath(startAngle, endAngle, innerR, outerR) {
    const outerStart = polarToCartesian(centerX, centerY, outerR, startAngle);
    const outerEnd = polarToCartesian(centerX, centerY, outerR, endAngle);
    const innerStart = polarToCartesian(centerX, centerY, innerR, startAngle);
    const innerEnd = polarToCartesian(centerX, centerY, innerR, endAngle);
    
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return [
        "M", outerStart.x, outerStart.y,
        "A", outerR, outerR, 0, largeArcFlag, 1, outerEnd.x, outerEnd.y,
        "L", innerEnd.x, innerEnd.y,
        "A", innerR, innerR, 0, largeArcFlag, 0, innerStart.x, innerStart.y,
        "Z"
    ].join(" ");
}

function getBiasData(biasId) {
    return biasesData.find(b => b.id === biasId);
}

function createBiasWedge(bias, startAngle, endAngle, innerR, outerR, quadrantColor, groupName) {
    const biasData = getBiasData(bias.id);
    const isDefined = !!biasData;
    
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", createWedgePath(startAngle, endAngle, innerR, outerR));
    path.setAttribute("class", "bias-wedge");
    path.setAttribute("data-bias-id", bias.id);
    
    if (isDefined) {
        path.style.fill = quadrantColor;
        path.style.opacity = "0.8";
        path.style.cursor = "pointer";
        
        path.addEventListener("mouseenter", function(e) {
            this.style.opacity = "1";
            this.style.strokeWidth = "3";
            showTooltip(biasData, e);
        });
        
        path.addEventListener("mouseleave", function() {
            this.style.opacity = "0.8";
            this.style.strokeWidth = "1.5";
            hideTooltip();
        });
        
        path.addEventListener("click", function() {
            window.location.href = `bias.html?id=${bias.id}`;
        });
    } else {
        path.style.fill = "#e0e0e0";
        path.style.opacity = "0.3";
        
        path.addEventListener("mouseenter", function(e) {
            this.style.opacity = "0.5";
            showUndefinedTooltip(bias.name, groupName, e);
        });
        
        path.addEventListener("mouseleave", function() {
            this.style.opacity = "0.3";
            hideTooltip();
        });
    }
    
    path.style.stroke = "#fff";
    path.style.strokeWidth = "1.5";
    
    return path;
}

function createBranchLine(startAngle, endAngle, innerR, outerR) {
    const midAngle = (startAngle + endAngle) / 2;
    const innerPoint = polarToCartesian(centerX, centerY, innerRadius, midAngle);
    const outerPoint = polarToCartesian(centerX, centerY, innerR, midAngle);
    
    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", innerPoint.x);
    line.setAttribute("y1", innerPoint.y);
    line.setAttribute("x2", outerPoint.x);
    line.setAttribute("y2", outerPoint.y);
    line.style.stroke = "#999";
    line.style.strokeWidth = "1";
    line.style.opacity = "0.3";
    
    return line;
}

function renderCompleteMap() {
    const svg = document.getElementById("bias-map-svg");
    svg.innerHTML = "";
    
    let definedCount = 0;
    let totalCount = 0;
    
    // Pour chaque quadrant
    Object.entries(biasesStructure).forEach(([quadKey, quadrant]) => {
        const quadrantAngle = 90; // Chaque quadrant = 90°
        const quadrantStart = (parseInt(quadKey) - 1) * 90;
        const quadrantEnd = quadrantStart + 90;
        
        const groups = Object.values(quadrant.groups);
        const groupAngle = quadrantAngle / groups.length;
        
        // Pour chaque groupe dans le quadrant
        groups.forEach((group, groupIndex) => {
            const groupStart = quadrantStart + (groupIndex * groupAngle);
            const groupEnd = groupStart + groupAngle;
            
            const biasCount = group.biases.length;
            totalCount += biasCount;
            
            // Calculer les rayons pour ce groupe
            const groupInnerR = innerRadius + 50;
            const groupOuterR = outerRadius;
            const biasAngle = groupAngle / biasCount;
            
            // Dessiner chaque biais
            group.biases.forEach((bias, biasIndex) => {
                const biasStart = groupStart + (biasIndex * biasAngle);
                const biasEnd = biasStart + biasAngle;
                
                if (getBiasData(bias.id)) definedCount++;
                
                const wedge = createBiasWedge(
                    bias,
                    biasStart,
                    biasEnd,
                    groupInnerR,
                    groupOuterR,
                    quadrant.color,
                    group.name
                );
                svg.appendChild(wedge);
                
                // Ligne de branche (optionnel, peut être trop chargé)
                // const branch = createBranchLine(biasStart, biasEnd, groupInnerR, groupOuterR);
                // svg.appendChild(branch);
            });
            
            // Label du groupe
            const midAngle = (groupStart + groupEnd) / 2;
            const labelRadius = (groupInnerR + groupOuterR) / 2;
            const labelPos = polarToCartesian(centerX, centerY, labelRadius, midAngle);
            
            const groupLabel = document.createElementNS(svgNS, "text");
            groupLabel.setAttribute("x", labelPos.x);
            groupLabel.setAttribute("y", labelPos.y);
            groupLabel.setAttribute("text-anchor", "middle");
            groupLabel.setAttribute("dominant-baseline", "middle");
            groupLabel.style.fontSize = "9px";
            groupLabel.style.fill = "#666";
            groupLabel.style.fontWeight = "600";
            groupLabel.style.pointerEvents = "none";
            
            // Rotation pour suivre l'arc
            let rotation = midAngle;
            if (rotation > 90 && rotation < 270) {
                rotation += 180; // Inverser le texte pour qu'il soit lisible
            }
            groupLabel.setAttribute("transform", `rotate(${rotation}, ${labelPos.x}, ${labelPos.y})`);
            
            // Découper le texte en plusieurs lignes
            const words = group.name.split(' ');
            const maxWordsPerLine = 4;
            const lines = [];
            for (let i = 0; i < words.length; i += maxWordsPerLine) {
                lines.push(words.slice(i, i + maxWordsPerLine).join(' '));
            }
            
            if (lines.length === 1) {
                groupLabel.textContent = lines[0];
            } else {
                lines.forEach((line, i) => {
                    const tspan = document.createElementNS(svgNS, "tspan");
                    tspan.setAttribute("x", labelPos.x);
                    tspan.setAttribute("dy", i === 0 ? `-${(lines.length - 1) * 0.5}em` : "1em");
                    tspan.textContent = line;
                    groupLabel.appendChild(tspan);
                });
            }
            
            svg.appendChild(groupLabel);
        });
        
        // Label du quadrant principal
        const quadMidAngle = quadrantStart + 45;
        const quadLabelRadius = outerRadius + 60;
        const quadLabelPos = polarToCartesian(centerX, centerY, quadLabelRadius, quadMidAngle);
        
        const quadLabel = document.createElementNS(svgNS, "text");
        quadLabel.setAttribute("x", quadLabelPos.x);
        quadLabel.setAttribute("y", quadLabelPos.y);
        quadLabel.setAttribute("text-anchor", "middle");
        quadLabel.style.fontSize = "18px";
        quadLabel.style.fontWeight = "bold";
        quadLabel.style.fill = quadrant.color;
        quadLabel.textContent = quadrant.name;
        svg.appendChild(quadLabel);
        
        // Description du quadrant
        const quadDescRadius = outerRadius + 85;
        const quadDescPos = polarToCartesian(centerX, centerY, quadDescRadius, quadMidAngle);
        
        const quadDesc = document.createElementNS(svgNS, "text");
        quadDesc.setAttribute("x", quadDescPos.x);
        quadDesc.setAttribute("y", quadDescPos.y);
        quadDesc.setAttribute("text-anchor", "middle");
        quadDesc.style.fontSize = "13px";
        quadDesc.style.fill = "#666";
        quadDesc.textContent = quadrant.description;
        svg.appendChild(quadDesc);
    });
    
    // Cercle central avec icône de cerveau
    const centerCircle = document.createElementNS(svgNS, "circle");
    centerCircle.setAttribute("cx", centerX);
    centerCircle.setAttribute("cy", centerY);
    centerCircle.setAttribute("r", innerRadius);
    centerCircle.style.fill = "#fff";
    centerCircle.style.stroke = "#667eea";
    centerCircle.style.strokeWidth = "4";
    svg.appendChild(centerCircle);
    
    // Emoji cerveau au centre
    const brainEmoji = document.createElementNS(svgNS, "text");
    brainEmoji.setAttribute("x", centerX);
    brainEmoji.setAttribute("y", centerY - 10);
    brainEmoji.setAttribute("text-anchor", "middle");
    brainEmoji.setAttribute("dominant-baseline", "middle");
    brainEmoji.style.fontSize = "60px";
    brainEmoji.textContent = "🧠";
    svg.appendChild(brainEmoji);
    
    const centerText = document.createElementNS(svgNS, "text");
    centerText.setAttribute("x", centerX);
    centerText.setAttribute("y", centerY + 50);
    centerText.setAttribute("text-anchor", "middle");
    centerText.style.fontSize = "16px";
    centerText.style.fontWeight = "bold";
    centerText.style.fill = "#667eea";
    centerText.textContent = "Biais Cognitifs";
    svg.appendChild(centerText);
    
    // Mettre à jour la légende
    updateLegend(definedCount, totalCount);
}

function updateLegend(defined, total) {
    const legend = document.getElementById("map-legend");
    const percentage = Math.round((defined / total) * 100);
    
    legend.innerHTML = `
        <div style="display: flex; align-items: center; gap: 2rem; justify-content: center; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <div style="width: 24px; height: 24px; background: linear-gradient(135deg, #FF6B6B, #4ECDC4, #95E1D3, #F38181); border-radius: 4px;"></div>
                <span><strong>${defined}</strong> biais définis</span>
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <div style="width: 24px; height: 24px; background: #e0e0e0; border-radius: 4px;"></div>
                <span><strong>${total - defined}</strong> à définir</span>
            </div>
            <div style="padding: 0.5rem 1rem; background: #f0f0f0; border-radius: 20px;">
                <strong>${percentage}%</strong> complété
            </div>
        </div>
    `;
}

// Tooltip
const tooltip = document.getElementById("map-tooltip");

function showTooltip(bias, event) {
    tooltip.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 0.25rem;">${bias.name}</div>
        <div style="font-size: 0.85em; opacity: 0.9;">${bias.shortDescription}</div>
        <div style="font-size: 0.75em; margin-top: 0.5rem; opacity: 0.7;">Cliquez pour voir la fiche complète</div>
    `;
    tooltip.style.display = "block";
    updateTooltipPosition(event);
}

function showUndefinedTooltip(biasName, groupName, event) {
    tooltip.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 0.25rem;">${biasName}</div>
        <div style="font-size: 0.85em; opacity: 0.7; font-style: italic;">Pas encore défini</div>
        <div style="font-size: 0.75em; margin-top: 0.5rem; opacity: 0.6;">${groupName}</div>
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
renderCompleteMap();
