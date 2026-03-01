// Quadrants de la carte circulaire avec toutes leurs propriétés et variations de couleurs
const quadrants = {
    "trop-info": {
        id: "1",
        name: "Trop d'informations",
        description: "Nous filtrons massivement",
        color: "#FF6B6B",           // Couleur principale (catégorie)
        colorGroup: "#FF8E8E",      // Couleur pour les sous-groupes
        colorBias: "#FFB1B1",       // Couleur pour les biais individuels
        startAngle: 0,
        endAngle: 90
    },
    "sens": {
        id: "2",
        name: "Pas assez de sens",
        description: "Nous construisons des histoires",
        color: "#4ECDC4",           // Couleur principale (catégorie)
        colorGroup: "#6FD9D1",      // Couleur pour les sous-groupes
        colorBias: "#90E5DE",       // Couleur pour les biais individuels
        startAngle: 90,
        endAngle: 180
    },
    "action": {
        id: "3",
        name: "Besoin d'agir vite",
        description: "Nous devons décider rapidement",
        color: "#667eea",           // Couleur principale (bleu/violet)
        colorGroup: "#8599ee",      // Couleur pour les sous-groupes
        colorBias: "#a4b4f2",       // Couleur pour les biais individuels
        startAngle: 180,
        endAngle: 270
    },
    "memoire": {
        id: "4",
        name: "Que retenir ?",
        description: "Nous renforçons certains souvenirs",
        color: "#FFB347",           // Couleur principale (catégorie)
        colorGroup: "#FFC670",      // Couleur pour les sous-groupes
        colorBias: "#FFD999",       // Couleur pour les biais individuels
        startAngle: 270,
        endAngle: 360
    }
};
