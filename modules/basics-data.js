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
export const BASIC_ITEMS=Object.entries(starterGroups).flatMap(([category,raw],g)=>raw.split('\n').map((line,i)=>{let [fr,en,example='',exampleEn='']=line.split('|');return {id:'basic-'+g+'-'+i,category,fr,en,example,exampleEn}}));
