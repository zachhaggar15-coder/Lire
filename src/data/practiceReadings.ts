import type { ReadingText } from "@/types";

type PracticeReading = ReadingText & { question: string; answer: string };

// Original, fictional passages for the public practice page and the existing reader.
export const practiceReadings = [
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
    "answer": "Her brother cannot come immediately with the spare key, and her neighbour offers her tea while she waits."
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
    "answer": "The repairer lends him a different bike for the weekend. His own bike still needs a replacement part."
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
    "answer": "She sees that people share their skills. She can contribute by helping repair clothes, even though she does not know about electricity."
  },
] satisfies PracticeReading[];

export const practiceReaderTexts: ReadingText[] = practiceReadings.map(
  ({ id, title, difficulty, category, minutes, preview, blurbEn, body, sourceName, language }) => ({
    id, title, difficulty, category, minutes, preview, blurbEn, body, sourceName, language,
  }),
);
