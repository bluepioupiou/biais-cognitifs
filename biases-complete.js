// Structure complète du Cognitive Bias Codex
// Basé sur le travail de Buster Benson et John Manoogian III
// Les couleurs sont définies dans categories.js

const biasesStructure = {
    "1": {
        name: quadrants["trop-info"].name,
        nameEn: "Too Much Information",
        color: quadrants["trop-info"].color,
        colorGroup: quadrants["trop-info"].colorGroup,
        colorBias: quadrants["trop-info"].colorBias,
        description: quadrants["trop-info"].description,
        groups: {
            "1.1": {
                name: "On remarque ce qui est déjà en mémoire ou répété souvent",
                biases: [
                    { id: "availability-heuristic", name: "Heuristique de disponibilité" },
                    { id: "attentional-bias", name: "Biais attentionnel" },
                    { id: "illusory-truth", name: "Effet de vérité illusoire" },
                    { id: "mere-exposure", name: "Effet de simple exposition" },
                    { id: "context-effect", name: "Effet de contexte" },
                    { id: "cue-dependent", name: "Oubli dépendant du contexte" },
                    { id: "mood-congruent", name: "Biais de congruence à l'humeur" },
                    { id: "frequency-illusion", name: "Illusion de fréquence" },
                    { id: "baader-meinhof", name: "Phénomène Baader-Meinhof" },
                    { id: "empathy-gap", name: "Écart d'empathie" },
                    { id: "omission-bias", name: "Biais d'omission" },
                    { id: "base-rate-fallacy", name: "Erreur de taux de base" }
                ]
            },
            "1.2": {
                name: "Le bizarre, drôle ou frappant ressort plus que le banal",
                biases: [
                    { id: "bizarreness-effect", name: "Effet de bizarrerie" },
                    { id: "humor-effect", name: "Effet d'humour" },
                    { id: "von-restorff", name: "Effet Von Restorff" },
                    { id: "picture-superiority", name: "Effet de supériorité de l'image" },
                    { id: "self-relevance", name: "Effet de pertinence personnelle" },
                    { id: "negativity-bias", name: "Biais de négativité" }
                ]
            },
            "1.3": {
                name: "On remarque lorsque quelque chose a changé",
                biases: [
                    { id: "ancrage", name: "Ancrage" },
                    { id: "conservatism", name: "Conservatisme" },
                    { id: "contrast-effect", name: "Effet de contraste" },
                    { id: "distinction-bias", name: "Biais de distinction" },
                    { id: "focusing-effect", name: "Effet de focalisation" },
                    { id: "framing-effect", name: "Effet de cadrage" },
                    { id: "money-illusion", name: "Illusion monétaire" },
                    { id: "weber-fechner", name: "Loi de Weber-Fechner" }
                ]
            },
            "1.4": {
                name: "On est attiré par les détails qui confirment nos croyances",
                biases: [
                    { id: "confirmation", name: "Biais de confirmation" },
                    { id: "congruence-bias", name: "Biais de congruence" },
                    { id: "post-purchase", name: "Rationalisation post-achat" },
                    { id: "choice-supportive", name: "Biais de soutien au choix" },
                    { id: "selective-perception", name: "Perception sélective" },
                    { id: "observer-expectancy", name: "Effet d'attente de l'observateur" },
                    { id: "experimenter-bias", name: "Biais de l'expérimentateur" },
                    { id: "observer-effect", name: "Effet de l'observateur" },
                    { id: "expectation-bias", name: "Biais d'attente" },
                    { id: "ostrich-effect", name: "Effet autruche" },
                    { id: "subjective-validation", name: "Validation subjective" },
                    { id: "continued-influence", name: "Effet d'influence continue" },
                    { id: "semmelweis-reflex", name: "Réflexe de Semmelweis" }
                ]
            },
            "1.5": {
                name: "On remarque les défauts des autres plus que les nôtres",
                biases: [
                    { id: "bias-blind-spot", name: "Angle mort des biais" },
                    { id: "naive-cynicism", name: "Cynisme naïf" },
                    { id: "naive-realism", name: "Réalisme naïf" }
                ]
            }
        }
    },
    "2": {
        name: quadrants["sens"].name,
        nameEn: "Not Enough Meaning",
        color: quadrants["sens"].color,
        colorGroup: quadrants["sens"].colorGroup,
        colorBias: quadrants["sens"].colorBias,
        description: quadrants["sens"].description,
        groups: {
            "2.1": {
                name: "On trouve des histoires et motifs même dans des données éparses",
                biases: [
                    { id: "confabulation", name: "Confabulation" },
                    { id: "clustering-illusion", name: "Illusion de regroupement" },
                    { id: "insensitivity-sample", name: "Insensibilité à la taille d'échantillon" },
                    { id: "neglect-probability", name: "Négligence de la probabilité" },
                    { id: "anecdotal-fallacy", name: "Sophisme anecdotique" },
                    { id: "illusion-validity", name: "Illusion de validité" },
                    { id: "masked-man", name: "Sophisme de l'homme masqué" },
                    { id: "recency-illusion", name: "Illusion de récence" },
                    { id: "gamblers-fallacy", name: "Sophisme du joueur" },
                    { id: "hot-hand", name: "Illusion de la main chaude" },
                    { id: "illusory-correlation", name: "Corrélation illusoire" },
                    { id: "pareidolia", name: "Paréidolie" },
                    { id: "anthropomorphism", name: "Anthropomorphisme" }
                ]
            },
            "2.2": {
                name: "On complète avec des stéréotypes et généralités",
                biases: [
                    { id: "group-attribution", name: "Erreur d'attribution de groupe" },
                    { id: "ultimate-attribution", name: "Erreur d'attribution ultime" },
                    { id: "stereotyping", name: "Stéréotypage" },
                    { id: "essentialism", name: "Essentialisme" },
                    { id: "functional-fixedness", name: "Fixité fonctionnelle" },
                    { id: "moral-credential", name: "Effet de crédit moral" },
                    { id: "just-world", name: "Hypothèse du monde juste" },
                    { id: "argument-fallacy", name: "Argument du sophisme" },
                    { id: "authority-bias", name: "Biais d'autorité" },
                    { id: "automation-bias", name: "Biais d'automation" },
                    { id: "bandwagon", name: "Effet de mode" },
                    { id: "placebo", name: "Effet placebo" }
                ]
            },
            "2.3": {
                name: "On imagine ce qui nous est familier comme meilleur",
                biases: [
                    { id: "outgroup-homogeneity", name: "Homogénéité de l'exogroupe" },
                    { id: "cross-race", name: "Effet de l'autre ethnie" },
                    { id: "ingroup-bias", name: "Biais d'endogroupe" },
                    { id: "halo-effect", name: "Effet de halo" },
                    { id: "cheerleader", name: "Effet cheerleader" },
                    { id: "positivity-effect", name: "Effet de positivité" },
                    { id: "not-invented-here", name: "Syndrome du 'pas inventé ici'" },
                    { id: "reactive-devaluation", name: "Dévaluation réactive" },
                    { id: "well-traveled", name: "Effet de route familière" }
                ]
            },
            "2.4": {
                name: "On simplifie les probabilités et nombres",
                biases: [
                    { id: "mental-accounting", name: "Comptabilité mentale" },
                    { id: "appeal-probability", name: "Appel à la probabilité" },
                    { id: "normalcy-bias", name: "Biais de normalité" },
                    { id: "murphys-law", name: "Loi de Murphy" },
                    { id: "zero-sum", name: "Biais de somme nulle" },
                    { id: "survivorship", name: "Biais du survivant" },
                    { id: "subadditivity", name: "Effet de sous-additivité" },
                    { id: "denomination", name: "Effet de dénomination" },
                    { id: "magic-number", name: "Nombre magique 7±2" }
                ]
            },
            "2.5": {
                name: "On pense savoir ce que les autres pensent",
                biases: [
                    { id: "transparency-illusion", name: "Illusion de transparence" },
                    { id: "curse-knowledge", name: "Malédiction de la connaissance" },
                    { id: "spotlight-effect", name: "Effet de projecteur" },
                    { id: "extrinsic-incentive", name: "Erreur d'incitation extrinsèque" },
                    { id: "external-agency", name: "Illusion d'agence externe" },
                    { id: "asymmetric-insight", name: "Illusion de perspicacité asymétrique" }
                ]
            },
            "2.6": {
                name: "On projette notre état d'esprit sur le passé et le futur",
                biases: [
                    { id: "telescoping", name: "Effet télescopique" },
                    { id: "rosy-retrospection", name: "Rétrospection rose" },
                    { id: "hindsight", name: "Biais rétrospectif" },
                    { id: "outcome-bias", name: "Biais de résultat" },
                    { id: "moral-luck", name: "Chance morale" },
                    { id: "declinism", name: "Déclinisme" },
                    { id: "impact-bias", name: "Biais d'impact" },
                    { id: "pessimism-bias", name: "Biais de pessimisme" },
                    { id: "planning-fallacy", name: "Erreur de planification" },
                    { id: "time-saving", name: "Biais d'économie de temps" },
                    { id: "pro-innovation", name: "Biais pro-innovation" },
                    { id: "projection-bias", name: "Biais de projection" },
                    { id: "restraint-bias", name: "Biais de retenue" },
                    { id: "self-consistency", name: "Biais d'auto-cohérence" }
                ]
            }
        }
    },
    "3": {
        name: quadrants["action"].name,
        nameEn: "Need To Act Fast",
        color: quadrants["action"].color,
        colorGroup: quadrants["action"].colorGroup,
        colorBias: quadrants["action"].colorBias,
        description: quadrants["action"].description,
        groups: {
            "3.1": {
                name: "Pour agir, on doit être confiant et sentir que c'est important",
                biases: [
                    { id: "overconfidence", name: "Excès de confiance" },
                    { id: "social-desirability", name: "Biais de désirabilité sociale" },
                    { id: "third-person", name: "Effet de troisième personne" },
                    { id: "false-consensus", name: "Effet de faux consensus" },
                    { id: "hard-easy", name: "Effet difficile-facile" },
                    { id: "lake-wobegone", name: "Effet Lake Wobegone" },
                    { id: "dunning-kruger", name: "Effet Dunning-Kruger" },
                    { id: "egocentric", name: "Biais égocentrique" },
                    { id: "optimism-bias", name: "Biais d'optimisme" },
                    { id: "forer", name: "Effet Forer" },
                    { id: "barnum", name: "Effet Barnum" },
                    { id: "self-serving", name: "Biais d'auto-complaisance" },
                    { id: "actor-observer", name: "Biais acteur-observateur" },
                    { id: "illusion-control", name: "Illusion de contrôle" },
                    { id: "illusory-superiority", name: "Supériorité illusoire" },
                    { id: "fundamental-attribution", name: "Erreur fondamentale d'attribution" },
                    { id: "defensive-attribution", name: "Attribution défensive" },
                    { id: "trait-ascription", name: "Biais d'ascription de trait" },
                    { id: "effort-justification", name: "Justification de l'effort" },
                    { id: "risk-compensation", name: "Compensation du risque" },
                    { id: "peltzman", name: "Effet Peltzman" }
                ]
            },
            "3.2": {
                name: "Pour rester concentré, on favorise l'immédiat et le proche",
                biases: [
                    { id: "hyperbolic-discounting", name: "Actualisation hyperbolique" },
                    { id: "appeal-novelty", name: "Appel à la nouveauté" },
                    { id: "identifiable-victim", name: "Effet de victime identifiable" }
                ]
            },
            "3.3": {
                name: "Pour finir, on complète ce dans quoi on a investi",
                biases: [
                    { id: "sunk-cost", name: "Coût irrécupérable" },
                    { id: "irrational-escalation", name: "Escalade irrationnelle" },
                    { id: "escalation-commitment", name: "Escalade d'engagement" },
                    { id: "generation-effect", name: "Effet de génération" },
                    { id: "loss-aversion", name: "Aversion à la perte" },
                    { id: "ikea-effect", name: "Effet IKEA" },
                    { id: "unit-bias", name: "Biais d'unité" },
                    { id: "zero-risk", name: "Biais de risque zéro" },
                    { id: "disposition-effect", name: "Effet de disposition" },
                    { id: "pseudocertainty", name: "Effet de pseudo-certitude" },
                    { id: "processing-difficulty", name: "Effet de difficulté de traitement" },
                    { id: "endowment", name: "Effet de dotation" },
                    { id: "backfire", name: "Effet boomerang" }
                ]
            },
            "3.4": {
                name: "Pour éviter les erreurs, on préserve l'autonomie et le statu quo",
                biases: [
                    { id: "system-justification", name: "Justification du système" },
                    { id: "reverse-psychology", name: "Psychologie inversée" },
                    { id: "reactance", name: "Réactance" },
                    { id: "decoy-effect", name: "Effet de leurre" },
                    { id: "social-comparison", name: "Biais de comparaison sociale" },
                    { id: "status-quo", name: "Biais du statu quo" }
                ]
            },
            "3.5": {
                name: "On favorise les options simples sur les complexes",
                biases: [
                    { id: "ambiguity-bias", name: "Biais d'ambiguïté" },
                    { id: "information-bias", name: "Biais d'information" },
                    { id: "belief-bias", name: "Biais de croyance" },
                    { id: "rhyme-reason", name: "Effet de rime" },
                    { id: "bike-shedding", name: "Effet bikeshedding" },
                    { id: "law-triviality", name: "Loi de futilité" },
                    { id: "delmore", name: "Effet Delmore" },
                    { id: "conjunction-fallacy", name: "Sophisme de conjonction" },
                    { id: "occams-razor", name: "Rasoir d'Ockham" },
                    { id: "less-is-better", name: "Effet 'moins c'est mieux'" }
                ]
            }
        }
    },
    "4": {
        name: quadrants["memoire"].name,
        nameEn: "What Should We Remember?",
        color: quadrants["memoire"].color,
        colorGroup: quadrants["memoire"].colorGroup,
        colorBias: quadrants["memoire"].colorBias,
        description: quadrants["memoire"].description,
        groups: {
            "4.1": {
                name: "On modifie et renforce certains souvenirs après coup",
                biases: [
                    { id: "misattribution-memory", name: "Fausse attribution de mémoire" },
                    { id: "source-confusion", name: "Confusion de source" },
                    { id: "cryptomnesia", name: "Cryptomnésie" },
                    { id: "false-memory", name: "Faux souvenir" },
                    { id: "suggestibility", name: "Suggestibilité" },
                    { id: "spacing-effect", name: "Effet d'espacement" }
                ]
            },
            "4.2": {
                name: "On abandonne les détails pour former des généralités",
                biases: [
                    { id: "implicit-associations", name: "Associations implicites" },
                    { id: "implicit-stereotypes", name: "Stéréotypes implicites" },
                    { id: "stereotypical-bias", name: "Biais stéréotypique" },
                    { id: "prejudice", name: "Préjugé" },
                    { id: "negativity-bias-memory", name: "Biais de négativité" },
                    { id: "fading-affect", name: "Biais d'affect décroissant" }
                ]
            },
            "4.3": {
                name: "On réduit les événements et listes à leurs éléments clés",
                biases: [
                    { id: "peak-end", name: "Règle pic-fin" },
                    { id: "leveling-sharpening", name: "Nivellement et accentuation" },
                    { id: "misinformation", name: "Effet de désinformation" },
                    { id: "serial-recall", name: "Effet de rappel sériel" },
                    { id: "list-length", name: "Effet de longueur de liste" },
                    { id: "duration-neglect", name: "Négligence de la durée" },
                    { id: "modality-effect", name: "Effet de modalité" },
                    { id: "memory-inhibition", name: "Inhibition de mémoire" },
                    { id: "primacy", name: "Effet de primauté" },
                    { id: "recency", name: "Effet de récence" },
                    { id: "part-list-cueing", name: "Effet d'indiçage de liste partielle" },
                    { id: "serial-position", name: "Effet de position sérielle" },
                    { id: "suffix-effect", name: "Effet de suffixe" }
                ]
            },
            "4.4": {
                name: "On stocke différemment selon comment c'était vécu",
                biases: [
                    { id: "levels-processing", name: "Effet de niveaux de traitement" },
                    { id: "absent-mindedness", name: "Distraction" },
                    { id: "testing-effect", name: "Effet de test" },
                    { id: "next-in-line", name: "Effet du suivant" },
                    { id: "google-effect", name: "Effet Google" },
                    { id: "tip-tongue", name: "Phénomène du mot sur le bout de la langue" }
                ]
            }
        }
    }
};
