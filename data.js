// Base de données des biais cognitifs
const biasesData = [
    {
        id: "confirmation",
        name: "Biais de confirmation",
        category: "decision",
        quadrant: "action", // trop-info, sens, action, memoire
        shortDescription: "Tendance à rechercher et privilégier les informations qui confirment nos croyances existantes.",
        definition: "Le biais de confirmation est la tendance à rechercher, interpréter et mémoriser les informations de manière à confirmer ses idées préconçues. On accorde plus d'importance aux données qui vont dans notre sens et on minimise celles qui les contredisent.",
        limits: [
            "Ce biais n'est pas toujours négatif : il peut aider à maintenir la cohérence de nos croyances",
            "Son intensité varie selon le contexte et l'importance émotionnelle du sujet",
            "Certaines personnes sont plus conscientes de ce biais et tentent de le compenser"
        ],
        counterMeasures: [
            "Chercher activement des sources qui contredisent votre point de vue",
            "Pratiquer la pensée critique en questionnant vos propres hypothèses",
            "Solliciter l'avis de personnes ayant des perspectives différentes",
            "Tenir un journal de vos prédictions et vérifier leur exactitude"
        ],
        examples: [
            {
                title: "Débat politique",
                description: "Une personne ne lit que les médias qui partagent son orientation politique, renforçant ainsi ses convictions sans les remettre en question."
            },
            {
                title: "Investissement boursier",
                description: "Un investisseur convaincu qu'une action va monter ignore les signaux négatifs et ne retient que les analyses optimistes."
            }
        ],
        exercises: [
            {
                title: "L'avocat du diable",
                description: "Choisissez une de vos convictions fortes. Passez 10 minutes à chercher les meilleurs arguments contre cette position. Notez ce que vous ressentez pendant l'exercice."
            },
            {
                title: "Test de prédiction",
                description: "Faites une prédiction sur un événement futur. Notez les raisons de votre prédiction. Quand l'événement se produit, analysez si vous aviez considéré tous les facteurs ou seulement ceux qui confirmaient votre intuition."
            }
        ]
    },
    {
        id: "ancrage",
        name: "Biais d'ancrage",
        category: "decision",
        quadrant: "action",
        shortDescription: "Tendance à se fier excessivement à la première information reçue lors d'une prise de décision.",
        definition: "Le biais d'ancrage se produit lorsqu'on accorde trop d'importance à la première information rencontrée (l'ancre) lors d'une prise de décision. Cette ancre influence ensuite tous les jugements ultérieurs.",
        limits: [
            "L'effet d'ancrage diminue quand on est expert dans le domaine",
            "Être conscient du biais peut réduire son impact, mais rarement l'éliminer complètement"
        ],
        counterMeasures: [
            "Identifier consciemment la première information reçue comme une ancre potentielle",
            "Chercher plusieurs points de référence avant de décider",
            "Commencer votre réflexion par vos propres estimations avant de voir celles des autres"
        ],
        examples: [
            {
                title: "Négociation salariale",
                description: "Le premier chiffre mentionné dans une négociation salariale influence fortement le résultat final, même si ce chiffre est arbitraire."
            }
        ],
        exercises: [
            {
                title: "Estimation indépendante",
                description: "Avant de regarder le prix d'un produit que vous voulez acheter, estimez sa valeur. Comparez ensuite votre estimation au prix réel. Êtes-vous influencé par les prix que vous voyez habituellement ?"
            }
        ]
    },
    {
        id: "disponibilite",
        name: "Biais de disponibilité",
        category: "perception",
        quadrant: "trop-info",
        shortDescription: "Surestimer la probabilité d'événements facilement mémorisables ou récents.",
        definition: "Le biais de disponibilité nous pousse à juger qu'un événement est plus probable s'il nous vient facilement à l'esprit. Les événements récents, dramatiques ou émotionnels sont surestimés.",
        limits: [],
        counterMeasures: [
            "Se baser sur des statistiques plutôt que sur des anecdotes",
            "Prendre du recul face aux événements médiatisés"
        ],
        examples: [
            {
                title: "Peur de l'avion",
                description: "Après un crash aérien médiatisé, beaucoup de gens surestiment le danger de l'avion alors que statistiquement, c'est l'un des moyens de transport les plus sûrs."
            }
        ],
        exercises: []
    }
];

// Catégories avec leurs labels
const categories = {
    all: "Tous",
    decision: "Décision",
    memoire: "Mémoire",
    social: "Social",
    perception: "Perception"
};

// Quadrants de la carte circulaire
const quadrants = {
    "trop-info": {
        name: "Trop d'informations",
        description: "Nous filtrons massivement",
        color: "#FF6B6B",
        startAngle: 0,
        endAngle: 90
    },
    "sens": {
        name: "Manque de sens",
        description: "Nous construisons des histoires",
        color: "#4ECDC4",
        startAngle: 90,
        endAngle: 180
    },
    "action": {
        name: "Besoin d'agir vite",
        description: "Nous devons décider rapidement",
        color: "#95E1D3",
        startAngle: 180,
        endAngle: 270
    },
    "memoire": {
        name: "Que retenir ?",
        description: "Nous renforçons certains souvenirs",
        color: "#F38181",
        startAngle: 270,
        endAngle: 360
    }
};
