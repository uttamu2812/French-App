import {EVERYDAY_QA} from './everyday-qa-data.js';
import {EXPRESSION_GROUPS} from './expression-data.js';
import {BASIC_EXPANSION} from './basics-expansion.js';
import {BASIC_REPLY_ROWS} from './basics-replies.js';
// Stable starter entries. Keep IDs unchanged when extending the collection.
const starterGroups={
 Verbs:`être|to be|Je suis ici.|I am here.
avoir|to have|J'ai un livre.|I have a book.
aller|to go|Je vais à l'école.|I go to school.
faire|to do / make|Je fais un gâteau.|I make a cake.
voir|to see|Je vois un chat.|I see a cat.
pouvoir|can / to be able to|Je peux venir.|I can come.
vouloir|to want|Je veux de l'eau.|I want some water.
aimer|to like|J'aime le chocolat.|I like chocolate.
manger|to eat|Je mange une pomme.|I eat an apple.
boire|to drink|Je bois de l'eau.|I drink water.
parler|to speak|Je parle français.|I speak French.
écouter|to listen|J'écoute la musique.|I listen to music.
regarder|to watch|Je regarde la télé.|I watch TV.
lire|to read|Je lis un livre.|I read a book.
écrire|to write|J'écris mon nom.|I write my name.
venir|to come|Je viens avec toi.|I come with you.
dormir|to sleep|Je dors bien.|I sleep well.
jouer|to play|Je joue au parc.|I play at the park.
prendre|to take|Je prends le bus.|I take the bus.
comprendre|to understand|Je comprends.|I understand.
ouvrir|to open|J'ouvre la porte.|I open the door.
fermer|to close|Je ferme la fenêtre.|I close the window.
marcher|to walk|Je marche au parc.|I walk at the park.
courir|to run|Je cours vite.|I run fast.`,
 Nouns:`un chat|a cat
un chien|a dog
un oiseau|a bird
un poisson|a fish
une pomme|an apple
une banane|a banana
du pain|bread
de l'eau|water
du lait|milk
une maison|a house
une école|a school
un livre|a book
un stylo|a pen
une table|a table
une chaise|a chair
une porte|a door
une fenêtre|a window
un sac|a bag
une voiture|a car
un autobus|a bus
un ami|a friend (male)
une amie|a friend (female)
une mère|a mother
un père|a father
un frère|a brother
une sœur|a sister
un enfant|a child
le soleil|the sun
la lune|the moon
une fleur|a flower
un arbre|a tree
une balle|a ball`,
 Adjectives:`grand / grande|big / tall|La maison est grande.|The house is big.
petit / petite|small|Le chat est petit.|The cat is small.
bon / bonne|good|La soupe est bonne.|The soup is good.
mauvais / mauvaise|bad|Le temps est mauvais.|The weather is bad.
chaud / chaude|hot / warm|La soupe est chaude.|The soup is hot.
froid / froide|cold|L'eau est froide.|The water is cold.
content / contente|happy|Je suis content.|I am happy.
triste|sad|Il est triste.|He is sad.
fatigué / fatiguée|tired|Elle est fatiguée.|She is tired.
facile|easy|C'est facile.|It's easy.
difficile|difficult|C'est difficile.|It's difficult.
beau / belle|beautiful|La fleur est belle.|The flower is beautiful.
nouveau / nouvelle|new|Voici mon nouveau livre.|Here is my new book.
vieux / vieille|old|C'est une vieille maison.|It's an old house.
rouge|red|La pomme est rouge.|The apple is red.
bleu / bleue|blue|Le ciel est bleu.|The sky is blue.
vert / verte|green|La feuille est verte.|The leaf is green.
jaune|yellow|Le soleil est jaune.|The sun is yellow.
noir / noire|black|Le chat est noir.|The cat is black.
blanc / blanche|white|La neige est blanche.|The snow is white.`,
 'Common phrases':`Bonjour !|Hello!
Salut !|Hi!
Bonsoir !|Good evening!
Au revoir !|Goodbye!
À bientôt !|See you soon!
À demain !|See you tomorrow!
Merci beaucoup !|Thank you very much!
De rien !|You're welcome!
S'il vous plaît.|Please (polite).
Excusez-moi.|Excuse me.
Pardon.|Sorry.
Comment ça va ?|How are you?
Ça va bien.|I'm doing well.
Et toi ?|And you? (informal)
Comment tu t'appelles ?|What's your name? (informal)
Je m'appelle Alex.|My name is Alex.
Enchanté !|Nice to meet you!
J'ai faim.|I'm hungry.
J'ai soif.|I'm thirsty.
J'ai froid.|I'm cold.
J'ai chaud.|I'm hot.
Je ne sais pas.|I don't know.
Je ne comprends pas.|I don't understand.
Peux-tu répéter ?|Can you repeat?
Plus lentement, s'il vous plaît.|More slowly, please.
Où sont les toilettes ?|Where is the washroom?
Combien ça coûte ?|How much does it cost?
Je voudrais de l'eau.|I'd like some water.
Bonne journée !|Have a good day!
Bonne nuit !|Good night!
À tantôt !|See you later! (common in Québec)
Bienvenue !|You're welcome! (common in Québec)`,
 'Numbers & colours':`un|one
deux|two
trois|three
quatre|four
cinq|five
six|six
sept|seven
huit|eight
neuf|nine
dix|ten
onze|eleven
douze|twelve
rouge|red
bleu|blue
vert|green
jaune|yellow
blanc|white
noir|black
orange|orange
rose|pink`
};
// Preserve the original 128 item IDs and their old resume positions. Categories
// are reorganized without changing any saved item-level evidence.
export const BASIC_LEGACY_ITEMS=Object.entries(starterGroups).flatMap(([category,raw],g)=>raw.split('\n').map((line,i)=>{let [fr,en,example='',exampleEn='']=line.split('|');return {id:'basic-'+g+'-'+i,category,fr,en,example,exampleEn}}));
const categoryFor=(x)=>{
 if(x.category==='Common phrases'){
  const i=Number(x.id.split('-').at(-1));
  if([11,14,23,25,26].includes(i))return 'Everyday questions';
  if([0,1,2,3,4,5,12,13,15,16,28,29,30].includes(i))return 'Greetings & introductions';
 }
 if(x.category==='Numbers & colours')return Number(x.id.split('-').at(-1))<12?'Numbers, dates & time':'Colours';
 return x.category;
};
const legacy=BASIC_LEGACY_ITEMS.map(x=>({...x,category:categoryFor(x)}));
const basicsExtras={
 'Alphabet & sounds':`A|letter A|||lettre A
B|letter B|||lettre B
C|letter C|||lettre C
D|letter D|||lettre D
E|letter E|||lettre E
F|letter F|||lettre F
G|letter G|||lettre G
H|letter H|||lettre H
I|letter I|||lettre I
J|letter J|||lettre J
K|letter K|||lettre K
L|letter L|||lettre L
M|letter M|||lettre M
N|letter N|||lettre N
O|letter O|||lettre O
P|letter P|||lettre P
Q|letter Q|||lettre Q
R|letter R|||lettre R
S|letter S|||lettre S
T|letter T|||lettre T
U|letter U|||lettre U
V|letter V|||lettre V
W|letter W|||lettre W
X|letter X|||lettre X
Y|letter Y|||lettre Y
Z|letter Z|||lettre Z
é|E with acute accent|été|summer|e accent aigu
è|E with grave accent|père|father|e accent grave
ê|E with circumflex|tête|head|e accent circonflexe
à|A with grave accent|à Paris|in Paris|a accent grave
â|A with circumflex|âge|age|a accent circonflexe
î|I with circumflex|île|island|i accent circonflexe
ô|O with circumflex|hôtel|hotel|o accent circonflexe
û|U with circumflex|sûr|sure|u accent circonflexe
ù|U with grave accent|où|where|u accent grave
ç|C with cedilla|garçon|boy|c cédille
ë|E with diaeresis|Noël|Christmas|e tréma
ï|I with diaeresis|maïs|corn|i tréma
ü|U with diaeresis|aiguë|high-pitched (feminine)|u tréma
ou|ou sound|roue|wheel|roue
oi|oi sound|moi|me|moi
ch|ch sound|chat|cat|chat
gn|gn sound|montagne|mountain|montagne
on|on nasal sound|bon|good|bon
an|an nasal sound|maman|mom|maman
in|in nasal sound|matin|morning|matin`,
 'Numbers, dates & time':`zéro|zero
treize|thirteen
quatorze|fourteen
quinze|fifteen
seize|sixteen
dix-sept|seventeen
dix-huit|eighteen
dix-neuf|nineteen
vingt|twenty
trente|thirty
quarante|forty
cinquante|fifty
soixante|sixty
soixante-dix|seventy
quatre-vingts|eighty
quatre-vingt-dix|ninety
cent|one hundred
mille|one thousand
lundi|Monday
mardi|Tuesday
mercredi|Wednesday
jeudi|Thursday
vendredi|Friday
samedi|Saturday
dimanche|Sunday
janvier|January
février|February
mars|March
avril|April
mai|May
juin|June
juillet|July
août|August
septembre|September
octobre|October
novembre|November
décembre|December
aujourd'hui|today
demain|tomorrow
hier|yesterday
le matin|in the morning
l'après-midi|in the afternoon
le soir|in the evening
midi|noon
minuit|midnight
Il est une heure.|It is one o'clock.
Il est deux heures.|It is two o'clock.
Il est trois heures et demie.|It is half past three.
Nous sommes lundi.|It is Monday.
Nous sommes le premier mai.|It is May first.`,
 'Greetings & introductions':`Comment allez-vous ?|How are you? (polite)
Et vous ?|And you? (polite)
Je vais bien, merci.|I'm well, thank you.
Ravi de vous rencontrer.|Pleased to meet you (male speaker).
Ravie de vous rencontrer.|Pleased to meet you (female speaker).
Je viens de l'Inde.|I'm from India.
J'habite au Canada.|I live in Canada.
Bienvenue au Canada !|Welcome to Canada!
Bonne soirée !|Have a good evening!`,
 'Verbs':`habiter|to live (reside)|J'habite au Canada.|I live in Canada.
travailler|to work|Je travaille ici.|I work here.
étudier|to study|J'étudie le français.|I study French.
acheter|to buy|J'achète du pain.|I buy bread.
payer|to pay|Je paie par carte.|I pay by card.
attendre|to wait|J'attends le bus.|I wait for the bus.
demander|to ask|Je demande de l'aide.|I ask for help.
donner|to give|Je donne un livre.|I give a book.
mettre|to put|Je mets mon manteau.|I put on my coat.
savoir|to know (a fact or how to)|Je sais lire.|I know how to read.
devoir|must / to have to|Je dois partir.|I have to leave.
apprendre|to learn|J'apprends le français.|I'm learning French.
chercher|to look for|Je cherche mes clés.|I'm looking for my keys.`,
 'Nouns':`un manteau|a coat
des chaussures|shoes
un téléphone|a telephone
des clés|keys
une tasse|a cup
un verre|a glass
une bouteille|a bottle
un repas|a meal
un magasin|a store
une épicerie|a grocery store
un bureau|an office
un collègue|a colleague (male)
une collègue|a colleague (female)
un billet|a ticket
une rue|a street
un hôpital|a hospital
une pharmacie|a pharmacy
une bibliothèque|a library
une station|a station
une journée|a day`,
 'Adjectives':`rapide|fast|Le train est rapide.|The train is fast.
lent / lente|slow|Le bus est lent.|The bus is slow.
propre|clean|La table est propre.|The table is clean.
sale|dirty|Le verre est sale.|The glass is dirty.
ouvert / ouverte|open|La porte est ouverte.|The door is open.
fermé / fermée|closed|La fenêtre est fermée.|The window is closed.
prêt / prête|ready|Je suis prêt.|I'm ready.
occupé / occupée|busy|Elle est occupée.|She is busy.
gentil / gentille|kind|Il est gentil.|He is kind.`,
 'Pronouns & articles':`je|I|Je parle français.|I speak French.
tu|you (singular, familiar)|Tu parles français.|You speak French (familiar).
il|he|Il parle français.|He speaks French.
elle|she|Elle parle français.|She speaks French.
on|we (common in speech); one|On mange ensemble.|We eat together.
nous|we|Nous habitons ici.|We live here.
vous|you (polite or plural)|Vous travaillez ici.|You work here.
ils|they (masculine or mixed)|Ils jouent au parc.|They play in the park.
elles|they (feminine)|Elles jouent au parc.|They play in the park.
le livre|the book (masculine)
la table|the table (feminine)
l'école|the school (before vowel sound)
les livres|the books (plural)
un livre|a book (masculine)
une table|a table (feminine)
des livres|some books (plural)
du pain|some bread (partitive)
de la soupe|some soup (partitive)
de l'eau|some water (partitive)
pas d'eau|no water`,
 'Everyday questions':`Qui êtes-vous ?|Who are you?
Qu'est-ce que c'est ?|What is it?
Qu'est-ce que vous faites ?|What are you doing?
Où habitez-vous ?|Where do you live?
Où allez-vous ?|Where are you going?
Quand partez-vous ?|When are you leaving?
Pourquoi ?|Why?
Comment vous appelez-vous ?|What's your name? (polite)
Comment ça marche ?|How does it work?
Quelle heure est-il ?|What time is it?
Quel jour sommes-nous ?|What day is it?
Quelle est la date ?|What's the date?
Vous avez un stylo ?|Do you have a pen?
Vous voulez du café ?|Do you want some coffee?
Pouvez-vous répéter ?|Can you repeat? (polite)
Parlez-vous anglais ?|Do you speak English?
Vous comprenez ?|Do you understand?
Est-ce que vous êtes prêt ?|Are you ready? (male)
Où est la gare ?|Where is the train station?`,
 'Common phrases':`Oui.|Yes.
Non.|No.
D'accord.|Okay.
Pas de problème.|No problem.
Un instant, s'il vous plaît.|One moment, please.
Je suis désolé.|I'm sorry (male speaker).
Je suis désolée.|I'm sorry (female speaker).
J'ai besoin d'aide.|I need help.
Je suis prêt.|I'm ready (male speaker).
Je suis prête.|I'm ready (female speaker).
Je suis en retard.|I'm late.
Je suis à la maison.|I'm at home.
J'apprends le français.|I'm learning French.
Je parle un peu français.|I speak a little French.
Je ne parle pas bien français.|I don't speak French well.
Je voudrais payer.|I'd like to pay.
C'est bon.|It's good.
C'est trop cher.|It's too expensive.
Ça me fait plaisir.|My pleasure.
Bonne chance !|Good luck!`,
 'Simple conversations':`Bonjour ! Comment allez-vous ? — Très bien, merci.|Hello! How are you? — Very well, thank you.
Comment vous appelez-vous ? — Je m'appelle Alex.|What's your name? — My name is Alex.
Vous habitez où ? — J'habite au Canada.|Where do you live? — I live in Canada.
Vous parlez français ? — Un peu.|Do you speak French? — A little.
Vous voulez du café ? — Oui, s'il vous plaît.|Would you like coffee? — Yes, please.
Vous avez faim ? — Oui, un peu.|Are you hungry? — Yes, a little.
Combien ça coûte ? — Dix dollars.|How much does it cost? — Ten dollars.
Vous payez par carte ? — Oui, merci.|Are you paying by card? — Yes, thank you.
Où est la gare ? — Tout droit.|Where is the station? — Straight ahead.
Quelle heure est-il ? — Il est midi.|What time is it? — It's noon.
Pouvez-vous répéter ? — Bien sûr.|Can you repeat? — Of course.
Vous êtes prêt ? — Oui, allons-y !|Are you ready? — Yes, let's go!
À demain ! — Bonne soirée !|See you tomorrow! — Have a good evening!`,
};
export const BASIC_CATEGORIES=['Alphabet & sounds','Numbers, dates & time','Greetings & introductions','Verbs','Nouns','Adjectives','Colours','Pronouns & articles','Everyday questions','Common phrases','Simple conversations','Prepositions & directions','Adverbs & connectors','Essential sentence patterns'];
const keys={'Alphabet & sounds':'sounds','Numbers, dates & time':'time','Greetings & introductions':'greeting','Verbs':'verbs','Nouns':'nouns','Adjectives':'adjectives','Pronouns & articles':'pronouns','Everyday questions':'questions','Common phrases':'phrases','Simple conversations':'dialogue'};
const additions=Object.entries(basicsExtras).flatMap(([category,raw])=>raw.split('\n').map((line,i)=>{const [fr,en,example='',exampleEn='',audio='']=line.split('|');return {id:'basic-v171-'+keys[category]+'-'+i,category,fr,en,example,exampleEn,audio}}));
const basicKey=s=>s.normalize('NFC').toLowerCase().replace(/’/g,"'").replace(/[.!?\s]+$/g,'');
const basicOriginalItems=BASIC_CATEGORIES.flatMap(category=>{
 const group=[...legacy,...additions].filter(i=>i.category===category);
 const seen=new Set(group.map(x=>basicKey(x.fr)));
 for(const x of BASIC_EXPANSION.filter(i=>i.category===category)){const k=basicKey(x.fr);if(seen.has(k))continue;seen.add(k);group.push(x)}
 // Keep all old IDs and positions, but teach the correct revised spelling for ü.
 const umlaut=group.find(x=>x.fr==='ü');if(umlaut)umlaut.example='aigüe';

 // Zero comes before the original 1–12 entries; all original IDs remain intact.
 if(category==='Numbers, dates & time'){const zero=group.findIndex(x=>x.fr==='zéro');group.unshift(...group.splice(zero,1));}
 return group;
});

// Secondary focus: keep all pre-existing IDs, categories, meanings and order.
 // Existing phrases in other categories are referenced, never copied.
const basicReplyMatches=new Map();
const basicReplyNew=[];
for(const reply of BASIC_REPLY_ROWS){
 const key=basicKey(reply.fr);
 const candidates=basicOriginalItems.filter(x=>basicKey(x.fr)===key);
 const existing=candidates.find(x=>x.category==='Common phrases')||candidates[0];
 const metadata={everydayReply:true,replyOrder:reply.replyOrder,replyAliases:reply.replyAliases||'',replyMeaning:reply.en,replyNote:reply.replyNote,hint:reply.replyHint,replySourceId:reply.id};
 if(existing)basicReplyMatches.set(existing.id,metadata);
 else basicReplyNew.push({id:'basic-reply-'+reply.id,category:'Common phrases',topic:'Everyday replies & requests',fr:reply.fr,en:reply.en,example:'',exampleEn:'',...metadata});
}
const basicReplyItems=BASIC_CATEGORIES.flatMap(category=>[
 ...basicOriginalItems.filter(x=>x.category===category).map(x=>({...x,...basicReplyMatches.get(x.id)})),
 ...basicReplyNew.filter(x=>x.category===category)
]);
// A second reference focus shares the exact curated Vocabulary groups. Only
// absent French phrases receive new Basics IDs; existing categories stay intact.
const basicExpressionKey=s=>basicKey(s.trim()).replace(/\s+/g,' ');
const basicExpressionNew=[];
const basicExpressionLinks=new Map();
for(const group of EXPRESSION_GROUPS)for(const member of group.members){
 const key=basicExpressionKey(member.fr);
 const candidates=[...basicReplyItems,...basicExpressionNew].filter(x=>basicExpressionKey(x.fr)===key);
 let row=candidates.find(x=>x.category==='Common phrases')||candidates[0];
 if(!row){
  row={id:'basic-expression-'+member.id,category:'Common phrases',topic:'Starter essentials',fr:member.fr,en:member.en,example:'',exampleEn:''};
  basicExpressionNew.push(row);
 }
 basicExpressionLinks.set(member.id,row);
}
// Additional original curriculum essentials appended after all existing stable rows.
const basicCurriculumNew=[
 {
  "id": "basic-v177-01",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "un colocataire",
  "en": "roommate",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-02",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "une colocataire",
  "en": "female roommate",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-03",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "une résidence universitaire",
  "en": "student residence",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-04",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "un campus",
  "en": "campus",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-05",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "un loyer",
  "en": "rent",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-07",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "un évier",
  "en": "kitchen sink",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-08",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "une étagère",
  "en": "shelf",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-09",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "un couloir",
  "en": "hallway",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-10",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "une buanderie",
  "en": "laundry room",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-11",
  "category": "Nouns",
  "topic": "Campus & housing",
  "fr": "une prise électrique",
  "en": "electrical outlet",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-13",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une recette",
  "en": "recipe",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-14",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "un ingrédient",
  "en": "ingredient",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-15",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une casserole",
  "en": "saucepan",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-16",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une poêle",
  "en": "frying pan",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-17",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "un couvercle",
  "en": "lid",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-18",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une passoire",
  "en": "colander",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-19",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une cuillère à soupe",
  "en": "tablespoon",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-20",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une cuillère à café",
  "en": "teaspoon",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-21",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une pincée de sel",
  "en": "a pinch of salt",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-22",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une gousse d'ail",
  "en": "a clove of garlic",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-23",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "un feu doux",
  "en": "low heat",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-25",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "un fouet",
  "en": "whisk",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-26",
  "category": "Nouns",
  "topic": "Cooking & recipes",
  "fr": "une louche",
  "en": "ladle",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-27",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "un billet aller-retour",
  "en": "round-trip ticket",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-28",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "un aller simple",
  "en": "one-way trip",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-29",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "une correspondance",
  "en": "connection / transfer",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-30",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "un quai",
  "en": "platform / wharf",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-31",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "une auberge de jeunesse",
  "en": "youth hostel",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-32",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "un office de tourisme",
  "en": "tourist information office",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-33",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "une exposition",
  "en": "exhibition",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-34",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "une visite guidée",
  "en": "guided tour",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-35",
  "category": "Nouns",
  "topic": "Travel & outings",
  "fr": "un monument",
  "en": "monument",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-37",
  "category": "Nouns",
  "topic": "Work & study",
  "fr": "une candidature",
  "en": "application for a job or position",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-38",
  "category": "Nouns",
  "topic": "Work & study",
  "fr": "une inscription",
  "en": "registration",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-39",
  "category": "Nouns",
  "topic": "Work & study",
  "fr": "un semestre",
  "en": "semester",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-40",
  "category": "Nouns",
  "topic": "Work & study",
  "fr": "un emploi du temps",
  "en": "schedule / timetable",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-41",
  "category": "Adjectives",
  "topic": "Description",
  "fr": "lumineux / lumineuse",
  "en": "bright / well-lit",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-42",
  "category": "Adjectives",
  "topic": "Description",
  "fr": "spacieux / spacieuse",
  "en": "spacious",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-43",
  "category": "Adjectives",
  "topic": "Description",
  "fr": "meublé / meublée",
  "en": "furnished",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-45",
  "category": "Adjectives",
  "topic": "Description",
  "fr": "pratique",
  "en": "convenient / practical",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-46",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Je partage un appartement.",
  "en": "I share an apartment.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-47",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Le loyer est compris.",
  "en": "Rent is included.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-48",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Je cherche une chambre.",
  "en": "I am looking for a room.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-49",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Je prends le train à huit heures.",
  "en": "I take the train at eight.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-50",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Lavez les légumes.",
  "en": "Wash the vegetables.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-51",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Ajoutez un peu de sel.",
  "en": "Add a little salt.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-52",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Laissez cuire à feu doux.",
  "en": "Let it cook on low heat.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-53",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Servez chaud.",
  "en": "Serve hot.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-54",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Je voudrais un aller-retour.",
  "en": "I would like a round-trip ticket.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-55",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Le billet est valable aujourd'hui.",
  "en": "The ticket is valid today.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-56",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Je n'ai rien oublié.",
  "en": "I haven't forgotten anything.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-57",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Je n'ai vu personne.",
  "en": "I didn't see anyone.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-58",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Je suis en première année.",
  "en": "I am in my first year.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-59",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Je suis en deuxième année.",
  "en": "I am in my second year.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-60",
  "category": "Common phrases",
  "topic": "Everyday situations",
  "fr": "Il fait moins dix degrés.",
  "en": "It is minus ten degrees.",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-66",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "sixième",
  "en": "sixth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-67",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "septième",
  "en": "seventh",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-68",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "huitième",
  "en": "eighth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-69",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "neuvième",
  "en": "ninth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-70",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "dixième",
  "en": "tenth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-71",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "onzième",
  "en": "eleventh",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-72",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "douzième",
  "en": "twelfth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-73",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "treizième",
  "en": "thirteenth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-74",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "quatorzième",
  "en": "fourteenth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-75",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "quinzième",
  "en": "fifteenth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-76",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "seizième",
  "en": "sixteenth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-77",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "dix-septième",
  "en": "seventeenth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-78",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "dix-huitième",
  "en": "eighteenth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-79",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "dix-neuvième",
  "en": "nineteenth",
  "example": "",
  "exampleEn": ""
 },
 {
  "id": "basic-v177-80",
  "category": "Numbers, dates & time",
  "topic": "Ordinal numbers",
  "fr": "vingtième",
  "en": "twentieth",
  "example": "",
  "exampleEn": ""
 }
];
const basicBeforeQA=basicReplyItems.concat(basicExpressionNew,basicCurriculumNew);
const basicQASource=new Set([9,13,16,17,21,29,35,40,42,43,47,52,54,64,66,68,74,75,77,78,85,86,92,93,106,111,112,113,117,119,121,129,132,135,138,141,142,143,150,152,153,154,157,159,160,162,166,174,182,190,194,195,197,204,205,206,207,208,214,215,216,218,220,221,222,225,226,228,229,230,234,235,239,241,249,251,252,253,269,270,271,272,274,277,278,281,282,283,284,285,287,291,292,297,300,303,307,308,309,312,313,316,322,323,324,328,329,330,336,337,338,339,340,341,342,343,346,347,348,349,350,351,352,353,354,355,356,357,358,360,364,365,367,370,371,372,374,378,379,380,381,383,384,385,386,387,389,390,391,392,395,396]);
const basicQASeen=new Set(basicBeforeQA.map(x=>basicKey(x.fr)));
const basicQA=EVERYDAY_QA.filter(x=>x.source.some(n=>basicQASource.has(n))&&x.answer.split(/\s+/).length<=10&&x.styles.spoken.split(/\s+/).length<=9).filter(x=>{const k=basicKey(x.styles.spoken);if(basicQASeen.has(k))return false;basicQASeen.add(k);return true}).slice(0,45).map(x=>({id:'basic-qa-'+x.id,category:'Everyday questions',topic:'Conversation Q&A',fr:x.styles.spoken,en:x.en,example:x.answer,exampleEn:x.answerEn}));
export const BASIC_ITEMS=basicBeforeQA.concat(basicQA);
export const BASIC_EXPRESSION_GROUPS=EXPRESSION_GROUPS.map(group=>({...group,items:group.members.map(m=>basicExpressionLinks.get(m.id))}));
export const BASIC_EVERYDAY_REPLIES=BASIC_ITEMS.filter(x=>x.everydayReply).sort((a,b)=>a.replyOrder-b.replyOrder);

// Old entries remain in their saved order. Topic filters can present the numeric series in order.
const basicNumericNames=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety','one hundred'];
export function basicTopic(x){
 if(/^basic-v175-larger-(24|25|26|27|28)$/.test(x.id))return 'Ordinal numbers';
 if(x.topic)return x.topic;
 if(x.category==='Numbers, dates & time')return basicNumericNames.includes(x.en)?'0–100':x.fr==='mille'?'Large numbers, money & dates':'Days, months & time';
 if(x.category==='Alphabet & sounds')return x.fr.length===1?'Letters & accents':'Sound contrasts';
 return 'Starter essentials';
}
export function basicNumberValue(x){const i=basicNumericNames.indexOf(x.en);return i<0?Number(x.en):i<20?i:i===28?100:(i-18)*10}
export function basicExample(x){
 if(x.example)return {fr:x.example,en:x.exampleEn};
 if(x.category!=='Nouns')return null;
 const plural=/^des |^les /.test(x.fr)||['pants','jeans'].includes(x.en);
 return {fr:'Voici '+x.fr+'.',en:(plural?'Here are ':'Here is ')+x.en.replace(/ \(.*?\)/g,'')+'.'};
}
