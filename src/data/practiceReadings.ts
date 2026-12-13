import type { ReadingText } from "@/types";

export type PracticeReading = ReadingText & {
  question: string;
  answer: string;
  glossary?: [french: string, english: string][];
  source?: { label: string; url: string };
};

// Original instructional stories and dated, independently written news summaries.
export const practiceReadings: readonly PracticeReading[] = [
  {
    "id": "practice-a2-missing-key",
    "title": "La clé oubliée",
    "difficulty": "A2",
    "category": "everyday life",
    "minutes": 2,
    "preview": "En rentrant du travail, Nora cherche ses clés dans son sac.",
    "blurbEn": "A neighbour helps Nora while she waits for her brother to bring a spare key.",
    "body": "En rentrant du travail, Nora cherche ses clés dans son sac. Elle trouve son téléphone, son porte-monnaie et un vieux ticket de bus. Mais les clés ne sont pas là. Elle les a laissées sur la table du bureau.\n\nSon frère a un double. Il peut venir, mais il ne termine pas le travail avant sept heures. Il est seulement six heures et il commence à pleuvoir. Nora attend dans l’entrée de l’immeuble.\n\nUne voisine la voit et lui propose un thé. Dans sa cuisine, il fait bon. Elles parlent de leur quartier. À sept heures et demie, le frère de Nora arrive enfin. Avant de partir, Nora invite sa voisine à prendre un café dimanche.",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "Why does Nora spend time with her neighbour?",
    "answer": "Her brother cannot come immediately with the spare key, and her neighbour offers her tea while she waits.",
    "glossary": [["un double","a spare key"],["il fait bon","it’s pleasantly warm here"]]
  },
  {
    "id": "practice-a2-bike-shop",
    "title": "Un vélo pour samedi",
    "difficulty": "A2",
    "category": "everyday life",
    "minutes": 2,
    "preview": "Vendredi soir, Malik apporte son vélo chez le réparateur.",
    "blurbEn": "A bike shop offers Malik a practical alternative when a repair takes longer than expected.",
    "body": "Vendredi soir, Malik apporte son vélo chez le réparateur. La roue arrière fait du bruit. Malik veut faire une promenade avec sa sœur samedi matin. Il demande si le vélo sera prêt à neuf heures.\n\nLa réparatrice regarde la roue. Il faut changer une pièce, mais elle ne va pas recevoir la nouvelle pièce avant lundi. Elle propose à Malik de lui prêter un autre vélo pour le week-end. Le vélo est un peu plus petit, alors Malik l’essaie devant le magasin.\n\nTout va bien. Malik laisse son vélo au magasin et rentre avec celui qu’on lui prête. Il écrit à sa sœur : « On garde notre rendez-vous de demain ! »",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "Why can Malik keep his Saturday plans?",
    "answer": "The repairer lends him a different bike for the weekend. His own bike still needs a replacement part.",
    "glossary": [["la roue arrière","the rear wheel"],["prêter","to lend"]]
  },
  {
    "id": "practice-b1-repair-cafe",
    "title": "Plutôt réparer que jeter",
    "difficulty": "B1",
    "category": "everyday life",
    "minutes": 3,
    "preview": "Lorsque la lampe de son bureau s’est éteinte, Samira a d’abord pensé en acheter une autre.",
    "blurbEn": "Samira visits a repair café, learns how it works, and decides she has something to contribute.",
    "body": "Lorsque la lampe de son bureau s’est éteinte, Samira a d’abord pensé en acheter une autre. Le magasin où elle l’avait achetée lui a conseillé de la remplacer. Pourtant, sa voisine lui a parlé d’un atelier de réparation organisé chaque mois à la bibliothèque.\n\nSur place, un bénévole a examiné la lampe avec elle. Avant de toucher à quoi que ce soit, il lui a expliqué les règles de sécurité. L’objectif de l’atelier n’était pas de rendre tous les objets comme neufs, mais de comprendre ensemble pourquoi ils ne fonctionnaient plus. Pour la lampe, il s’agissait finalement d’une pièce que le bénévole pouvait remplacer.\n\nCe qui a le plus surpris Samira, c’est que les visiteurs ne venaient pas seulement pour économiser. Certains savaient recoudre un manteau ou réparer une chaise et avaient envie de transmettre leur savoir-faire. Samira ne connaît rien à l’électricité, mais elle sait coudre. Elle a donc proposé de revenir le mois suivant pour aider à réparer des vêtements.",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "What makes Samira decide to return to the workshop?",
    "answer": "She sees that people share their skills. She can contribute by helping repair clothes, even though she does not know about electricity.",
    "glossary": [["le savoir-faire","practical know-how"],["recoudre","to sew back up"]]
  },
  {
    "id": "practice-a1-coffee",
    "title": "Un café pour Maya",
    "difficulty": "A1",
    "category": "everyday life",
    "minutes": 1,
    "preview": "Maya est au café.",
    "blurbEn": "Maya waits for a friend, orders two drinks and puts one aside.",
    "body": "Maya est au café. Elle attend son ami Sami. Il est en retard.\n\nMaya commande deux boissons : un café pour elle et un thé pour Sami. Elle prend une table près de la fenêtre.\n\nCinq minutes plus tard, Sami arrive. Maya lui montre la tasse de thé. « Merci ! », dit Sami.",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "What does Maya order for Sami?",
    "answer": "A tea. The passage says « un thé pour Sami ».",
    "glossary": [
      [
        "une boisson",
        "a drink"
      ],
      [
        "une tasse",
        "a cup"
      ]
    ]
  },
  {
    "id": "practice-a2-refund",
    "title": "Le pull qui ne va pas",
    "difficulty": "A2",
    "category": "everyday life",
    "minutes": 2,
    "preview": "Camille a acheté un pull bleu samedi.",
    "blurbEn": "Camille brings back a jumper and has to choose between an exchange and a refund.",
    "body": "Camille a acheté un pull bleu samedi. À la maison, elle l’a essayé devant le miroir. Les manches sont trop courtes. Lundi, elle revient au magasin avec le pull et le ticket de caisse.\n\nLa vendeuse cherche la taille au-dessus. Il ne reste qu’un pull gris dans cette taille. Camille préfère le bleu, mais la vendeuse ne sait pas quand il y en aura de nouveau.\n\n« Est-ce que je peux être remboursée ? » demande Camille. La vendeuse accepte. Camille sort sa carte bancaire, la même que samedi. Elle repart sans pull, mais avec le ticket du remboursement.",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "Why does Camille choose a refund instead of the larger jumper?",
    "answer": "Only a grey jumper is left in the larger size and she prefers blue.",
    "glossary": [
      [
        "un ticket de caisse",
        "a receipt"
      ],
      [
        "être remboursé(e)",
        "to get a refund"
      ]
    ]
  },
  {
    "id": "practice-a2-late-train",
    "title": "Le train a du retard",
    "difficulty": "A2",
    "category": "everyday life",
    "minutes": 2,
    "preview": "Amine prend le train pour aller chez sa tante.",
    "blurbEn": "Amine works out which bus to take after his train is delayed.",
    "body": "Amine prend le train pour aller chez sa tante. Il doit arriver à 17 h 20. Ensuite, il veut prendre le bus de 17 h 35. Mais le train s’arrête avant la gare. Le conducteur annonce vingt minutes de retard.\n\nAmine regarde les horaires sur son téléphone. Après 17 h 35, il y a un autre bus à 18 h 05. L’arrêt est à deux minutes à pied de la gare.\n\nLe train arrive à 17 h 40. Amine achète une bouteille d’eau puis va à l’arrêt. Il envoie un message à sa tante : « Je prends le bus de 18 h 05. Ne m’attends pas pour le dîner ! »",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "Which bus does Amine take, and why not the previous one?",
    "answer": "The 18:05 bus. The train arrived at 17:40, after the 17:35 bus had left.",
    "glossary": [
      [
        "avoir du retard",
        "to be running late"
      ],
      [
        "un arrêt",
        "a stop"
      ]
    ]
  },
  {
    "id": "practice-a2-shopping-swap",
    "title": "Pas de courgettes au marché",
    "difficulty": "A2",
    "category": "everyday life",
    "minutes": 2,
    "preview": "Lina prépare une soupe pour le dîner.",
    "blurbEn": "Lina makes a small change to her shopping plan when the market runs out of an ingredient.",
    "body": "Lina prépare une soupe pour le dîner. Sur sa liste, elle a écrit : deux courgettes, trois carottes et un oignon. Mais au marché, le vendeur n’a plus de courgettes.\n\nIl lui propose un morceau de potiron. « C’est bon dans une soupe et ce morceau ne coûte que deux euros », explique-t-il. Lina connaît déjà le goût du potiron. Elle accepte et garde les carottes et l’oignon sur sa liste.\n\nÀ la maison, son colocataire voit les légumes. « On change le menu ? » demande-t-il. « Pas vraiment. On mange toujours de la soupe, mais avec du potiron à la place des courgettes. »",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "What changes about the dinner plan, and what stays the same?",
    "answer": "Lina buys pumpkin instead of courgettes. They still have soup, with the carrots and onion she planned.",
    "glossary": [
      [
        "il n’y a plus de",
        "there is no more"
      ],
      [
        "à la place de",
        "instead of"
      ]
    ]
  },
  {
    "id": "practice-b1-seine-2025",
    "title": "Se baigner dans la Seine à Paris",
    "difficulty": "B1",
    "category": "news-style",
    "minutes": 2,
    "preview": "Pendant l’été 2025, Paris a ouvert trois zones de baignade dans la Seine.",
    "blurbEn": "A dated brief on what opened to swimmers in Paris in summer 2025.",
    "body": "Pendant l’été 2025, Paris a ouvert trois zones de baignade dans la Seine. Elles se trouvaient au bras Marie, à Grenelle et à Bercy. Le public pouvait ainsi se baigner dans des espaces prévus à cet effet.\n\nL’année précédente, le fleuve avait déjà accueilli certaines épreuves des Jeux de Paris. La nouveauté de 2025, ce n’était donc pas la présence de nageurs dans la Seine, mais l’ouverture de sites où le public pouvait venir à son tour.\n\nCe texte décrit ce qui s’est passé en 2025. Il ne donne pas les conditions d’accès d’aujourd’hui. Avant de se déplacer, il vaut mieux consulter les informations de la saison en cours.",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "What does the second paragraph say was new in summer 2025?",
    "answer": "Three designated sites opened to the public. The river had already hosted Olympic events the previous year.",
    "glossary": [
      [
        "un espace prévu à cet effet",
        "a place set aside for that purpose"
      ],
      [
        "à son tour",
        "in turn"
      ]
    ],
    "source": {
      "label": "Ville de Paris, 15 July 2025",
      "url": "https://www.paris.fr/pages/se-baigner-dans-la-seine-en-2024-et-au-dela-6935"
    }
  },
  {
    "id": "practice-b1-ariane-2024",
    "title": "Le premier vol d’Ariane 6",
    "difficulty": "B1",
    "category": "news-style",
    "minutes": 2,
    "preview": "Le 9 juillet 2024, la fusée Ariane 6 a décollé du centre spatial de Kourou, en Guyane française.",
    "blurbEn": "A dated science brief uses a first launch to practise distinguishing an announcement from an outcome.",
    "body": "Le 9 juillet 2024, la fusée Ariane 6 a décollé du centre spatial de Kourou, en Guyane française. Il était 16 heures sur place. C’était son premier vol.\n\nLe décollage marquait une étape importante pour les équipes qui avaient préparé le lanceur. Pour bien lire ce type d’actualité, il faut distinguer une date annoncée à l’avance de la date à laquelle l’événement a vraiment eu lieu. Ici, l’Agence spatiale européenne a publié un compte rendu après le décollage.\n\nLe texte ne dit pas que tous les vols suivants ont eu lieu comme prévu. Pour connaître la suite, il faudrait consulter un autre compte rendu, publié plus tard.",
    "sourceName": "Written for Sorlio",
    "language": "fr",
    "question": "Which two kinds of date does the passage ask you to distinguish?",
    "answer": "A planned date announced beforehand and the date on which the launch actually took place.",
    "glossary": [
      [
        "un lanceur",
        "a launch vehicle"
      ],
      [
        "un compte rendu",
        "a report or account"
      ],
      [
        "avoir lieu",
        "to take place"
      ]
    ],
    "source": {
      "label": "European Space Agency, July 2024",
      "url": "https://www.esa.int/media/space-team-europe-for-ariane-6-we-did-it"
    }
  },
];


export const practiceReaderTexts: ReadingText[] = practiceReadings.map(
  ({ id, title, difficulty, category, minutes, preview, blurbEn, body, sourceName, language }) => ({
    id, title, difficulty, category, minutes, preview, blurbEn, body, sourceName, language,
  }),
);
export const foundationReadings = practiceReadings.slice(0, 3);
export const beginnerStoryId = "practice-a1-coffee";
export const errandsReadings = practiceReadings.filter((item) =>
  ["practice-a2-refund", "practice-a2-late-train", "practice-a2-shopping-swap"].includes(item.id),
);
export const newsReadings = practiceReadings.filter((item) => item.source !== undefined);

export function findPracticeReading(id: string): PracticeReading | undefined {
  return practiceReadings.find((item) => item.id === id);
}

const successors: Readonly<Record<string, string>> = {
  [beginnerStoryId]: "practice-a2-missing-key",
  "practice-a2-missing-key": "practice-a2-bike-shop",
  "practice-a2-bike-shop": "practice-a2-refund",
  "practice-a2-refund": "practice-a2-late-train",
  "practice-a2-late-train": "practice-a2-shopping-swap",
  "practice-a2-shopping-swap": "practice-b1-repair-cafe",
  "practice-b1-repair-cafe": "practice-b1-seine-2025",
  "practice-b1-seine-2025": "practice-b1-ariane-2024",
};

export function nextPracticeReading(id: string): PracticeReading | undefined {
  const next = successors[id];
  return typeof next === "string" ? findPracticeReading(next) : undefined;
}
