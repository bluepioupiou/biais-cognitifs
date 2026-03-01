// Base de données des biais cognitifs
const biasesData = [
    {
        id: "confirmation",
        name: "Biais de confirmation",
        category: "decision",
        quadrant: "action", // trop-info, sens, action, memoire
        shortDescription: "Tendance à rechercher et privilégier les informations qui confirment nos croyances existantes.",
        definition: "Le biais de confirmation est la tendance à rechercher, interpréter et mémoriser les informations de manière à confirmer ses idées préconçues. On accorde plus d'importance aux données qui vont dans notre sens et on minimise celles qui les contredisent.",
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
        history: "Le biais de confirmation a été étudié pour la première fois par le psychologue Peter Wason dans les années 1960. Son expérience célèbre avec la tâche de sélection (Wason selection task) a démontré que les gens ont tendance à chercher des preuves confirmant leurs hypothèses plutôt que de les réfuter. Depuis, de nombreuses études en psychologie cognitive et sociale ont confirmé l'omniprésence de ce biais dans divers domaines.",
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
        exercises: [
            {
                title: "L'avocat du diable",
                description: "Choisissez une de vos convictions fortes. Passez 10 minutes à chercher les meilleurs arguments contre cette position. Notez ce que vous ressentez pendant l'exercice."
            },
            {
                title: "Test de prédiction",
                description: "Faites une prédiction sur un événement futur. Notez les raisons de votre prédiction. Quand l'événement se produit, analysez si vous aviez considéré tous les facteurs ou seulement ceux qui confirmaient votre intuition."
            }
        ],
        references: [
            {
                title: "Confirmation bias - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Confirmation_bias",
                description: "Article encyclopédique complet sur le biais de confirmation"
            },
            {
                title: "On the failure to eliminate hypotheses in a conceptual task",
                authors: "Peter Wason",
                year: "1960",
                url: "https://doi.org/10.1080/17470216008416717",
                description: "L'étude originale de Wason qui a mis en évidence le biais de confirmation"
            },
            {
                title: "Confirmation Bias: A Ubiquitous Phenomenon in Many Guises",
                authors: "Raymond Nickerson",
                year: "1998",
                url: "https://doi.org/10.3102/0034654398002002175",
                description: "Revue complète de la littérature sur le biais de confirmation"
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
        examples: [
            {
                title: "Négociation salariale",
                description: "Le premier chiffre mentionné dans une négociation salariale influence fortement le résultat final, même si ce chiffre est arbitraire."
            },
            {
                title: "Prix en magasin",
                description: "Un produit affiché à 100€ puis soldé à 70€ semble être une bonne affaire, même si sa valeur réelle est de 50€. Le prix initial sert d'ancre."
            }
        ],
        history: "Le biais d'ancrage a été identifié et formalisé par les psychologues Amos Tversky et Daniel Kahneman en 1974 dans leur article fondateur sur les heuristiques de jugement. Leur expérience célèbre avec une roue de la fortune a démontré que même des nombres complètement aléatoires peuvent servir d'ancres et influencer les estimations. Depuis, ce biais a été largement étudié en économie comportementale, en négociation et en prise de décision.",
        limits: [
            "L'effet d'ancrage diminue quand on est expert dans le domaine",
            "Être conscient du biais peut réduire son impact, mais rarement l'éliminer complètement"
        ],
        counterMeasures: [
            "Identifier consciemment la première information reçue comme une ancre potentielle",
            "Chercher plusieurs points de référence avant de décider",
            "Commencer votre réflexion par vos propres estimations avant de voir celles des autres"
        ],
        exercises: [
            {
                title: "Estimation indépendante",
                description: "Avant de regarder le prix d'un produit que vous voulez acheter, estimez sa valeur. Comparez ensuite votre estimation au prix réel. Êtes-vous influencé par les prix que vous voyez habituellement ?"
            }
        ],
        references: [
            {
                title: "Anchoring effect - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Anchoring_effect",
                description: "Article encyclopédique sur l'effet d'ancrage"
            },
            {
                title: "Judgment under Uncertainty: Heuristics and Biases",
                authors: "Amos Tversky, Daniel Kahneman",
                year: "1974",
                url: "https://doi.org/10.1126/science.185.4157.1124",
                description: "Article fondateur décrivant l'heuristique d'ancrage et d'ajustement"
            },
            {
                title: "Anchoring and Adjustment Heuristic",
                authors: "Nicholas Epley, Thomas Gilovich",
                year: "2006",
                url: "https://doi.org/10.1111/j.1467-9280.2006.01783.x",
                description: "Étude moderne sur les mécanismes de l'ancrage"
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
        examples: [
            {
                title: "Peur de l'avion",
                description: "Après un crash aérien médiatisé, beaucoup de gens surestiment le danger de l'avion alors que statistiquement, c'est l'un des moyens de transport les plus sûrs."
            },
            {
                title: "Risque de requin",
                description: "Les attaques de requins sont largement médiatisées, ce qui fait surestimer leur fréquence. En réalité, on a plus de chances de mourir d'une chute de noix de coco."
            }
        ],
        history: "L'heuristique de disponibilité a été introduite par Amos Tversky et Daniel Kahneman en 1973. Leurs recherches ont montré que les gens évaluent la fréquence ou la probabilité d'un événement en fonction de la facilité avec laquelle des exemples leur viennent à l'esprit. Ce biais explique pourquoi les événements dramatiques ou récents influencent disproportionnellement nos perceptions des risques, même face à des données statistiques contradictoires.",
        limits: [
            "L'effet est plus fort pour les événements émotionnellement chargés",
            "Les experts dans un domaine sont moins affectés par ce biais dans leur domaine d'expertise",
            "La disponibilité peut parfois refléter une fréquence réelle dans notre environnement immédiat"
        ],
        counterMeasures: [
            "Se baser sur des statistiques plutôt que sur des anecdotes",
            "Prendre du recul face aux événements médiatisés",
            "Chercher activement des informations sur la fréquence réelle des événements",
            "Se demander si un souvenir est facilement accessible parce qu'il est fréquent ou simplement mémorable"
        ],
        exercises: [
            {
                title: "Estimation de risques",
                description: "Listez 5 causes de décès que vous pensez être les plus fréquentes. Comparez ensuite avec les statistiques réelles. Quelles différences observez-vous ?"
            },
            {
                title: "Journal des actualités",
                description: "Pendant une semaine, notez les événements dramatiques dans les médias. À la fin, réfléchissez : ces événements sont-ils vraiment représentatifs de la réalité quotidienne ?"
            }
        ],
        references: [
            {
                title: "Availability heuristic - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Availability_heuristic",
                description: "Article encyclopédique sur l'heuristique de disponibilité"
            },
            {
                title: "Availability: A heuristic for judging frequency and probability",
                authors: "Amos Tversky, Daniel Kahneman",
                year: "1973",
                url: "https://doi.org/10.1016/0010-0285(73)90033-9",
                description: "Article original introduisant l'heuristique de disponibilité"
            },
            {
                title: "Judged frequency of lethal events",
                authors: "Sarah Lichtenstein, Paul Slovic, Baruch Fischhoff",
                year: "1978",
                url: "https://doi.org/10.1037/0096-3445.107.4.340",
                description: "Étude classique sur la surestimation des risques dramatiques"
            }
        ]
    },
    {
        id: "survivorship",
        name: "Biais du survivant",
        category: "perception",
        quadrant: "sens",
        shortDescription: "Se concentrer sur les succès visibles en ignorant les échecs invisibles.",
        definition: "Le biais du survivant est l'erreur logique qui consiste à se concentrer uniquement sur les personnes ou les choses qui ont survécu à un processus de sélection, tout en ignorant complètement celles qui n'ont pas survécu. Cela crée des conclusions trompeuses sur les causes réelles du succès ou de l'échec.",
        examples: [
            {
                title: "Avions de la Seconde Guerre mondiale",
                description: "Pendant la Seconde Guerre mondiale, l'armée américaine voulait renforcer les avions. En analysant les impacts de balles sur les avions revenus de mission, ils voulaient blinder les zones les plus touchées (ailes et queue). Le statisticien Abraham Wald a eu l'intuition inverse : il fallait renforcer les zones sans impacts (moteur), car les avions touchés là n'étaient jamais revenus."
            },
            {
                title: "Entrepreneurs à succès",
                description: "On étudie les parcours de Steve Jobs, Bill Gates ou Mark Zuckerberg qui ont abandonné l'université et réussi. Mais on ignore les milliers d'entrepreneurs qui ont aussi abandonné leurs études et échoué. Cela crée l'illusion que quitter l'université mène au succès."
            },
            {
                title: "Fonds d'investissement",
                description: "Les performances des fonds d'investissement semblent meilleures qu'elles ne le sont réellement, car les fonds qui ont échoué et fermé ne sont plus inclus dans les statistiques."
            }
        ],
        history: "Le concept de biais du survivant a été popularisé par l'histoire d'Abraham Wald, un statisticien austro-hongrois qui a travaillé pour le Statistical Research Group pendant la Seconde Guerre mondiale. Son analyse contre-intuitive des dommages sur les avions de combat a sauvé d'innombrables vies. Le terme lui-même a été formalisé plus tard dans les études sur les biais cognitifs et est devenu un concept clé en statistiques, en finance et en analyse de données.",
        limits: [
            "Dans certains cas, étudier les survivants peut fournir des informations utiles si on est conscient du biais",
            "Le biais est plus problématique quand le taux d'échec est élevé et invisible",
            "Certains domaines documentent mieux les échecs que d'autres"
        ],
        counterMeasures: [
            "Chercher activement des données sur les échecs et les disparus",
            "Se demander : 'Qui ou quoi manque dans cette analyse ?'",
            "Étudier les taux de base et les statistiques complètes, pas seulement les cas visibles",
            "Être sceptique face aux conseils basés uniquement sur des success stories",
            "Considérer le dénominateur : combien ont essayé vs combien ont réussi ?"
        ],
        exercises: [
            {
                title: "Analyse de success stories",
                description: "Choisissez un domaine (entrepreneuriat, sport, art). Listez 5 personnes célèbres qui ont réussi. Puis recherchez : combien de personnes ont tenté la même chose et échoué ? Quel est le véritable taux de succès ?"
            },
            {
                title: "Le jeu des conseils",
                description: "Quand vous lisez un conseil de réussite (ex: 'Levez-vous à 5h du matin'), demandez-vous : combien de gens qui se lèvent à 5h ont échoué ? Ce conseil est-il vraiment la cause du succès ?"
            }
        ],
        references: [
            {
                title: "Survivorship bias - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Survivorship_bias",
                description: "Article encyclopédique complet sur le biais du survivant"
            },
            {
                title: "Abraham Wald and the Missing Bullet Holes",
                url: "https://mcdreeamie.medium.com/bullet-holes-bias-the-story-of-abraham-wald-cfdbd4ff2",
                description: "L'histoire célèbre d'Abraham Wald et son analyse des avions pendant la WWII"
            },
            {
                title: "Survivorship Bias",
                authors: "The Decision Lab",
                url: "https://thedecisionlab.com/biases/survivorship-bias",
                description: "Analyse détaillée du biais avec exemples modernes en business"
            },
            {
                title: "Why Copying Winners Rarely Works",
                url: "https://richsmiths.blog/the-survivorship-illusion-why-copying-winners-rarely-works/",
                description: "Article sur les dangers d'imiter les gagnants sans considérer les perdants"
            }
        ]
    },
    {
        id: "list-length",
        name: "Effet de longueur de liste",
        category: "memoire",
        quadrant: "memoire",
        shortDescription: "Plus une liste est longue, plus la proportion d'éléments rappelés diminue.",
        definition: "L'effet de longueur de liste est un phénomène de mémoire où, à mesure que le nombre d'éléments dans une liste augmente, la probabilité de se rappeler correctement chaque élément diminue. Bien que le nombre absolu d'éléments rappelés puisse augmenter, la proportion d'éléments mémorisés décroît significativement avec des listes plus longues.",
        examples: [
            {
                title: "Liste de courses",
                description: "Si vous avez une liste de 5 articles, vous vous souviendrez probablement de 4 ou 5 (80-100%). Mais avec une liste de 20 articles sans la noter, vous n'en retiendrez peut-être que 8 ou 10 (40-50%), même si c'est plus en nombre absolu."
            },
            {
                title: "Présentation professionnelle",
                description: "Lors d'une présentation, si vous énumérez 3 points clés, votre audience s'en souviendra probablement. Si vous en énumérez 15, même si certains sont mémorisés, la proportion retenue sera beaucoup plus faible."
            },
            {
                title: "Numéro de téléphone",
                description: "Il est facile de retenir un code à 4 chiffres, mais beaucoup plus difficile de mémoriser un numéro à 15 chiffres sans le découper en segments plus courts."
            }
        ],
        history: "L'effet de longueur de liste a été étudié dans le cadre des recherches sur la mémoire à court terme et la mémoire de travail. Les travaux d'Hermann Ebbinghaus à la fin du 19ème siècle sur la mémorisation de listes ont posé les bases de cette découverte. Des recherches ultérieures ont montré que cet effet interagit avec d'autres phénomènes comme les effets de primauté et de récence (tendance à mieux se souvenir du début et de la fin d'une liste).",
        limits: [
            "L'effet peut être atténué par des stratégies de mémorisation comme le regroupement (chunking)",
            "Les experts dans un domaine peuvent mémoriser de plus longues listes d'éléments familiers",
            "La nature des éléments (mots courts vs longs, familiers vs inconnus) influence l'ampleur de l'effet",
            "L'effet est plus prononcé pour le rappel libre que pour la reconnaissance"
        ],
        counterMeasures: [
            "Limiter les listes à 5-7 éléments maximum (nombre magique de Miller)",
            "Utiliser le regroupement (chunking) pour organiser l'information en blocs significatifs",
            "Écrire les listes importantes plutôt que de compter sur la mémoire",
            "Prioriser les éléments les plus importants au début ou à la fin de la liste",
            "Utiliser des moyens mnémotechniques pour les longues listes",
            "Répéter et réviser régulièrement les éléments à mémoriser"
        ],
        exercises: [
            {
                title: "Test de liste",
                description: "Demandez à quelqu'un de vous lire une liste de 5 mots, puis une liste de 15 mots. Après chaque liste, essayez de vous rappeler le maximum d'éléments. Comparez le pourcentage de mots rappelés pour chaque liste."
            },
            {
                title: "Optimisation de liste",
                description: "Prenez une longue liste de tâches (15+ éléments). Essayez de la réorganiser en 3-5 catégories avec des sous-éléments. Observez si cela facilite la mémorisation et l'exécution."
            }
        ],
        references: [
            {
                title: "List-length effect - Wikipedia",
                url: "https://en.wikipedia.org/wiki/List-length_effect",
                description: "Article encyclopédique sur l'effet de longueur de liste"
            },
            {
                title: "The List Length Effect",
                url: "https://www.thebehavioralscientist.com/glossary/list-length-effect",
                description: "Explication détaillée de l'effet par The Behavioral Scientist"
            },
            {
                title: "A recency-based account of the list length effect in free recall",
                authors: "Arthur M. Glenberg, Matthew M. Bradley, Thomas A. Kraus, Michael J. Renzaglia",
                year: "1983",
                url: "https://link.springer.com/article/10.3758/BF03195774",
                description: "Étude classique expliquant l'effet par la récence des éléments"
            },
            {
                title: "The list length effect in recognition memory",
                authors: "Caren M. Rotello, Neil A. Macmillan",
                year: "2008",
                url: "https://www.researchgate.net/publication/49783222",
                description: "Analyse des mécanismes sous-jacents à l'effet de longueur de liste"
            }
        ]
    },
    {
        id: "testing-effect",
        name: "Effet de test",
        category: "memoire",
        quadrant: "memoire",
        shortDescription: "Tester ses connaissances améliore la rétention plus que la simple relecture.",
        definition: "L'effet de test, aussi appelé effet de pratique de récupération, est le phénomène par lequel le fait de tester activement ses connaissances (se faire interroger, faire des quiz) améliore la mémorisation à long terme bien plus efficacement que la simple relecture ou révision passive du matériel. Les recherches montrent que la pratique de récupération peut améliorer la rétention de 50% ou plus par rapport aux méthodes d'étude passives.",
        examples: [
            {
                title: "Cartes mémoire (flashcards)",
                description: "Utiliser des flashcards pour s'auto-tester sur du vocabulaire ou des concepts permet de mieux retenir l'information que de simplement relire ses notes plusieurs fois."
            },
            {
                title: "Quiz de révision",
                description: "Les étudiants qui font des quiz d'entraînement réguliers obtiennent de meilleurs résultats aux examens que ceux qui passent le même temps à relire leurs cours."
            },
            {
                title: "Rappel actif",
                description: "Après avoir lu un chapitre, fermer le livre et essayer de se rappeler les points clés de mémoire est plus efficace que de surligner ou relire le texte."
            }
        ],
        history: "L'effet de test est l'une des découvertes les plus robustes de la psychologie cognitive. Les premières recherches remontent au début du 20ème siècle, mais c'est dans les années 2000 que les travaux de chercheurs comme Henry Roediger III et Jeffrey Karpicke ont popularisé ce concept sous le nom de 'test-enhanced learning'. Leurs études ont démontré de manière convaincante que la récupération active d'informations renforce les traces mnésiques de façon bien plus efficace que la simple exposition répétée au matériel.",
        limits: [
            "L'effet est plus fort quand le test est légèrement difficile mais pas impossible",
            "Les tests doivent être espacés dans le temps pour un effet optimal (combinaison avec la répétition espacée)",
            "Un feedback sur les erreurs est important pour corriger les fausses connaissances",
            "L'effet peut être réduit si le test génère trop d'anxiété"
        ],
        counterMeasures: [
            "Intégrer des auto-tests réguliers dans vos sessions d'étude",
            "Utiliser des flashcards ou des applications de répétition espacée (Anki, Quizlet)",
            "Pratiquer le rappel actif : fermer le livre et réciter ce qu'on vient d'apprendre",
            "Faire des quiz d'entraînement avant les examens",
            "Enseigner ou expliquer la matière à quelqu'un d'autre (forme de test actif)",
            "Espacer les tests dans le temps plutôt que de tout réviser en une seule session"
        ],
        exercises: [
            {
                title: "Comparaison de méthodes",
                description: "Choisissez un sujet à apprendre. Divisez-le en deux parties. Pour la première, relisez le contenu 3 fois. Pour la seconde, lisez une fois puis testez-vous 3 fois. Une semaine plus tard, testez votre rétention des deux parties. Comparez les résultats."
            },
            {
                title: "Journal de récupération",
                description: "Après chaque session d'apprentissage, fermez vos notes et écrivez tout ce dont vous vous souvenez. Comparez ensuite avec vos notes. Répétez ce processus plusieurs jours de suite et observez l'amélioration."
            }
        ],
        references: [
            {
                title: "Testing effect - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Testing_effect",
                description: "Article encyclopédique sur l'effet de test"
            },
            {
                title: "The Critical Importance of Retrieval for Learning",
                authors: "Jeffrey D. Karpicke, Henry L. Roediger III",
                year: "2008",
                url: "https://doi.org/10.1126/science.1152408",
                description: "Étude fondamentale démontrant la supériorité de la pratique de récupération sur la relecture"
            },
            {
                title: "Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention",
                authors: "Henry L. Roediger III, Jeffrey D. Karpicke",
                year: "2006",
                url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x",
                description: "Article clé sur l'amélioration de la rétention à long terme par les tests"
            },
            {
                title: "Retrieval Practice & Bloom's Taxonomy",
                url: "https://www.retrievalpractice.org/",
                description: "Site web dédié à la pratique de récupération avec ressources pour enseignants et étudiants"
            }
        ]
    },
    {
        id: "mere-exposure",
        name: "Effet de simple exposition",
        category: "familiarite",
        quadrant: "trop-info",
        shortDescription: "Plus on est exposé à quelque chose, plus on a tendance à l'apprécier.",
        definition: "L'effet de simple exposition (ou effet de familiarité) est un phénomène psychologique par lequel les gens développent une préférence pour des choses simplement parce qu'ils y sont familiers. Une exposition répétée à un stimulus, même sans renforcement conscient, augmente notre attitude positive envers celui-ci. Cet effet fonctionne même quand l'exposition est subliminale ou que nous ne nous souvenons pas consciemment d'avoir vu le stimulus.",
        examples: [
            {
                title: "Publicité répétitive",
                description: "Les marques diffusent leurs publicités de manière répétée. Même si vous trouvez une pub agaçante au début, l'exposition répétée peut vous rendre plus favorable à la marque sans que vous vous en rendiez compte."
            },
            {
                title: "Musique populaire",
                description: "Une chanson que vous n'aimiez pas au premier écoute peut devenir agréable après l'avoir entendue plusieurs fois à la radio. C'est pourquoi les stations de radio jouent les mêmes chansons en boucle."
            },
            {
                title: "Visages familiers",
                description: "Dans un nouveau groupe (classe, travail), les personnes que vous croisez régulièrement deviennent automatiquement plus sympathiques, même sans interaction directe."
            },
            {
                title: "Design et logos",
                description: "Les changements de logo ou d'interface sont souvent mal reçus au début, puis acceptés après quelques semaines d'utilisation, simplement par familiarité."
            }
        ],
        history: "L'effet de simple exposition a été découvert et formalisé par le psychologue social Robert Zajonc en 1968. Dans ses expériences célèbres, il a montré des idéogrammes chinois ou des visages à des participants à différentes fréquences. Les stimuli montrés plus souvent étaient systématiquement jugés plus positivement, même quand les participants ne se souvenaient pas consciemment de les avoir vus. Zajonc a démontré que cet effet fonctionne même avec des expositions sublimales (trop rapides pour être perçues consciemment), suggérant que les préférences peuvent se former sans processus cognitif conscient.",
        limits: [
            "L'effet a des limites : une surexposition peut mener à la saturation et au rejet",
            "Si le stimulus initial est très négatif, l'exposition répétée peut renforcer l'aversion plutôt que créer de l'attirance",
            "L'effet est plus fort pour des stimuli neutres ou légèrement positifs au départ",
            "Les personnes conscientes de la manipulation peuvent résister à l'effet",
            "L'effet diminue si l'exposition est trop espacée dans le temps"
        ],
        counterMeasures: [
            "Être conscient que la familiarité n'équivaut pas à la qualité ou à la valeur réelle",
            "Prendre du recul face aux choix influencés par la simple habitude",
            "Évaluer les options sur des critères objectifs plutôt que sur le confort de la familiarité",
            "Se demander : 'Est-ce que j'aime vraiment cela, ou est-ce juste familier ?'",
            "Diversifier ses sources d'information et ses expériences pour éviter la bulle de familiarité",
            "Donner une chance équitable aux nouvelles options avant de les rejeter"
        ],
        exercises: [
            {
                title: "Journal de préférences",
                description: "Notez votre première impression d'une nouvelle chanson, série TV ou produit. Réévaluez après plusieurs expositions. Votre opinion a-t-elle changé simplement par familiarité ?"
            },
            {
                title: "Test de nouveauté",
                description: "Pendant une semaine, essayez consciemment quelque chose de nouveau chaque jour (nouveau trajet, nouvelle musique, nouveau plat). Observez comment votre résistance initiale diminue avec la répétition."
            },
            {
                title: "Analyse publicitaire",
                description: "Identifiez une publicité que vous voyez souvent. Analysez objectivement le produit : votre opinion positive vient-elle de la qualité réelle ou de la simple familiarité créée par la répétition ?"
            }
        ],
        references: [
            {
                title: "Mere-exposure effect - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Mere-exposure_effect",
                description: "Article encyclopédique complet sur l'effet de simple exposition"
            },
            {
                title: "Attitudinal effects of mere exposure",
                authors: "Robert Zajonc",
                year: "1968",
                url: "https://doi.org/10.1037/h0025848",
                description: "Article fondateur de Zajonc démontrant l'effet de simple exposition"
            },
            {
                title: "Affect, cognition, and awareness: affective priming with optimal and suboptimal stimulus exposures",
                authors: "Robert Zajonc",
                year: "1980",
                url: "https://doi.org/10.1037/0022-3514.39.2.151",
                description: "Étude montrant que l'effet fonctionne même avec des expositions sublimales"
            },
            {
                title: "The Mere Exposure Effect: A Gateway to the Subliminal",
                authors: "Robert Bornstein",
                year: "1989",
                url: "https://doi.org/10.1037/0033-2909.106.2.265",
                description: "Méta-analyse de 208 études confirmant la robustesse de l'effet"
            }
        ]
    },
    {
        id: "occams-razor",
        name: "Rasoir d'Ockham",
        category: "simplicite",
        quadrant: "action",
        shortDescription: "Préférer l'explication la plus simple parmi plusieurs hypothèses.",
        definition: "Le rasoir d'Ockham (ou rasoir d'Occam) est un principe de raisonnement qui stipule que, parmi plusieurs hypothèses expliquant un phénomène, il faut privilégier la plus simple, celle qui fait le moins d'hypothèses. Ce n'est pas un biais cognitif au sens strict, mais plutôt un principe heuristique qui peut devenir problématique quand on l'applique de manière excessive, en rejetant systématiquement les explications complexes même quand elles sont nécessaires. La simplicité n'est pas toujours synonyme de vérité.",
        examples: [
            {
                title: "Diagnostic médical",
                description: "Un médecin entend des bruits de sabots et pense d'abord à un cheval plutôt qu'à un zèbre. Les maladies communes sont plus probables que les maladies rares. Mais parfois, c'est vraiment un zèbre."
            },
            {
                title: "Panne informatique",
                description: "Quand un ordinateur ne démarre pas, on vérifie d'abord s'il est branché (explication simple) avant d'imaginer une panne de carte mère complexe. Mais ignorer les problèmes complexes peut retarder la vraie solution."
            },
            {
                title: "Théories du complot",
                description: "Face à un événement complexe, certains préfèrent une explication simple (complot orchestré) plutôt qu'une série de causes multiples et interconnectées, même si la réalité est souvent plus nuancée."
            },
            {
                title: "Science et modèles",
                description: "En physique, on préfère les théories élégantes et simples. Mais la mécanique quantique a montré que la nature peut être fondamentalement complexe et contre-intuitive."
            }
        ],
        history: "Le principe est attribué à Guillaume d'Ockham (ou Occam), philosophe et théologien franciscain du 14ème siècle, bien qu'il n'ait jamais formulé exactement cette phrase. Le principe existait déjà chez Aristote et d'autres philosophes anciens sous différentes formes. La formulation moderne 'Pluralitas non est ponenda sine necessitate' (Les multiples ne doivent pas être utilisés sans nécessité) est devenue un pilier de la méthode scientifique. Le rasoir d'Ockham a été crucial dans le développement de la science moderne, encourageant les théories parcimonieuses. Cependant, son application excessive peut mener à un biais de simplicité où on rejette prématurément des explications complexes mais correctes.",
        limits: [
            "La réalité est parfois intrinsèquement complexe et ne peut être simplifiée sans perte d'exactitude",
            "Ce qui semble 'simple' dépend de nos connaissances et de notre perspective",
            "En science, la simplicité est un critère parmi d'autres (pouvoir explicatif, prédictif, etc.)",
            "Certains phénomènes nécessitent des explications multicausales complexes",
            "Le rasoir d'Ockham ne dit pas que l'explication simple est vraie, juste qu'elle est préférable à hypothèses égales"
        ],
        counterMeasures: [
            "Utiliser le rasoir d'Ockham comme point de départ, pas comme vérité absolue",
            "Rester ouvert aux explications complexes quand les preuves l'exigent",
            "Distinguer 'simple' de 'simpliste' : ne pas sur-simplifier au point de perdre l'exactitude",
            "Évaluer les hypothèses sur leur pouvoir explicatif, pas seulement leur simplicité",
            "Se rappeler que 'extraordinaire' ne signifie pas 'impossible'",
            "Accepter l'incertitude plutôt que de forcer une explication simple inadéquate"
        ],
        exercises: [
            {
                title: "Analyse de problème",
                description: "Face à un problème au travail ou dans votre vie, listez l'explication la plus simple et plusieurs explications plus complexes. Évaluez objectivement laquelle correspond le mieux aux faits observés, indépendamment de sa simplicité."
            },
            {
                title: "Étude de cas historique",
                description: "Choisissez un événement historique complexe (ex: chute de l'Empire romain, crise financière de 2008). Comparez les explications simplistes aux analyses multicausales. Laquelle est plus satisfaisante ?"
            },
            {
                title: "Débat scientifique",
                description: "Recherchez un débat scientifique où une théorie simple a été remplacée par une plus complexe (ex: géocentrisme vs héliocentrisme, puis relativité). Qu'est-ce qui a motivé le changement ?"
            }
        ],
        references: [
            {
                title: "Occam's razor - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Occam%27s_razor",
                description: "Article encyclopédique complet sur le rasoir d'Ockham"
            },
            {
                title: "Ockham's Razor",
                url: "https://plato.stanford.edu/entries/ockham/",
                description: "Entrée de la Stanford Encyclopedia of Philosophy sur Guillaume d'Ockham et son principe"
            },
            {
                title: "Simplicity and the Fall of the Berlin Wall",
                authors: "Richard Swinburne",
                year: "1997",
                url: "https://doi.org/10.1093/acprof:oso/9780198250739.001.0001",
                description: "Discussion philosophique sur le rôle de la simplicité dans l'explication"
            },
            {
                title: "The Razor's Edge: The Relation Between Theory and Observation",
                authors: "Elliott Sober",
                year: "2015",
                url: "https://doi.org/10.1093/acprof:oso/9780199672110.001.0001",
                description: "Analyse critique du principe de parcimonie en science"
            }
        ]
    },
    {
        id: "status-quo",
        name: "Biais de statu quo",
        category: "inertie",
        quadrant: "action",
        shortDescription: "Préférer que les choses restent identiques plutôt que de changer.",
        definition: "Le biais de statu quo est la tendance à préférer que les choses restent telles qu'elles sont. Les changements sont perçus comme des pertes potentielles plutôt que comme des gains, ce qui nous pousse à maintenir la situation actuelle même quand le changement serait bénéfique. Ce biais est lié à l'aversion à la perte : nous craignons plus de perdre ce que nous avons que nous ne désirons gagner quelque chose de nouveau.",
        examples: [
            {
                title: "Abonnements et services",
                description: "Vous gardez un abonnement à une salle de sport que vous n'utilisez plus, ou un forfait téléphonique inadapté, simplement parce que changer demande un effort et que 'ça fonctionne comme ça'."
            },
            {
                title: "Choix par défaut",
                description: "Les options par défaut ont un pouvoir énorme : la plupart des gens gardent les paramètres d'usine de leurs appareils, même s'ils pourraient les optimiser. C'est pourquoi le don d'organes par défaut (opt-out) augmente drastiquement les taux de donneurs."
            },
            {
                title: "Carrière professionnelle",
                description: "Rester dans un emploi insatisfaisant parce que c'est connu et sécurisant, même quand de meilleures opportunités existent ailleurs. Le confort de la routine l'emporte sur le potentiel d'amélioration."
            },
            {
                title: "Investissements",
                description: "Conserver un portefeuille d'investissement déséquilibré plutôt que de le rééquilibrer, par inertie et peur du changement."
            }
        ],
        history: "Le biais de statu quo a été formellement identifié et nommé par William Samuelson et Richard Zeckhauser dans leur article de 1988 'Status Quo Bias in Decision Making'. Leurs expériences ont montré que les gens préfèrent systématiquement l'option présentée comme le statu quo, même quand les alternatives sont objectivement meilleures. Ce biais est étroitement lié aux travaux de Kahneman et Tversky sur l'aversion à la perte (1979) : nous ressentons les pertes environ deux fois plus intensément que les gains équivalents, ce qui nous rend réticents au changement.",
        limits: [
            "Parfois, maintenir le statu quo est la décision rationnelle (coûts de changement élevés, situation déjà optimale)",
            "L'intensité du biais varie selon les personnes et les contextes culturels",
            "Dans certains cas, la prudence face au changement est une forme de sagesse",
            "Le biais diminue quand on a plus d'informations sur les alternatives"
        ],
        counterMeasures: [
            "Réévaluer régulièrement vos choix comme si vous les faisiez pour la première fois",
            "Se demander : 'Si je n'avais pas déjà cela, est-ce que je le choisirais aujourd'hui ?'",
            "Calculer le coût réel du statu quo (coût d'opportunité, inefficacité)",
            "Faire des petits changements progressifs pour réduire l'anxiété du changement",
            "Définir des moments de révision systématique (annuel, trimestriel)",
            "Considérer le changement comme une expérience réversible plutôt qu'un engagement définitif"
        ],
        exercises: [
            {
                title: "Audit de statu quo",
                description: "Listez 5 choses dans votre vie que vous faites 'par habitude' (abonnements, trajets, routines). Pour chacune, demandez-vous : 'Si je devais choisir aujourd'hui, ferais-je le même choix ?' Identifiez ce que vous gardez par inertie."
            },
            {
                title: "Expérience de changement",
                description: "Choisissez un petit changement que vous reportez depuis longtemps (changer de banque, réorganiser votre bureau, essayer un nouveau trajet). Faites-le cette semaine. Évaluez : était-ce aussi difficile que vous le pensiez ? Le résultat en valait-il la peine ?"
            },
            {
                title: "Révision annuelle",
                description: "Créez un rendez-vous annuel avec vous-même pour réévaluer vos principaux choix (emploi, logement, finances, relations). Traitez chaque décision comme si vous la preniez à neuf."
            }
        ],
        references: [
            {
                title: "Status quo bias - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Status_quo_bias",
                description: "Article encyclopédique sur le biais de statu quo"
            },
            {
                title: "Status Quo Bias in Decision Making",
                authors: "William Samuelson, Richard Zeckhauser",
                year: "1988",
                url: "https://doi.org/10.1007/BF00055564",
                description: "Article fondateur identifiant et nommant le biais de statu quo"
            },
            {
                title: "Prospect Theory: An Analysis of Decision under Risk",
                authors: "Daniel Kahneman, Amos Tversky",
                year: "1979",
                url: "https://doi.org/10.2307/1914185",
                description: "Théorie des perspectives expliquant l'aversion à la perte qui sous-tend le biais de statu quo"
            },
            {
                title: "Do Defaults Save Lives?",
                authors: "Eric Johnson, Daniel Goldstein",
                year: "2003",
                url: "https://doi.org/10.1126/science.1091721",
                description: "Étude célèbre sur l'impact des choix par défaut dans le don d'organes"
            }
        ]
    },
    {
        id: "outcome-bias",
        name: "Biais de résultat",
        category: "jugement",
        quadrant: "action",
        shortDescription: "Juger la qualité d'une décision uniquement sur son résultat plutôt que sur le processus.",
        definition: "Le biais de résultat est la tendance à évaluer la qualité d'une décision en fonction de son résultat final plutôt que sur la base de la qualité du processus décisionnel au moment où la décision a été prise. Une bonne décision peut mener à un mauvais résultat par malchance, et inversement, une mauvaise décision peut aboutir à un bon résultat par chance. Ce biais nous fait confondre résultat et qualité du raisonnement.",
        examples: [
            {
                title: "Chirurgie réussie ou ratée",
                description: "Un chirurgien prend une décision médicalement justifiée avec 95% de chances de succès, mais le patient décède (5% de malchance). On pourrait le blâmer pour une 'mauvaise décision', alors que son raisonnement était excellent. À l'inverse, un chirurgien négligent peut réussir par chance et être félicité."
            },
            {
                title: "Investissement boursier",
                description: "Un investisseur achète une action sur un coup de tête sans analyse. L'action monte de 50% par chance. Il est considéré comme un génie, alors que sa méthode était terrible. Un autre fait une analyse rigoureuse mais perd de l'argent à cause d'un événement imprévisible, et est jugé incompétent."
            },
            {
                title: "Décision managériale",
                description: "Un manager prend une décision risquée sans données, qui réussit par chance. Il est promu. Un autre fait une analyse approfondie et prend une décision prudente qui échoue à cause de facteurs externes. Il est blâmé."
            },
            {
                title: "Conduite automobile",
                description: "Quelqu'un conduit en état d'ivresse et arrive à bon port. Il pense que c'était une bonne décision puisque 'rien n'est arrivé'. Le résultat masque le danger réel de la décision."
            }
        ],
        history: "Le biais de résultat a été formellement identifié par Jonathan Baron et John Hershey dans leur article de 1988 'Outcome bias in decision evaluation'. Leurs expériences ont montré que les gens jugent différemment la même décision selon qu'elle mène à un bon ou mauvais résultat, même quand le résultat était imprévisible. Ce biais est particulièrement problématique dans les domaines où les décisions sont évaluées rétrospectivement (médecine, justice, management), car il punit les bonnes décisions malchanceuses et récompense les mauvaises décisions chanceuses.",
        limits: [
            "Dans certains cas, les résultats répétés peuvent révéler des problèmes de processus",
            "L'évaluation des résultats reste importante, mais doit être combinée avec l'analyse du processus",
            "Certains domaines ont des résultats plus prévisibles que d'autres",
            "Le biais est plus fort quand on manque d'informations sur le contexte de la décision"
        ],
        counterMeasures: [
            "Évaluer les décisions sur la qualité du raisonnement au moment où elles ont été prises",
            "Se demander : 'Avec les informations disponibles à l'époque, était-ce une bonne décision ?'",
            "Distinguer le contrôlable (processus) de l'incontrôlable (chance, facteurs externes)",
            "Documenter le raisonnement derrière les décisions importantes pour évaluation future",
            "Accepter que de bonnes décisions puissent mener à de mauvais résultats et vice versa",
            "Évaluer les décisions sur une série de résultats, pas sur un seul cas",
            "Pratiquer l'analyse post-mortem qui sépare processus et résultat"
        ],
        exercises: [
            {
                title: "Analyse de décision passée",
                description: "Pensez à une décision que vous avez prise qui a mal tourné. Avec les informations que vous aviez à l'époque (pas celles d'aujourd'hui), était-ce une décision raisonnable ? Séparez la qualité du processus du résultat final."
            },
            {
                title: "Journal décisionnel",
                description: "Pour vos prochaines décisions importantes, notez : le contexte, les informations disponibles, votre raisonnement, et votre prédiction. Plus tard, comparez le résultat avec votre processus. Aviez-vous un bon raisonnement même si le résultat fut différent ?"
            },
            {
                title: "Cas historiques",
                description: "Étudiez des décisions historiques jugées 'mauvaises' à cause de leur résultat (ex: Titanic, Challenger). Le processus décisionnel était-il vraiment défaillant, ou était-ce de la malchance ? Qu'auriez-vous décidé avec les informations de l'époque ?"
            }
        ],
        references: [
            {
                title: "Outcome bias - Wikipedia",
                url: "https://en.wikipedia.org/wiki/Outcome_bias",
                description: "Article encyclopédique sur le biais de résultat"
            },
            {
                title: "Outcome bias in decision evaluation",
                authors: "Jonathan Baron, John C. Hershey",
                year: "1988",
                url: "https://doi.org/10.1177/0146167288141005",
                description: "Article fondateur identifiant le biais de résultat"
            },
            {
                title: "Thinking in Bets: Making Smarter Decisions When You Don't Have All the Facts",
                authors: "Annie Duke",
                year: "2018",
                url: "https://www.penguinrandomhouse.com/books/552885/thinking-in-bets-by-annie-duke/",
                description: "Livre populaire sur la distinction entre qualité de décision et résultat, par une championne de poker"
            },
            {
                title: "The role of outcome knowledge in evaluating decision quality",
                authors: "Hal R. Arkes, Cindy A. Schipani",
                year: "1994",
                url: "https://doi.org/10.1006/obhd.1994.1022",
                description: "Étude sur l'impact du biais de résultat dans les décisions juridiques et médicales"
            }
        ]
    }
];