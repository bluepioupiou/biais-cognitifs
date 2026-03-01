// Carte circulaire organique avec branches et points
const svgNS = "http://www.w3.org/2000/svg";
const centerX = 700;
const centerY = 700;
const brainRadius = 80;
const categoryRadius = 200; // Rayon pour les 4 grandes catégories
const groupRadius = 380; // Rayon pour les sous-groupes
const biasRadius = 550; // Rayon pour les points de biais

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
        x: centerX + (radius * Math.cos(angleInRadians)),
        y: centerY + (radius * Math.sin(angleInRadians))
    };
}

function createCurvedPath(x1, y1, x2, y2, curvature = 0.3) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Point de contrôle pour la courbe de Bézier
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    
    // Perpendiculaire pour créer la courbure
    const perpX = -dy / distance;
    const perpY = dx / distance;
    
    const controlX = midX + perpX * distance * curvature;
    const controlY = midY + perpY * distance * curvature;
    
    return `M ${x1} ${y1} Q ${controlX} ${controlY} ${x2} ${y2}`;
}

function getBiasData(biasId) {
    return biasesData.find(b => b.id === biasId);
}

function renderOrganicMap() {
    const svg = document.getElementById("bias-map-svg");
    svg.innerHTML = "";
    
    // Groupe pour les branches (dessiner en premier pour qu'elles soient derrière)
    const branchesGroup = document.createElementNS(svgNS, "g");
    branchesGroup.setAttribute("id", "branches");
    svg.appendChild(branchesGroup);
    
    // Groupe pour les labels
    const labelsGroup = document.createElementNS(svgNS, "g");
    labelsGroup.setAttribute("id", "labels");
    svg.appendChild(labelsGroup);
    
    // Groupe pour les points (dessiner en dernier pour qu'ils soient au-dessus)
    const pointsGroup = document.createElementNS(svgNS, "g");
    pointsGroup.setAttribute("id", "points");
    svg.appendChild(pointsGroup);
    
    let definedCount = 0;
    let totalCount = 0;
    
    // Pour chaque quadrant
    Object.entries(biasesStructure).forEach(([quadKey, quadrant]) => {
        const quadrantAngle = 90;
        const quadrantStart = (parseInt(quadKey) - 1) * 90;
        const quadrantEnd = quadrantStart + 90;
        const quadMidAngle = quadrantStart + 45;
        
        // Position de la catégorie principale
        const categoryPos = polarToCartesian(centerX, centerY, categoryRadius, quadMidAngle);
        
        // Branche principale du cerveau à la catégorie
        const brainPos = polarToCartesian(centerX, centerY, brainRadius, quadMidAngle);
        const mainBranch = document.createElementNS(svgNS, "path");
        mainBranch.setAttribute("d", createCurvedPath(brainPos.x, brainPos.y, categoryPos.x, categoryPos.y, 0.1));
        mainBranch.style.stroke = quadrant.color;
        mainBranch.style.strokeWidth = "4";
        mainBranch.style.fill = "none";
        mainBranch.style.opacity = "0.6";
        branchesGroup.appendChild(mainBranch);
        
        // Point de la catégorie principale
        const categoryPoint = document.createElementNS(svgNS, "circle");
        categoryPoint.setAttribute("cx", categoryPos.x);
        categoryPoint.setAttribute("cy", categoryPos.y);
        categoryPoint.setAttribute("r", "12");
        categoryPoint.style.fill = quadrant.color;
        categoryPoint.style.stroke = "#fff";
        categoryPoint.style.strokeWidth = "3";
        categoryPoint.style.cursor = "pointer";
        
        // Rendre le point de catégorie cliquable
        categoryPoint.addEventListener("click", function() {
            window.location.href = `catalog.html?quadrant=${quadKey}`;
        });
        
        categoryPoint.addEventListener("mouseenter", function() {
            this.setAttribute("r", "15");
            this.style.filter = "brightness(1.2)";
        });
        
        categoryPoint.addEventListener("mouseleave", function() {
            this.setAttribute("r", "12");
            this.style.filter = "none";
        });
        
        pointsGroup.appendChild(categoryPoint);
        
        const groups = Object.values(quadrant.groups);
        const groupAngle = quadrantAngle / groups.length;
        
        // Pour chaque sous-groupe
        groups.forEach((group, groupIndex) => {
            const groupStart = quadrantStart + (groupIndex * groupAngle);
            const groupEnd = groupStart + groupAngle;
            const groupMidAngle = (groupStart + groupEnd) / 2;
            
            // Position du sous-groupe
            const groupPos = polarToCartesian(centerX, centerY, groupRadius, groupMidAngle);
            
            // Branche de la catégorie au sous-groupe
            const groupBranch = document.createElementNS(svgNS, "path");
            groupBranch.setAttribute("d", createCurvedPath(categoryPos.x, categoryPos.y, groupPos.x, groupPos.y, 0.15));
            groupBranch.style.stroke = quadrant.colorGroup;
            groupBranch.style.strokeWidth = "3";
            groupBranch.style.fill = "none";
            groupBranch.style.opacity = "0.6";
            branchesGroup.appendChild(groupBranch);
            
            // Point du sous-groupe
            const groupPoint = document.createElementNS(svgNS, "circle");
            groupPoint.setAttribute("cx", groupPos.x);
            groupPoint.setAttribute("cy", groupPos.y);
            groupPoint.setAttribute("r", "8");
            groupPoint.style.fill = quadrant.colorGroup;
            groupPoint.style.stroke = "#fff";
            groupPoint.style.strokeWidth = "2";
            groupPoint.style.opacity = "0.9";
            pointsGroup.appendChild(groupPoint);
            
            // Label du sous-groupe (positionné à l'extérieur)
            const labelRadius = groupRadius + 30;
            const labelPos = polarToCartesian(centerX, centerY, labelRadius, groupMidAngle);
            
            const groupLabel = document.createElementNS(svgNS, "text");
            groupLabel.setAttribute("x", labelPos.x);
            groupLabel.setAttribute("y", labelPos.y);
            groupLabel.setAttribute("text-anchor", "middle");
            groupLabel.setAttribute("dominant-baseline", "middle");
            groupLabel.style.fontSize = "10px";
            groupLabel.style.fill = "#555";
            groupLabel.style.fontWeight = "600";
            groupLabel.style.pointerEvents = "none";
            
            // Rotation pour suivre l'arc
            let rotation = groupMidAngle;
            if (rotation > 90 && rotation < 270) {
                rotation += 180;
            }
            groupLabel.setAttribute("transform", `rotate(${rotation}, ${labelPos.x}, ${labelPos.y})`);
            
            // Découper le texte
            const words = group.name.split(' ');
            const maxWordsPerLine = 3;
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
            
            labelsGroup.appendChild(groupLabel);
            
            // Pour chaque biais dans le groupe
            const biasCount = group.biases.length;
            totalCount += biasCount;
            const biasAngle = groupAngle / biasCount;
            
            group.biases.forEach((bias, biasIndex) => {
                const biasAnglePos = groupStart + (biasIndex * biasAngle) + (biasAngle / 2);
                const biasPos = polarToCartesian(centerX, centerY, biasRadius, biasAnglePos);
                
                const biasData = getBiasData(bias.id);
                const isDefined = !!biasData;
                
                if (isDefined) definedCount++;
                
                // Branche du sous-groupe au biais
                const biasBranch = document.createElementNS(svgNS, "path");
                biasBranch.setAttribute("d", createCurvedPath(groupPos.x, groupPos.y, biasPos.x, biasPos.y, 0.2));
                biasBranch.style.stroke = quadrant.colorBias;
                biasBranch.style.strokeWidth = isDefined ? "2" : "1";
                biasBranch.style.fill = "none";
                biasBranch.style.opacity = isDefined ? "0.5" : "0.2";
                branchesGroup.appendChild(biasBranch);
                
                // Point du biais
                const biasPoint = document.createElementNS(svgNS, "circle");
                biasPoint.setAttribute("cx", biasPos.x);
                biasPoint.setAttribute("cy", biasPos.y);
                biasPoint.setAttribute("r", isDefined ? "6" : "4");
                biasPoint.setAttribute("data-bias-id", bias.id);
                biasPoint.style.fill = isDefined ? quadrant.colorBias : "#ccc";
                biasPoint.style.stroke = "#fff";
                biasPoint.style.strokeWidth = "2";
                biasPoint.style.opacity = isDefined ? "0.9" : "0.4";
                
                if (isDefined) {
                    biasPoint.style.cursor = "pointer";
                    
                    biasPoint.addEventListener("mouseenter", function(e) {
                        this.setAttribute("r", "9");
                        this.style.opacity = "1";
                        // Mettre en évidence la branche
                        biasBranch.style.strokeWidth = "3";
                        biasBranch.style.opacity = "0.7";
                        showTooltip(biasData, e);
                    });
                    
                    biasPoint.addEventListener("mouseleave", function() {
                        this.setAttribute("r", "6");
                        this.style.opacity = "0.9";
                        biasBranch.style.strokeWidth = "2";
                        biasBranch.style.opacity = "0.4";
                        hideTooltip();
                    });
                    
                    biasPoint.addEventListener("click", function() {
                        window.location.href = `bias.html?id=${bias.id}`;
                    });
                } else {
                    biasPoint.addEventListener("mouseenter", function(e) {
                        this.setAttribute("r", "6");
                        this.style.opacity = "0.6";
                        showUndefinedTooltip(bias.name, group.name, e);
                    });
                    
                    biasPoint.addEventListener("mouseleave", function() {
                        this.setAttribute("r", "4");
                        this.style.opacity = "0.4";
                        hideTooltip();
                    });
                }
                
                pointsGroup.appendChild(biasPoint);
                
                // Label du biais (perpendiculaire au rayon)
                const labelDistance = 15; // Distance du point au début du texte
                const labelPos = polarToCartesian(centerX, centerY, biasRadius + labelDistance, biasAnglePos);
                
                const biasLabel = document.createElementNS(svgNS, "text");
                biasLabel.setAttribute("x", labelPos.x);
                biasLabel.setAttribute("y", labelPos.y);
                biasLabel.setAttribute("dominant-baseline", "middle");
                biasLabel.style.fontSize = "7px";
                biasLabel.style.fill = isDefined ? quadrant.colorBias : "#999";
                biasLabel.style.fontWeight = isDefined ? "500" : "400";
                biasLabel.style.pointerEvents = "none";
                biasLabel.style.userSelect = "none";
                
                // Logique d'orientation correcte :
                // Nord à Est (0° à 90°) : point à gauche, texte à droite, rotation +90
                // Est à Sud (90° à 180°) : point à gauche, texte à droite, rotation +90
                // Sud à Ouest (180° à 270°) : point à droite, texte à gauche, rotation -90
                // Ouest à Nord (270° à 360°) : point à droite, texte à gauche, rotation -90
                
                let rotation, textAnchor;
                
                if (biasAnglePos >= 0 && biasAnglePos < 180) {
                    // Moitié droite : texte part vers la droite (extérieur)
                    rotation = biasAnglePos - 90;
                    textAnchor = "start";
                } else {
                    // Moitié gauche : texte part vers la gauche (extérieur)
                    rotation = biasAnglePos + 90;
                    textAnchor = "end";
                }
                
                biasLabel.setAttribute("text-anchor", textAnchor);
                biasLabel.setAttribute("transform", `rotate(${rotation}, ${labelPos.x}, ${labelPos.y})`);
                
                biasLabel.textContent = bias.name;
                labelsGroup.appendChild(biasLabel);
            });
        });
        
        // Label de la catégorie principale (à l'extérieur)
        const categoryLabelRadius = categoryRadius - 50;
        const categoryLabelPos = polarToCartesian(centerX, centerY, categoryLabelRadius, quadMidAngle);
        
        const categoryLabel = document.createElementNS(svgNS, "text");
        categoryLabel.setAttribute("x", categoryLabelPos.x);
        categoryLabel.setAttribute("y", categoryLabelPos.y);
        categoryLabel.setAttribute("text-anchor", "middle");
        categoryLabel.style.fontSize = "20px";
        categoryLabel.style.fontWeight = "bold";
        categoryLabel.style.fill = quadrant.color;
        categoryLabel.style.cursor = "pointer";
        categoryLabel.textContent = quadrant.name;
        
        // Rendre la catégorie cliquable
        categoryLabel.addEventListener("click", function() {
            window.location.href = `catalog.html?quadrant=${quadKey}`;
        });
        
        categoryLabel.addEventListener("mouseenter", function() {
            this.style.textDecoration = "underline";
        });
        
        categoryLabel.addEventListener("mouseleave", function() {
            this.style.textDecoration = "none";
        });
        
        labelsGroup.appendChild(categoryLabel);
        
        // Description de la catégorie
        const categoryDescPos = polarToCartesian(centerX, centerY, categoryLabelRadius - 25, quadMidAngle);
        const categoryDesc = document.createElementNS(svgNS, "text");
        categoryDesc.setAttribute("x", categoryDescPos.x);
        categoryDesc.setAttribute("y", categoryDescPos.y);
        categoryDesc.setAttribute("text-anchor", "middle");
        categoryDesc.style.fontSize = "12px";
        categoryDesc.style.fill = "#666";
        categoryDesc.textContent = quadrant.description;
        labelsGroup.appendChild(categoryDesc);
    });
    
    // Cercle central avec cerveau
    const centerCircle = document.createElementNS(svgNS, "circle");
    centerCircle.setAttribute("cx", centerX);
    centerCircle.setAttribute("cy", centerY);
    centerCircle.setAttribute("r", brainRadius);
    centerCircle.style.fill = "#fff";
    centerCircle.style.stroke = "#667eea";
    centerCircle.style.strokeWidth = "5";
    centerCircle.style.filter = "drop-shadow(0 4px 8px rgba(0,0,0,0.1))";
    pointsGroup.appendChild(centerCircle);
    
    // Emoji cerveau
    const brainEmoji = document.createElementNS(svgNS, "text");
    brainEmoji.setAttribute("x", centerX);
    brainEmoji.setAttribute("y", centerY - 5);
    brainEmoji.setAttribute("text-anchor", "middle");
    brainEmoji.setAttribute("dominant-baseline", "middle");
    brainEmoji.style.fontSize = "70px";
    brainEmoji.textContent = "🧠";
    pointsGroup.appendChild(brainEmoji);
    
    const centerText = document.createElementNS(svgNS, "text");
    centerText.setAttribute("x", centerX);
    centerText.setAttribute("y", centerY + 55);
    centerText.setAttribute("text-anchor", "middle");
    centerText.style.fontSize = "14px";
    centerText.style.fontWeight = "bold";
    centerText.style.fill = "#667eea";
    centerText.textContent = "Biais Cognitifs";
    pointsGroup.appendChild(centerText);
    
    // Mettre à jour la légende
    updateLegend(definedCount, totalCount);
}

function updateLegend(defined, total) {
    const legend = document.getElementById("map-legend");
    const percentage = Math.round((defined / total) * 100);
    
    legend.innerHTML = `
        <div style="display: flex; align-items: center; gap: 2rem; justify-content: center; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <div style="width: 24px; height: 24px; background: linear-gradient(135deg, #FF6B6B, #4ECDC4, #FFB347, #9B59B6); border-radius: 50%;"></div>
                <span><strong>${defined}</strong> biais définis</span>
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <div style="width: 24px; height: 24px; background: #ccc; border-radius: 50%;"></div>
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
        <div style="font-weight: bold; margin-bottom: 0.25rem; color: #333;">${bias.name}</div>
        <div style="font-size: 0.85em; opacity: 0.9; color: #555;">${bias.shortDescription}</div>
        <div style="font-size: 0.75em; margin-top: 0.5rem; opacity: 0.7; color: #667eea;">→ Cliquez pour voir la fiche</div>
    `;
    tooltip.style.display = "block";
    updateTooltipPosition(event);
}

function showUndefinedTooltip(biasName, groupName, event) {
    tooltip.innerHTML = `
        <div style="font-weight: bold; margin-bottom: 0.25rem; color: #666;">${biasName}</div>
        <div style="font-size: 0.85em; opacity: 0.7; font-style: italic; color: #999;">Pas encore défini</div>
        <div style="font-size: 0.75em; margin-top: 0.5rem; opacity: 0.6; color: #888;">${groupName}</div>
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
renderOrganicMap();
