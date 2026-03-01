# Cartographie des Biais Cognitifs

Site web pour explorer et comprendre les biais cognitifs.

## Démarrage rapide

Ouvrez simplement `index.html` dans votre navigateur.

## Ajouter un nouveau biais

Éditez le fichier `data.js` et ajoutez un nouvel objet dans le tableau `biasesData` :

```javascript
{
    id: "nom-du-biais",
    name: "Nom du Biais",
    category: "decision", // ou "memoire", "social", "perception"
    shortDescription: "Description courte pour la carte",
    definition: "Définition complète du biais",
    limits: [
        "Première limite ou nuance",
        "Deuxième limite..."
    ],
    counterMeasures: [
        "Premier moyen de lutte",
        "Deuxième moyen..."
    ],
    examples: [
        {
            title: "Titre de l'exemple",
            description: "Description de l'exemple"
        }
    ],
    exercises: [
        {
            title: "Titre de l'exercice",
            description: "Description de l'exercice"
        }
    ]
}
```

## Structure du projet

- `index.html` - Page d'accueil avec la cartographie
- `bias.html` - Page de détail d'un biais
- `data.js` - Base de données des biais
- `app.js` - Logique de la page d'accueil
- `bias.js` - Logique de la page de détail
- `styles.css` - Styles du site

## Fonctionnalités

- Recherche par nom ou description
- Filtrage par catégorie
- Pages détaillées pour chaque biais
- Design responsive
- Facile à enrichir progressivement
