import type { ReadingText } from "@/types";

export type LabStory = {
  id: string;
  title: string;
  level: "A2" | "B1";
  topic: string;
  collection: string;
  lines: string[];
  check: string;
  answer: string;
  words: [french: string, english: string][];
  grammar: [example: string, note: string];
  sources?: [label: string, url: string][];
  episode?: number;
};

export const labStories: readonly LabStory[] = [
  {
    "id": "lab-faux-amis",
    "title": "Une invitation à ne pas manquer",
    "level": "B1",
    "topic": "Words in context",
    "collection": "Words that travel",
    "lines": [
      "Actuellement, Élodie prépare une présentation pour une association de quartier.",
      "Un collègue anglais lui écrit qu’il compte assister à la réunion.",
      "Élodie comprend qu’il sera dans la salle, mais pas forcément qu’il l’aidera à présenter son projet.",
      "Elle lui demande donc s’il vient comme simple invité ou s’il veut aussi prendre la parole.",
      "Il répond qu’il aimerait surtout écouter, puis lui propose de relire ses notes avant la réunion."
    ],
    "check": "Does Élodie expect her colleague to help give the talk?",
    "answer": "No. Assister à la réunion says he plans to attend; helping is a separate offer.",
    "words": [
      [
        "actuellement",
        "currently, not actually"
      ],
      [
        "assister à",
        "to attend (assister quelqu’un: to assist someone)"
      ],
      [
        "prendre la parole",
        "to start speaking"
      ]
    ],
    "grammar": [
      "assister à la réunion",
      "Here assister à is followed by an event: it means to attend, not to help deliver it."
    ],
    "sources": [
      [
        "Académie française: actuellement",
        "https://www.dictionnaire-academie.fr/article/A9A0489"
      ],
      [
        "Académie française: assister",
        "https://www.dictionnaire-academie.fr/article/A9A2863"
      ]
    ]
  },
  {
    "id": "lab-phone-time",
    "title": "Un appel pour changer l’heure",
    "level": "A2",
    "topic": "Everyday dialogue",
    "collection": "Everyday conversations",
    "lines": [
      "— Bonjour, c’est Lina Martin. J’ai rendez-vous jeudi à dix heures.",
      "— Bonjour Madame Martin. Vous souhaitez changer l’heure ?",
      "— Oui, je ne peux pas venir le matin. Est-ce que vous avez une place l’après-midi ?",
      "— Il y a une place à quatorze heures trente, le même jour.",
      "— Ça me va. Jeudi à quatorze heures trente. Merci, au revoir !"
    ],
    "check": "What changes: the day, the time, or both?",
    "answer": "Only the time changes, from 10:00 to 14:30 on Thursday.",
    "words": [
      [
        "un rendez-vous",
        "an appointment"
      ],
      [
        "le même jour",
        "the same day"
      ],
      [
        "Ça me va",
        "That works for me"
      ]
    ],
    "grammar": [
      "je ne peux pas venir",
      "Ne … pas surrounds the conjugated peux; venir stays in the infinitive."
    ]
  },
  {
    "id": "lab-quebec-depanneur",
    "title": "Du lait au dépanneur",
    "level": "A2",
    "topic": "Regional French",
    "collection": "Words that travel",
    "lines": [
      "À Montréal, Nina prépare le petit déjeuner chez une amie.",
      "Il n’y a plus de lait, alors son amie lui conseille d’aller au dépanneur du coin.",
      "Nina hésite : elle croit d’abord qu’il faut appeler quelqu’un pour une réparation.",
      "Son amie sourit et lui montre la petite épicerie de l’autre côté de la rue.",
      "Nina y achète une bouteille de lait et revient à la maison."
    ],
    "check": "What does dépanneur mean in this Montréal story?",
    "answer": "A nearby convenience shop, not a person coming to fix something.",
    "words": [
      [
        "un dépanneur",
        "in this Québec context: a convenience shop"
      ],
      [
        "du coin",
        "nearby"
      ],
      [
        "il n’y a plus de",
        "there is no more"
      ]
    ],
    "grammar": [
      "Nina y achète",
      "Y points back to the shop, so it means there."
    ],
    "sources": [
      [
        "Université de Sherbrooke, Usito: dépanneur",
        "https://usito.usherbrooke.ca/d%C3%A9finitions/d%C3%A9panneur"
      ]
    ]
  },
  {
    "id": "lab-romandy-septante",
    "title": "Septante places à Lausanne",
    "level": "B1",
    "topic": "Regional French",
    "collection": "Words that travel",
    "lines": [
      "Dans un théâtre de Lausanne, un bénévole annonce qu’il reste septante places pour la séance du soir.",
      "À côté de lui, une visiteuse venue de Lyon demande si elle a bien entendu le nombre.",
      "Le bénévole montre l’affiche : il y est écrit 70.",
      "La visiteuse connaissait surtout la forme soixante-dix, mais elle comprend maintenant qu’il s’agit du même nombre.",
      "Elle remarque ensuite que deux mots différents peuvent désigner la même chose sans que l’un soit plus correct dans tous les contextes."
    ],
    "check": "Is there a difference in the number of seats?",
    "answer": "No. Septante and soixante-dix both mean seventy. The regional form septante is standard in French-speaking Switzerland and Belgium.",
    "words": [
      [
        "septante",
        "seventy in this Swiss setting"
      ],
      [
        "une séance",
        "a showing or session"
      ],
      [
        "il s’agit de",
        "it concerns / it is a case of"
      ]
    ],
    "grammar": [
      "il y est écrit 70",
      "Y refers to l’affiche: 70 is written there, on the sign."
    ],
    "sources": [
      [
        "Académie française: regional number forms",
        "https://www.dictionnaire-academie.fr/article/QDL078"
      ]
    ]
  },
  {
    "id": "lab-mystery-1",
    "title": "La boîte bleue · 1. Le billet",
    "level": "A2",
    "topic": "Mystery",
    "collection": "The blue box",
    "episode": 1,
    "lines": [
      "Mercredi, Léa arrive à la bibliothèque avant ses amis.",
      "Sur une table, elle trouve une boîte bleue et un billet : « Ne l’ouvre pas avant cinq heures. »",
      "La boîte porte les initiales L. M., les mêmes que celles de Léa.",
      "Elle cherche la bibliothécaire, mais le bureau est vide.",
      "Alors elle décide de regarder la carte dessinée au dos du billet."
    ],
    "check": "What clue makes Léa think the box might be for her?",
    "answer": "The initials L. M. also match her own.",
    "words": [
      [
        "un billet",
        "a note in this context"
      ],
      [
        "les initiales",
        "initials"
      ],
      [
        "au dos",
        "on the back"
      ]
    ],
    "grammar": [
      "les mêmes que celles de Léa",
      "Celles stands in for the feminine plural noun initiales, so it avoids repeating it."
    ]
  },
  {
    "id": "lab-mystery-2",
    "title": "La boîte bleue · 2. La carte",
    "level": "A2",
    "topic": "Mystery",
    "collection": "The blue box",
    "episode": 2,
    "lines": [
      "La carte montre un arbre devant la bibliothèque.",
      "Léa sort et voit une petite enveloppe sous le banc près de l’arbre.",
      "À l’intérieur, il y a une clé et une phrase : « Regarde derrière le cadre, pas dans la boîte. »",
      "Elle retourne dans la salle et reconnaît le cadre près de la fenêtre.",
      "Derrière le cadre, quelqu’un a écrit deux mots : « Salle verte ». Léa garde la clé pour plus tard."
    ],
    "check": "Does Léa find the words inside the blue box?",
    "answer": "No. She finds them behind the frame by the window.",
    "words": [
      [
        "une enveloppe",
        "an envelope"
      ],
      [
        "un banc",
        "a bench"
      ],
      [
        "un cadre",
        "a picture frame"
      ]
    ],
    "grammar": [
      "Elle retourne dans la salle",
      "Retourner means to go back here; dans names the place she goes back into."
    ]
  },
  {
    "id": "lab-mystery-3",
    "title": "La boîte bleue · 3. À cinq heures",
    "level": "B1",
    "topic": "Mystery",
    "collection": "The blue box",
    "episode": 3,
    "lines": [
      "À cinq heures, Léa ouvre la salle verte avec la clé de l’enveloppe.",
      "Ses amis l’attendent devant une table où sont posées plusieurs photos de la bibliothèque.",
      "Ils lui expliquent que la boîte bleue appartient à Louis Morel, un lecteur dont les initiales sont les mêmes que les siennes.",
      "Louis a prêté la boîte pour leur jeu ; le billet devait conduire chaque équipe à une salle différente.",
      "Léa n’avait donc pas découvert un message personnel : elle venait de terminer le jeu d’orientation avant toutes les autres équipes.",
      "Elle rit en repensant au premier indice, qui lui avait paru si évident."
    ],
    "check": "Why did L. M. appear on the box?",
    "answer": "They are Louis Morel’s initials. They match Léa’s by chance; the box was a game prop.",
    "words": [
      [
        "prêter",
        "to lend"
      ],
      [
        "un indice",
        "a clue"
      ],
      [
        "repensant à",
        "thinking back to"
      ]
    ],
    "grammar": [
      "un lecteur dont les initiales",
      "Dont replaces de in les initiales de ce lecteur (the reader whose initials…)."
    ]
  }
];

export const labReaderTexts: ReadingText[] = labStories.map(({id,title,level,lines}) => ({
  id, title, difficulty: level, body: lines.join("\n\n"), minutes: level === "A2" ? 2 : 3,
  sourceName: "Written for Sorlio", language: "fr", category: "everyday life", preview: lines[0] ?? "",
}));

export const labTopics = [...new Set(labStories.map(({topic})=>topic))];
export const labCollections = [...new Set(labStories.map(({collection})=>collection))];
export const labPackVersion = "2026-12-13-v1";
export function storyLength(story: LabStory): number {
  return story.lines.join(" ").match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}
export function labFilter(haystack: readonly LabStory[], topic: string, length: string, collection: string): LabStory[] {
  return haystack.filter((story) => (!topic || story.topic === topic) &&
    (!collection || story.collection === collection) &&
    (!length || (length === "short" && storyLength(story) <= 70) || (length === "long" && storyLength(story) > 70)));
}
export function normalizeDictation(text: string): string {
  return text.normalize("NFC").toLocaleLowerCase("fr").replace(/[’‘]/g, "'").replace(/[^\p{L}\p{M}'0-9]+/gu, " ").trim();
}
export function csvField(text: string): string {
  // Spreadsheet formula guards matter even when text is entirely local/imported by the reader.
  const safe = /^[\s\uFEFF]*[=+\-@]|^[\t\r]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}
