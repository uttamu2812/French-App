// Curated French homophones and explicitly marked close sound contrasts. Vocabulary IDs remain canonical.
export const HOMOPHONE_GROUPS = [
  {
    "id": "ou",
    "level": "A0",
    "ipa": "u",
    "hint": "oo",
    "kind": "Grammar",
    "note": "Choose ou for alternatives; où asks or identifies a place.",
    "members": [
      {
        "id": "v520",
        "fr": "ou",
        "en": "or",
        "type": "C",
        "example": "Un café ou un thé ?",
        "exampleEn": "A coffee or a tea?"
      },
      {
        "id": "v146",
        "fr": "où",
        "en": "where",
        "type": "Q",
        "example": "Où habitez-vous ?",
        "exampleEn": "Where do you live?"
      }
    ]
  },
  {
    "id": "a",
    "level": "A0",
    "ipa": "a ~ ɑ",
    "hint": "ah (vowel varies)",
    "kind": "Grammar",
    "note": "Near-homophones in some Québec accents. Replace a with avait (had): if the sentence works, use the verb without an accent.",
    "members": [
      {
        "id": "dict-a",
        "fr": "a",
        "en": "has (he/she)",
        "type": "J",
        "example": "Elle a un livre.",
        "exampleEn": "She has a book."
      },
      {
        "id": "v443",
        "fr": "à",
        "en": "to / at",
        "type": "R",
        "example": "Je vais à la gare.",
        "exampleEn": "I am going to the station."
      },
      {
        "id": "dict-as",
        "fr": "as",
        "en": "have (you, informal singular)",
        "type": "J",
        "example": "Tu as un vélo.",
        "exampleEn": "You have a bicycle."
      }
    ],
    "near": true
  },
  {
    "id": "marche",
    "level": "A0",
    "ipa": "maʁʃe",
    "hint": "mar-shay",
    "kind": "Words and verb forms",
    "note": "The noun marché is a market; marcher is the infinitive. Marché is also the past participle of marcher.",
    "members": [
      {
        "id": "v81",
        "fr": "marché",
        "en": "market; walked (past participle)",
        "type": "N",
        "example": "Je vais au marché.",
        "exampleEn": "I am going to the market."
      },
      {
        "id": "v368",
        "fr": "marcher",
        "en": "to walk",
        "type": "V",
        "example": "Je vais marcher.",
        "exampleEn": "I am going to walk."
      }
    ]
  },
  {
    "id": "son",
    "level": "A0",
    "ipa": "sɔ̃",
    "hint": "sohn (nasal)",
    "kind": "Grammar",
    "note": "Son goes with a noun; sont is the plural form of être.",
    "members": [
      {
        "id": "v435",
        "fr": "son",
        "en": "his / her / its",
        "type": "D",
        "example": "C'est son livre.",
        "exampleEn": "It is his or her book."
      },
      {
        "id": "dict-sont",
        "fr": "sont",
        "en": "are (they)",
        "type": "J",
        "example": "Ils sont ici.",
        "exampleEn": "They are here."
      }
    ]
  },
  {
    "id": "on",
    "level": "A0",
    "ipa": "ɔ̃",
    "hint": "ohn (nasal)",
    "kind": "Grammar",
    "note": "On is a subject pronoun; ont is a form of avoir.",
    "members": [
      {
        "id": "v143",
        "fr": "on",
        "en": "we / one / people",
        "type": "P",
        "example": "On parle français.",
        "exampleEn": "We speak French."
      },
      {
        "id": "dict-ont",
        "fr": "ont",
        "en": "have (they)",
        "type": "J",
        "example": "Ils ont deux enfants.",
        "exampleEn": "They have two children."
      }
    ]
  },
  {
    "id": "ces",
    "level": "A0",
    "ipa": "se",
    "hint": "say",
    "kind": "Grammar",
    "note": "Ces points to things; ses shows possession. Both are plural determiners.",
    "members": [
      {
        "id": "v442",
        "fr": "ces",
        "en": "these / those",
        "type": "D",
        "example": "Ces livres sont nouveaux.",
        "exampleEn": "These books are new."
      },
      {
        "id": "dict-ses",
        "fr": "ses",
        "en": "his / her / its (plural things)",
        "type": "D",
        "example": "Elle lit ses livres.",
        "exampleEn": "She reads her books."
      }
    ]
  },
  {
    "id": "peu",
    "level": "A0",
    "ipa": "pø",
    "hint": "puh (rounded eu)",
    "kind": "Grammar",
    "note": "Peu indicates a small amount; peut and peux are forms of pouvoir.",
    "members": [
      {
        "id": "v477",
        "fr": "peu",
        "en": "little / not much",
        "type": "B",
        "example": "Je parle un peu français.",
        "exampleEn": "I speak a little French."
      },
      {
        "id": "homophone-v1765-peu-2",
        "fr": "peut",
        "en": "can (he/she)",
        "type": "J",
        "example": "Il peut venir.",
        "exampleEn": "He can come."
      },
      {
        "id": "homophone-v1765-peu-3",
        "fr": "peux",
        "en": "can (I/you, informal)",
        "type": "J",
        "example": "Je peux venir.",
        "exampleEn": "I can come."
      }
    ]
  },
  {
    "id": "la",
    "level": "A0",
    "ipa": "la ~ lɑ",
    "hint": "lah (vowel varies)",
    "kind": "Grammar",
    "note": "Often taught together; Québec vowels may distinguish them. La is an article or object pronoun, là indicates a place, and l’a means has it.",
    "near": true,
    "members": [
      {
        "id": "v129",
        "fr": "la",
        "en": "the (feminine)",
        "type": "D",
        "example": "La porte est ouverte.",
        "exampleEn": "The door is open."
      },
      {
        "id": "v165",
        "fr": "là",
        "en": "there",
        "type": "B",
        "example": "Le sac est là.",
        "exampleEn": "The bag is there."
      },
      {
        "id": "homophone-v1765-la-3",
        "fr": "l'a",
        "en": "has it (object pronoun + avoir)",
        "type": "X",
        "example": "Il l'a dans son sac.",
        "exampleEn": "He has it in his bag."
      }
    ]
  },
  {
    "id": "mer",
    "level": "A0",
    "ipa": "mɛʁ",
    "hint": "mehr",
    "kind": "Words",
    "note": "Learn each noun with its article: la mer, la mère, le/la maire.",
    "members": [
      {
        "id": "dict-mer",
        "fr": "mer",
        "en": "sea",
        "type": "N",
        "example": "Nous allons à la mer.",
        "exampleEn": "We are going to the seaside."
      },
      {
        "id": "v20",
        "fr": "mère",
        "en": "mother",
        "type": "N",
        "example": "Ma mère travaille.",
        "exampleEn": "My mother works."
      },
      {
        "id": "dict-maire",
        "fr": "maire",
        "en": "mayor",
        "type": "N",
        "example": "Le maire parle.",
        "exampleEn": "The mayor is speaking."
      }
    ]
  },
  {
    "id": "ver",
    "level": "A0",
    "ipa": "vɛʁ",
    "hint": "vehr",
    "kind": "Words",
    "note": "A glass, a colour, a direction and a worm have different meanings.",
    "members": [
      {
        "id": "dict-verre",
        "fr": "verre",
        "en": "glass (drinking glass; material)",
        "type": "N",
        "example": "Un verre d'eau, s'il vous plaît.",
        "exampleEn": "A glass of water, please."
      },
      {
        "id": "v110",
        "fr": "vert",
        "en": "green (masculine)",
        "type": "A",
        "example": "Le sac est vert.",
        "exampleEn": "The bag is green."
      },
      {
        "id": "v820",
        "fr": "vers",
        "en": "towards / around (time)",
        "type": "R",
        "example": "Je vais vers la gare.",
        "exampleEn": "I am heading towards the station."
      },
      {
        "id": "homophone-v1765-ver-4",
        "fr": "ver",
        "en": "worm",
        "type": "N",
        "example": "Il y a un ver dans la terre.",
        "exampleEn": "There is a worm in the soil."
      }
    ]
  },
  {
    "id": "sa",
    "level": "A0",
    "ipa": "sa",
    "hint": "sah",
    "kind": "Grammar",
    "note": "Sa is a possessive determiner; ça means this or that.",
    "members": [
      {
        "id": "v436",
        "fr": "sa",
        "en": "his / her / its (before a feminine noun)",
        "type": "D",
        "example": "Il cherche sa clé.",
        "exampleEn": "He is looking for his key."
      },
      {
        "id": "dict-ça",
        "fr": "ça",
        "en": "that / this",
        "type": "P",
        "example": "Ça va bien.",
        "exampleEn": "I'm doing well."
      }
    ]
  },
  {
    "id": "mais",
    "level": "A0",
    "ipa": "mɛ ~ me",
    "hint": "meh / may",
    "kind": "Grammar",
    "note": "Common spelling contrast; some Canadian French speakers distinguish the vowels. Mais means but; mes is the plural possessive my.",
    "near": true,
    "members": [
      {
        "id": "v519",
        "fr": "mais",
        "en": "but",
        "type": "C",
        "example": "Je veux venir, mais je travaille.",
        "exampleEn": "I want to come, but I am working."
      },
      {
        "id": "v432",
        "fr": "mes",
        "en": "my (plural things)",
        "type": "D",
        "example": "Mes clés sont ici.",
        "exampleEn": "My keys are here."
      }
    ]
  },
  {
    "id": "ce",
    "level": "A1",
    "ipa": "sə",
    "hint": "suh",
    "kind": "Grammar",
    "note": "Ce points to a noun; se is used with reflexive verbs. The unstressed vowel can be reduced in speech.",
    "members": [
      {
        "id": "v440",
        "fr": "ce",
        "en": "this / that (masculine)",
        "type": "D",
        "example": "Ce livre est intéressant.",
        "exampleEn": "This book is interesting."
      },
      {
        "id": "dict-se",
        "fr": "se",
        "en": "himself / herself / themselves",
        "type": "P",
        "example": "Elle se lève tôt.",
        "exampleEn": "She gets up early."
      }
    ]
  },
  {
    "id": "cest",
    "level": "A1",
    "ipa": "sɛ",
    "hint": "seh",
    "kind": "Grammar",
    "note": "C'est introduces an identification; s'est occurs with a reflexive verb in the past.",
    "members": [
      {
        "id": "dict-c'est",
        "fr": "c'est",
        "en": "it is / this is",
        "type": "X",
        "example": "C'est mon ami.",
        "exampleEn": "This is my friend."
      },
      {
        "id": "homophone-v1765-cest-2",
        "fr": "s'est",
        "en": "reflexive past auxiliary",
        "type": "X",
        "example": "Elle s'est levée tôt.",
        "exampleEn": "She got up early."
      }
    ]
  },
  {
    "id": "mon",
    "level": "A1",
    "ipa": "mɔ̃",
    "hint": "mohn (nasal)",
    "kind": "Words and grammar",
    "note": "Mon expresses possession; mont means mountain.",
    "members": [
      {
        "id": "v430",
        "fr": "mon",
        "en": "my (masculine or vowel-initial noun)",
        "type": "D",
        "example": "Mon frère arrive.",
        "exampleEn": "My brother is arriving."
      },
      {
        "id": "dict-mont",
        "fr": "mont",
        "en": "mountain / mount",
        "type": "N",
        "example": "Nous visitons le mont Royal.",
        "exampleEn": "We are visiting Mount Royal."
      }
    ]
  },
  {
    "id": "ton",
    "level": "A1",
    "ipa": "tɔ̃",
    "hint": "tohn (nasal)",
    "kind": "Words and grammar",
    "note": "Ton can mean your or a tone; thon is tuna.",
    "members": [
      {
        "id": "v433",
        "fr": "ton",
        "en": "your (informal singular)",
        "type": "D",
        "example": "Ton sac est ici.",
        "exampleEn": "Your bag is here."
      },
      {
        "id": "homophone-v1765-ton-2",
        "fr": "thon",
        "en": "tuna",
        "type": "N",
        "example": "Je mange du thon.",
        "exampleEn": "I eat tuna."
      }
    ]
  },
  {
    "id": "dan",
    "level": "A1",
    "ipa": "dɑ̃",
    "hint": "dahn (nasal)",
    "kind": "Words and grammar",
    "note": "Dans is a preposition; dent is a tooth; d'en combines de and en.",
    "members": [
      {
        "id": "v445",
        "fr": "dans",
        "en": "in / inside",
        "type": "R",
        "example": "Le livre est dans le sac.",
        "exampleEn": "The book is in the bag."
      },
      {
        "id": "homophone-v1765-dan-2",
        "fr": "dent",
        "en": "tooth",
        "type": "N",
        "example": "J'ai mal à une dent.",
        "exampleEn": "I have a toothache."
      },
      {
        "id": "homophone-v1765-dan-3",
        "fr": "d'en",
        "en": "of it / about it (de + en)",
        "type": "X",
        "example": "Merci d'en parler.",
        "exampleEn": "Thank you for talking about it."
      }
    ]
  },
  {
    "id": "san",
    "level": "A1",
    "ipa": "sɑ̃",
    "hint": "sahn (nasal)",
    "kind": "Words and grammar",
    "note": "Only context tells you whether this is an absence, number, blood or the verb sentir.",
    "members": [
      {
        "id": "v449",
        "fr": "sans",
        "en": "without",
        "type": "R",
        "example": "Un café sans sucre.",
        "exampleEn": "A coffee without sugar."
      },
      {
        "id": "v107",
        "fr": "cent",
        "en": "one hundred",
        "type": "M",
        "example": "Ça coûte cent dollars.",
        "exampleEn": "It costs one hundred dollars."
      },
      {
        "id": "dict-sang",
        "fr": "sang",
        "en": "blood",
        "type": "N",
        "example": "Le sang est rouge.",
        "exampleEn": "Blood is red."
      },
      {
        "id": "homophone-v1765-san-4",
        "fr": "sent",
        "en": "smells / feels (he/she)",
        "type": "J",
        "example": "Il sent le parfum.",
        "exampleEn": "He smells the perfume."
      }
    ]
  },
  {
    "id": "pain",
    "level": "A1",
    "ipa": "pɛ̃",
    "hint": "pan (nasal)",
    "kind": "Words",
    "note": "Pain is food; pin is a tree.",
    "members": [
      {
        "id": "v0",
        "fr": "pain",
        "en": "bread",
        "type": "N",
        "example": "Je mange du pain.",
        "exampleEn": "I eat bread."
      },
      {
        "id": "homophone-v1765-pain-2",
        "fr": "pin",
        "en": "pine tree",
        "type": "N",
        "example": "Le pin est grand.",
        "exampleEn": "The pine tree is tall."
      }
    ]
  },
  {
    "id": "faim",
    "level": "A1",
    "ipa": "fɛ̃",
    "hint": "fan (nasal)",
    "kind": "Words",
    "note": "Avoir faim means to be hungry; la fin is the end.",
    "members": [
      {
        "id": "dict-faim",
        "fr": "faim",
        "en": "hunger",
        "type": "N",
        "example": "J'ai faim.",
        "exampleEn": "I'm hungry."
      },
      {
        "id": "dict-fin",
        "fr": "fin",
        "en": "end",
        "type": "N",
        "example": "C'est la fin du film.",
        "exampleEn": "It's the end of the movie."
      }
    ]
  },
  {
    "id": "lait",
    "level": "A1",
    "ipa": "lɛ",
    "hint": "leh",
    "kind": "Words",
    "note": "Lait is a noun; laid describes something ugly.",
    "members": [
      {
        "id": "v2",
        "fr": "lait",
        "en": "milk",
        "type": "N",
        "example": "Je bois du lait.",
        "exampleEn": "I drink milk."
      },
      {
        "id": "homophone-v1765-lait-2",
        "fr": "laid",
        "en": "ugly (masculine)",
        "type": "A",
        "example": "Ce dessin est laid.",
        "exampleEn": "This drawing is ugly."
      }
    ]
  },
  {
    "id": "mange",
    "level": "A1",
    "ipa": "mɑ̃ʒe",
    "hint": "mahn-zhay",
    "kind": "Verb endings",
    "note": "Use manger after a modal or aller; mangé is the past participle after avoir.",
    "members": [
      {
        "id": "v123",
        "fr": "manger",
        "en": "to eat",
        "type": "V",
        "example": "Je veux manger.",
        "exampleEn": "I want to eat."
      },
      {
        "id": "dict-mangé",
        "fr": "mangé",
        "en": "eaten",
        "type": "J",
        "example": "J'ai mangé.",
        "exampleEn": "I have eaten."
      }
    ]
  },
  {
    "id": "parle",
    "level": "A1",
    "ipa": "paʁle",
    "hint": "par-lay",
    "kind": "Verb endings",
    "note": "Use parler for the infinitive, parlé for the past participle.",
    "members": [
      {
        "id": "v122",
        "fr": "parler",
        "en": "to speak",
        "type": "V",
        "example": "Je veux parler.",
        "exampleEn": "I want to speak."
      },
      {
        "id": "dict-parlé",
        "fr": "parlé",
        "en": "spoken",
        "type": "J",
        "example": "J'ai parlé.",
        "exampleEn": "I spoke."
      }
    ]
  },
  {
    "id": "cou",
    "level": "A1",
    "ipa": "ku",
    "hint": "koo",
    "kind": "Words",
    "note": "Le cou is part of the body; un coup is a blow or a stroke.",
    "members": [
      {
        "id": "v60",
        "fr": "cou",
        "en": "neck",
        "type": "N",
        "example": "J'ai mal au cou.",
        "exampleEn": "My neck hurts."
      },
      {
        "id": "dict-coup",
        "fr": "coup",
        "en": "blow / hit",
        "type": "N",
        "example": "Il a reçu un coup.",
        "exampleEn": "He received a blow."
      }
    ]
  },
  {
    "id": "cour",
    "level": "A1",
    "ipa": "kuʁ",
    "hint": "koor",
    "kind": "Words and grammar",
    "note": "Cour is a courtyard; cours is a lesson or a form of courir; court is short or a verb form.",
    "members": [
      {
        "id": "homophone-v1765-cour-1",
        "fr": "cour",
        "en": "courtyard / playground",
        "type": "N",
        "example": "Les enfants jouent dans la cour.",
        "exampleEn": "The children play in the schoolyard."
      },
      {
        "id": "dict-cours",
        "fr": "cours",
        "en": "class / course",
        "type": "N",
        "example": "J'ai un cours de français.",
        "exampleEn": "I have a French class."
      },
      {
        "id": "dict-court",
        "fr": "court",
        "en": "short (masculine)",
        "type": "A",
        "example": "Le film est court.",
        "exampleEn": "The movie is short."
      }
    ]
  },
  {
    "id": "eau",
    "level": "A1",
    "ipa": "o",
    "hint": "oh",
    "kind": "Words and grammar",
    "note": "Haut has an aspirated h: no elision or liaison before it. Au is à + le.",
    "members": [
      {
        "id": "v3",
        "fr": "eau",
        "en": "water",
        "type": "N",
        "example": "Je bois de l'eau.",
        "exampleEn": "I drink water."
      },
      {
        "id": "v585",
        "fr": "au",
        "en": "to the / at the (masculine)",
        "type": "R",
        "example": "Je vais au travail.",
        "exampleEn": "I am going to work."
      },
      {
        "id": "dict-haut",
        "fr": "haut",
        "en": "high / tall (masculine)",
        "type": "A",
        "example": "Le mur est haut.",
        "exampleEn": "The wall is high."
      }
    ]
  },
  {
    "id": "quelle",
    "level": "A1",
    "ipa": "kɛl",
    "hint": "kehl",
    "kind": "Grammar",
    "note": "Quel and quelle agree with the noun. Qu'elle is que + elle.",
    "members": [
      {
        "id": "v718",
        "fr": "quel",
        "en": "which / what (masculine)",
        "type": "D",
        "example": "Quel jour sommes-nous ?",
        "exampleEn": "What day is it?"
      },
      {
        "id": "v586",
        "fr": "quelle",
        "en": "which / what (feminine)",
        "type": "D",
        "example": "Quelle heure est-il ?",
        "exampleEn": "What time is it?"
      },
      {
        "id": "homophone-v1765-quelle-3",
        "fr": "qu'elle",
        "en": "that she",
        "type": "X",
        "example": "Je sais qu'elle vient.",
        "exampleEn": "I know she is coming."
      }
    ]
  },
  {
    "id": "compte",
    "level": "A2",
    "ipa": "kɔ̃t",
    "hint": "kohnt (nasal)",
    "kind": "Words",
    "note": "Compte is an account, conte is a story, comte is a title of nobility.",
    "members": [
      {
        "id": "dict-compte",
        "fr": "compte",
        "en": "account",
        "type": "N",
        "example": "J'ouvre un compte.",
        "exampleEn": "I am opening an account."
      },
      {
        "id": "homophone-v1765-compte-2",
        "fr": "conte",
        "en": "tale / story",
        "type": "N",
        "example": "Elle lit un conte.",
        "exampleEn": "She reads a tale."
      },
      {
        "id": "homophone-v1765-compte-3",
        "fr": "comte",
        "en": "count (noble title)",
        "type": "N",
        "example": "Le comte vit dans un château.",
        "exampleEn": "The count lives in a castle."
      }
    ]
  },
  {
    "id": "temps",
    "level": "A2",
    "ipa": "tɑ̃",
    "hint": "tahn (nasal)",
    "kind": "Words and grammar",
    "note": "Temps is time or weather; tant means so much; t'en combines te and en.",
    "members": [
      {
        "id": "v197",
        "fr": "temps",
        "en": "time / weather",
        "type": "N",
        "example": "J'ai le temps.",
        "exampleEn": "I have time."
      },
      {
        "id": "homophone-v1765-temps-2",
        "fr": "tant",
        "en": "so much / so many",
        "type": "B",
        "example": "Il y a tant de choses à faire.",
        "exampleEn": "There are so many things to do."
      },
      {
        "id": "homophone-v1765-temps-3",
        "fr": "t'en",
        "en": "to you some / of it (te + en)",
        "type": "X",
        "example": "Je t'en donne deux.",
        "exampleEn": "I'll give you two of them."
      }
    ]
  },
  {
    "id": "mot",
    "level": "A2",
    "ipa": "mo",
    "hint": "moh",
    "kind": "Words",
    "note": "Mot is a word. Maux is the plural of mal, used for ailments or troubles.",
    "members": [
      {
        "id": "dict-mot",
        "fr": "mot",
        "en": "word",
        "type": "N",
        "example": "Je connais ce mot.",
        "exampleEn": "I know this word."
      },
      {
        "id": "homophone-v1765-mot-2",
        "fr": "maux",
        "en": "aches / ailments",
        "type": "N",
        "example": "Elle a des maux de tête.",
        "exampleEn": "She has headaches."
      }
    ]
  },
  {
    "id": "air",
    "level": "A2",
    "ipa": "ɛʁ",
    "hint": "ehr",
    "kind": "Words",
    "note": "Air is the air or a tune; aire is an area; ère is an era.",
    "members": [
      {
        "id": "dict-air",
        "fr": "air",
        "en": "air / tune",
        "type": "N",
        "example": "L'air est frais.",
        "exampleEn": "The air is cool."
      },
      {
        "id": "homophone-v1765-air-2",
        "fr": "aire",
        "en": "area / zone",
        "type": "N",
        "example": "C'est une aire de jeu.",
        "exampleEn": "It is a play area."
      },
      {
        "id": "homophone-v1765-air-3",
        "fr": "ère",
        "en": "era / age",
        "type": "N",
        "example": "Une nouvelle ère commence.",
        "exampleEn": "A new era is beginning."
      }
    ]
  },
  {
    "id": "pair",
    "level": "A2",
    "ipa": "pɛʁ",
    "hint": "pehr",
    "kind": "Words",
    "note": "Pair can mean even or peer; paire is a pair; père is a father.",
    "members": [
      {
        "id": "homophone-v1765-pair-1",
        "fr": "pair",
        "en": "even (number)",
        "type": "A",
        "example": "Deux est un nombre pair.",
        "exampleEn": "Two is an even number."
      },
      {
        "id": "homophone-v1765-pair-2",
        "fr": "paire",
        "en": "pair",
        "type": "N",
        "example": "J'achète une paire de chaussures.",
        "exampleEn": "I am buying a pair of shoes."
      },
      {
        "id": "v19",
        "fr": "père",
        "en": "father",
        "type": "N",
        "example": "Mon père cuisine.",
        "exampleEn": "My father cooks."
      }
    ]
  },
  {
    "id": "signe",
    "level": "A2",
    "ipa": "siɲ",
    "hint": "seen-y (ny sound; no extra vowel)",
    "kind": "Words",
    "note": "Signe is a sign; cygne is a swan.",
    "members": [
      {
        "id": "homophone-v1765-signe-1",
        "fr": "signe",
        "en": "sign / gesture",
        "type": "N",
        "example": "Il fait un signe.",
        "exampleEn": "He makes a gesture."
      },
      {
        "id": "homophone-v1765-signe-2",
        "fr": "cygne",
        "en": "swan",
        "type": "N",
        "example": "Le cygne nage.",
        "exampleEn": "The swan is swimming."
      }
    ]
  },
  {
    "id": "seau",
    "level": "A2",
    "ipa": "so",
    "hint": "soh",
    "kind": "Words",
    "note": "Seau is a bucket; saut is a jump; sot means foolish.",
    "members": [
      {
        "id": "homophone-v1765-seau-1",
        "fr": "seau",
        "en": "bucket",
        "type": "N",
        "example": "Le seau est plein.",
        "exampleEn": "The bucket is full."
      },
      {
        "id": "homophone-v1765-seau-2",
        "fr": "saut",
        "en": "jump",
        "type": "N",
        "example": "Il fait un saut.",
        "exampleEn": "He makes a jump."
      },
      {
        "id": "homophone-v1765-seau-3",
        "fr": "sot",
        "en": "foolish (masculine)",
        "type": "A",
        "example": "Ce choix est sot.",
        "exampleEn": "This choice is foolish."
      }
    ]
  },
  {
    "id": "tante",
    "level": "A2",
    "ipa": "tɑ̃t",
    "hint": "tahnt (nasal)",
    "kind": "Words",
    "note": "Tante is a relative; tente is a tent.",
    "members": [
      {
        "id": "v34",
        "fr": "tante",
        "en": "aunt",
        "type": "N",
        "example": "Ma tante arrive demain.",
        "exampleEn": "My aunt arrives tomorrow."
      },
      {
        "id": "homophone-v1765-tante-2",
        "fr": "tente",
        "en": "tent",
        "type": "N",
        "example": "Nous dormons dans une tente.",
        "exampleEn": "We sleep in a tent."
      }
    ]
  },
  {
    "id": "tot",
    "level": "B1",
    "ipa": "to",
    "hint": "toh",
    "kind": "Words",
    "note": "Tôt describes timing; taux is a rate or percentage.",
    "members": [
      {
        "id": "v485",
        "fr": "tôt",
        "en": "early",
        "type": "B",
        "example": "Je me lève tôt.",
        "exampleEn": "I get up early."
      },
      {
        "id": "homophone-v1765-tot-2",
        "fr": "taux",
        "en": "rate",
        "type": "N",
        "example": "Le taux augmente.",
        "exampleEn": "The rate is increasing."
      }
    ]
  },
  {
    "id": "sel",
    "level": "B1",
    "ipa": "sɛl",
    "hint": "sehl",
    "kind": "Words",
    "note": "Sel is salt; selle is a saddle.",
    "members": [
      {
        "id": "dict-sel",
        "fr": "sel",
        "en": "salt",
        "type": "N",
        "example": "Ajoutez du sel.",
        "exampleEn": "Add some salt."
      },
      {
        "id": "homophone-v1765-sel-2",
        "fr": "selle",
        "en": "saddle",
        "type": "N",
        "example": "La selle du vélo est noire.",
        "exampleEn": "The bicycle saddle is black."
      }
    ]
  },
  {
    "id": "fer",
    "level": "B1",
    "ipa": "fɛʁ",
    "hint": "fehr",
    "kind": "Words",
    "note": "Fer is iron; faire is an infinitive meaning to do or make.",
    "members": [
      {
        "id": "homophone-v1765-fer-1",
        "fr": "fer",
        "en": "iron",
        "type": "N",
        "example": "Le fer est un métal.",
        "exampleEn": "Iron is a metal."
      },
      {
        "id": "v121",
        "fr": "faire",
        "en": "to do / to make",
        "type": "V",
        "example": "Je dois faire mes devoirs.",
        "exampleEn": "I have to do my homework."
      }
    ]
  },
  {
    "id": "reine",
    "level": "B1",
    "ipa": "ʁɛn",
    "hint": "rehn",
    "kind": "Words",
    "note": "Reine is a queen; renne is a reindeer.",
    "members": [
      {
        "id": "homophone-v1765-reine-1",
        "fr": "reine",
        "en": "queen",
        "type": "N",
        "example": "La reine arrive.",
        "exampleEn": "The queen is arriving."
      },
      {
        "id": "homophone-v1765-reine-2",
        "fr": "renne",
        "en": "reindeer",
        "type": "N",
        "example": "Le renne vit dans le Nord.",
        "exampleEn": "The reindeer lives in the North."
      }
    ]
  }
];
