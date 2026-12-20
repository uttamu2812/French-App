// V17.5: carefully selected audio-first essentials. Append only: stable old IDs remain.
import {FOUNDATION_VERBS} from './foundations-data.js';
const basicNew=[];
function basicRows(category,topic,key,raw){raw.trim().split('\n').forEach((line,i)=>{const [fr,en,example='',exampleEn='',hint='']=line.split('|');basicNew.push({id:'basic-v175-'+key+'-'+i,category,topic,fr,en,example,exampleEn,hint,...(key==='sounds'?{audio:example}: {})})})}
const basicUnits=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'];
export function basicFrenchNumber(n){if(n<17)return basicUnits[n];if(n<20)return 'dix-'+basicUnits[n-10];if(n<70){const t=['','','vingt','trente','quarante','cinquante','soixante'][Math.floor(n/10)],u=n%10;return t+(u===0?'':u===1?' et un':'-'+basicUnits[u])}if(n<80)return 'soixante'+(n===71?' et onze':'-'+basicFrenchNumber(n-60));if(n<100)return 'quatre-vingt'+(n===80?'s':'-'+basicFrenchNumber(n-80));return 'cent'}
for(let n=0;n<=100;n++)basicNew.push({id:'basic-v175-number-'+n,category:'Numbers, dates & time',topic:'0–100',fr:basicFrenchNumber(n),en:String(n),example:'',exampleEn:''});
basicRows('Numbers, dates & time','Large numbers, money & dates','larger',`deux cents|200
trois cent cinquante|350
cinq cents|500
deux mille|2,000
dix mille|10,000
cent mille|100,000
un million|1,000,000
deux millions|2,000,000
vingt dollars|twenty dollars
dix dollars et cinquante cents|ten dollars and fifty cents
deux mille vingt-six|2026
mille neuf cent quatre-vingt-huit|1988
le premier janvier|January first
le douze juin|June twelfth
le vingt décembre|December twentieth
la semaine prochaine|next week
la semaine dernière|last week
le mois prochain|next month
le mois dernier|last month
l'année prochaine|next year
le printemps|spring
l'été|summer
l'automne|fall
l'hiver|winter
premier / première|first
deuxième|second
troisième|third
quatrième|fourth
cinquième|fifth
dernier / dernière|last
Il est huit heures et quart.|It is quarter past eight.
Il est neuf heures moins le quart.|It is quarter to nine.
Il est dix heures et demie.|It is half past ten.
Il est quatorze heures.|It is 2 p.m.
Il est dix-huit heures trente.|It is 6:30 p.m.
à sept heures du matin|at seven in the morning
à neuf heures du soir|at nine in the evening
Mon anniversaire est le dix mai.|My birthday is May tenth.
Mon numéro commence par quatre, un, six.|My number starts with four, one, six.`);
basicRows('Alphabet & sounds','Sound contrasts','sounds',`u / ou|French u versus ou|tu / tout|you / everything|tü / too (round lips for u)
é / è|closed and open e|été / père|summer / father|ay / eh
eu / œu|rounded vowel|deux / sœur|two / sister
eau / au|oh sound|eau / chaud|water / hot|oh
ai / ei|often eh sound|lait / neige|milk / snow|eh
en / an|nasal vowel|enfant / maman|child / mom|ahn (nasal)
im / ain|nasal vowel|simple / pain|simple / bread|an (nasal)
ill|often y sound|fille|girl|fee-y
qu|k sound|quatre|four|katr
ph|f sound|photo|photo|foh-toh
tion|often s-yohn sound|attention|attention
ç / c|soft c before a, o, u|garçon / ceci|boy / this
g / ge|hard and soft g|gare / âge|station / age`);
basicRows('Greetings & introductions','Meeting people','greet',`Bonjour, madame.|Hello, ma'am.
Bonjour, monsieur.|Hello, sir.
Bonsoir à tous.|Good evening, everyone.
Comment va votre famille ?|How is your family?
Très bien, et vous ?|Very well, and you?
Ça va, merci.|I'm fine, thank you.
Comme ci, comme ça.|So-so.
Pas très bien aujourd'hui.|Not very well today.
Je suis heureux de vous voir.|I'm happy to see you.
Ça fait longtemps !|Long time no see!
Voici mon ami.|This is my friend.
Voici ma famille.|This is my family.
Je suis nouveau ici.|I'm new here (male).
Je suis nouvelle ici.|I'm new here (female).
Je suis étudiant.|I'm a student (male).
Je suis étudiante.|I'm a student (female).
Je travaille dans un bureau.|I work in an office.
J'ai trente ans.|I'm thirty years old.
Je suis marié.|I'm married (male).
Je suis mariée.|I'm married (female).
Je vous souhaite une bonne journée.|I wish you a good day.
À la prochaine !|Until next time!
Bon week-end !|Have a good weekend!`);
basicRows('Verbs','More everyday actions','verbs',`partir|to leave|Je pars demain.|I'm leaving tomorrow.
dire|to say|Je dis bonjour.|I say hello.
entendre|to hear|J'entends la musique.|I hear music.
connaître|to know (be familiar with)|Je connais cette rue.|I know this street.
répondre|to answer|Je réponds à la question.|I answer the question.
sortir|to go out|Je sors ce soir.|I'm going out tonight.
conduire|to drive|Je conduis une voiture.|I drive a car.
croire|to believe|Je crois que oui.|I think so.
sentir|to feel / smell|Je sens le parfum.|I smell the perfume.
expliquer|to explain|J'explique la règle.|I explain the rule.
trouver|to find|Je trouve mes clés.|I find my keys.
utiliser|to use|J'utilise mon téléphone.|I use my phone.
penser|to think|Je pense à vous.|I'm thinking of you.
arriver|to arrive|J'arrive à huit heures.|I arrive at eight.
entrer|to enter|J'entre dans la maison.|I enter the house.
retourner|to go back|Je retourne au travail.|I go back to work.
rester|to stay|Je reste ici.|I stay here.
visiter|to visit a place|Je visite Montréal.|I visit Montreal.
finir|to finish|Je finis mon travail.|I finish my work.
choisir|to choose|Je choisis un livre.|I choose a book.
commencer|to start|Je commence maintenant.|I start now.
appeler|to call|J'appelle mon ami.|I call my friend.
aider|to help|J'aide mon frère.|I help my brother.
recevoir|to receive|Je reçois un message.|I receive a message.
vivre|to live|Je vis au Canada.|I live in Canada.
essayer|to try|J'essaie de parler.|I try to speak.
préférer|to prefer|Je préfère le thé.|I prefer tea.
oublier|to forget|J'oublie mon sac.|I forget my bag.
se lever|to get up|Je me lève tôt.|I get up early.
se laver|to wash oneself|Je me lave les mains.|I wash my hands.
s'appeler|to be called|Je m'appelle Alex.|My name is Alex.
se souvenir|to remember|Je me souviens de vous.|I remember you.
se réveiller|to wake up|Je me réveille à sept heures.|I wake up at seven.
s'habiller|to get dressed|Je m'habille vite.|I get dressed quickly.
se coucher|to go to bed|Je me couche tôt.|I go to bed early.
préparer|to prepare|Je prépare le dîner.|I prepare dinner.
cuisiner|to cook|Je cuisine à la maison.|I cook at home.
nettoyer|to clean|Je nettoie la table.|I clean the table.
laver|to wash|Je lave la voiture.|I wash the car.
couper|to cut|Je coupe le pain.|I cut the bread.
porter|to wear / carry|Je porte un manteau.|I wear a coat.
changer|to change|Je change de place.|I change seats.
envoyer|to send|J'envoie un message.|I send a message.
montrer|to show|Je montre la photo.|I show the photo.
répéter|to repeat|Je répète la phrase.|I repeat the sentence.
rencontrer|to meet|Je rencontre un ami.|I meet a friend.
réserver|to book|Je réserve une table.|I book a table.
voyager|to travel|Je voyage en train.|I travel by train.
nager|to swim|Je nage à la piscine.|I swim at the pool.
chanter|to sing|Je chante une chanson.|I sing a song.
danser|to dance|Je danse avec vous.|I dance with you.
dessiner|to draw|Je dessine une fleur.|I draw a flower.
tomber|to fall|Je tombe parfois.|I sometimes fall.
monter|to go up / get on|Je monte dans le bus.|I get on the bus.
descendre|to go down / get off|Je descends du train.|I get off the train.
passer|to pass / spend|Je passe du temps ici.|I spend time here.
perdre|to lose|Je perds mes clés.|I lose my keys.
gagner|to win / earn|Je gagne la partie.|I win the game.
vendre|to sell|Je vends un vélo.|I sell a bicycle.
rentrer|to return home|Je rentre à la maison.|I go home.
écarter|to move aside|J'écarte la chaise.|I move the chair aside.
écouter|to listen
goûter|to taste|Je goûte la soupe.|I taste the soup.
exister|to exist|Ça existe.|It exists.
falloir|to be necessary (impersonal)|Il faut attendre.|We need to wait.`);
basicRows('Nouns','Food & drinks','food',`du riz|rice
des pâtes|pasta
du fromage|cheese
du beurre|butter
des œufs|eggs
du poulet|chicken
du bœuf|beef
du porc|pork
du poisson|fish (food)
de la viande|meat
une soupe|soup
une salade|salad
un sandwich|a sandwich
une pizza|a pizza
un croissant|a croissant
une baguette|a baguette
un gâteau|a cake
un biscuit|a cookie
du chocolat|chocolate
une glace|ice cream
du yogourt|yogurt (Canada)
du sucre|sugar
du sel|salt
du poivre|pepper
de l'huile|oil
une tomate|a tomato
une carotte|a carrot
une pomme de terre|a potato
un oignon|an onion
un concombre|a cucumber
une laitue|lettuce
du maïs|corn
un champignon|a mushroom
une orange|an orange
une poire|a pear
une fraise|a strawberry
des raisins|grapes
un citron|a lemon
une pêche|a peach
une mangue|a mango
un café|a coffee
du thé|tea
du jus|juice
de l'eau gazeuse|sparkling water
un déjeuner|breakfast (Québec)
un dîner|lunch (Québec)
un souper|dinner (Québec)
un dessert|a dessert
une collation|a snack
un menu|a menu`);
basicRows('Nouns','Home & objects','home',`un appartement|an apartment
une chambre|a bedroom
une cuisine|a kitchen
une salle de bains|a bathroom
un salon|a living room
un balcon|a balcony
un jardin|a garden
un garage|a garage
un mur|a wall
un plafond|a ceiling
un plancher|a floor (surface)
un escalier|a staircase
un ascenseur|an elevator
un lit|a bed
un oreiller|a pillow
une couverture|a blanket
un canapé|a couch
une lampe|a lamp
un tapis|a rug
une armoire|a cupboard
un miroir|a mirror
une douche|a shower
une baignoire|a bathtub
un lavabo|a sink
un réfrigérateur|a refrigerator
un four|an oven
un micro-ondes|a microwave
une assiette|a plate
un bol|a bowl
une fourchette|a fork
une cuillère|a spoon
un couteau|a knife
une serviette|a towel / napkin
du savon|soap
une brosse à dents|a toothbrush
du dentifrice|toothpaste
une horloge|a clock
une télécommande|a remote control
une poubelle|a garbage bin
un tiroir|a drawer`);
basicRows('Nouns','People, family & professions','people',`un homme|a man
une femme|a woman
un bébé|a baby
un garçon|a boy
une fille|a girl / daughter
un fils|a son
des parents|parents
un grand-père|a grandfather
une grand-mère|a grandmother
un oncle|an uncle
une tante|an aunt
un cousin|a cousin (male)
une cousine|a cousin (female)
un mari|a husband
une épouse|a wife
un voisin|a neighbour (male)
une voisine|a neighbour (female)
un médecin|a doctor
une infirmière|a nurse (female)
un professeur|a teacher
un étudiant|a student (male)
une étudiante|a student (female)
un vendeur|a salesperson (male)
une vendeuse|a salesperson (female)
un chauffeur|a driver
un ingénieur|an engineer (male)
un cuisinier|a cook (male)
un policier|a police officer (male)
une caissière|a cashier (female)
un client|a customer (male)`);
basicRows('Nouns','Places & transport','places',`une ville|a city
un village|a village
un quartier|a neighbourhood
un parc|a park
une gare|a train station
un aéroport|an airport
un arrêt|a stop
un train|a train
un métro|a subway
un taxi|a taxi
un vélo|a bicycle
un avion|an airplane
un bateau|a boat
un camion|a truck
une route|a road
un trottoir|a sidewalk
un pont|a bridge
un feu de circulation|a traffic light
un hôtel|a hotel
un restaurant|a restaurant
une banque|a bank
un marché|a market
un centre commercial|a shopping mall
une piscine|a swimming pool
un musée|a museum
un cinéma|a movie theatre
une plage|a beach
une salle de sport|a gym
un stationnement|a parking lot (Canada)
une entrée|an entrance
une sortie|an exit`);
basicRows('Nouns','Clothing & personal belongings','clothes',`une chemise|a shirt
un pantalon|pants
un jean|jeans
une robe|a dress
une jupe|a skirt
un chandail|a sweater / top (Québec)
un tee-shirt|a T-shirt
une veste|a jacket
un chapeau|a hat
une tuque|a winter hat (Canada)
des bottes|boots
des chaussettes|socks
des gants|gloves
une écharpe|a scarf
une ceinture|a belt
un portefeuille|a wallet
un sac à dos|a backpack
une montre|a watch
des lunettes|glasses
un parapluie|an umbrella
une valise|a suitcase
un passeport|a passport
une carte|a card
un permis|a licence`);
basicRows('Nouns','School, work & technology','work',`un cahier|a notebook
un crayon|a pencil
une gomme|an eraser
une règle|a ruler / rule
une feuille|a sheet
un papier|a paper
un tableau|a board
une classe|a class
un cours|a course
un devoir|homework / assignment
un examen|an exam
une question|a question
une réponse|an answer
un mot|a word
une phrase|a sentence
une réunion|a meeting
un ordinateur|a computer
un clavier|a keyboard
une souris|a mouse
un écran|a screen
un message|a message
un courriel|an email (Canada)
un fichier|a file
un document|a document
un horaire|a schedule
une pause|a break
un projet|a project
un emploi|a job`);
basicRows('Nouns','Body, health & nature','body',`la tête|the head
le visage|the face
les yeux|the eyes
une oreille|an ear
le nez|the nose
la bouche|the mouth
les dents|the teeth
les cheveux|the hair
le cou|the neck
une épaule|a shoulder
un bras|an arm
une main|a hand
un doigt|a finger
le ventre|the belly
le dos|the back
une jambe|a leg
un genou|a knee
un pied|a foot
le cœur|the heart
un rhume|a cold
une fièvre|a fever
un médicament|a medicine
un rendez-vous|an appointment
un nuage|a cloud
la pluie|rain
la neige|snow
le vent|wind
une montagne|a mountain
une rivière|a river
un lac|a lake
la mer|the sea
une forêt|a forest
une feuille d'arbre|a leaf
un cheval|a horse
une vache|a cow
un lapin|a rabbit`);
basicRows('Nouns','Shopping & money','money',`un prix|a price
un dollar|a dollar
une pièce|a coin / room
un reçu|a receipt
une facture|a bill / invoice
une carte de crédit|a credit card
un panier|a basket
un chariot|a cart
une caisse|a checkout
un rabais|a discount (Canada)
une taille|a size
une couleur|a colour
un cadeau|a gift
un produit|a product
un échange|an exchange
un remboursement|a refund`);
basicRows('Adjectives','Descriptions, feelings & conditions','adj',`jeune|young|Mon frère est jeune.|My brother is young.
joli / jolie|pretty|La robe est jolie.|The dress is pretty.
long / longue|long|La rue est longue.|The street is long.
court / courte|short|La pause est courte.|The break is short.
haut / haute|high|La montagne est haute.|The mountain is high.
bas / basse|low|La table est basse.|The table is low.
lourd / lourde|heavy|Le sac est lourd.|The bag is heavy.
léger / légère|light (weight)|La valise est légère.|The suitcase is light.
plein / pleine|full|Le verre est plein.|The glass is full.
vide|empty|La bouteille est vide.|The bottle is empty.
cher / chère|expensive|La veste est chère.|The jacket is expensive.
gratuit / gratuite|free of charge|L'entrée est gratuite.|Admission is free.
important / importante|important|Le rendez-vous est important.|The appointment is important.
possible|possible|C'est possible.|It's possible.
impossible|impossible|C'est impossible.|It's impossible.
différent / différente|different|Cette robe est différente.|This dress is different.
pareil / pareille|the same|C'est pareil.|It's the same.
simple|simple|La question est simple.|The question is simple.
normal / normale|normal|C'est normal.|It's normal.
excellent / excellente|excellent|Le repas est excellent.|The meal is excellent.
délicieux / délicieuse|delicious|La soupe est délicieuse.|The soup is delicious.
sucré / sucrée|sweet|Le café est sucré.|The coffee is sweet.
salé / salée|salty|Le plat est salé.|The dish is salty.
frais / fraîche|fresh / cool|L'eau est fraîche.|The water is cool.
sec / sèche|dry|La serviette est sèche.|The towel is dry.
humide|damp|Le sol est humide.|The floor is damp.
dur / dure|hard|Le pain est dur.|The bread is hard.
mou / molle|soft|La pâte est molle.|The dough is soft.
doux / douce|soft / gentle|La couverture est douce.|The blanket is soft.
fort / forte|strong|Le vent est fort.|The wind is strong.
faible|weak|Le signal est faible.|The signal is weak.
calme|calm|Le quartier est calme.|The neighbourhood is quiet.
bruyant / bruyante|noisy|La rue est bruyante.|The street is noisy.
heureux / heureuse|happy|Elle est heureuse.|She is happy.
malade|sick|Je suis malade.|I'm sick.
inquiet / inquiète|worried|Il est inquiet.|He is worried.
nerveux / nerveuse|nervous|Elle est nerveuse.|She is nervous.
surpris / surprise|surprised|Je suis surpris.|I'm surprised.
fâché / fâchée|angry|Il est fâché.|He is angry.
sérieux / sérieuse|serious|Il est sérieux.|He is serious.
poli / polie|polite|Elle est polie.|She is polite.
drôle|funny|Ce film est drôle.|This movie is funny.
intéressant / intéressante|interesting|Ce livre est intéressant.|This book is interesting.
utile|useful|Le dictionnaire est utile.|The dictionary is useful.
disponible|available|Vous êtes disponible ?|Are you available?
libre|free / available|Cette place est libre.|This seat is free.
complet / complète|full / complete|Le train est complet.|The train is full.
proche|near|La gare est proche.|The station is nearby.
sûr / sûre|sure / safe|Je suis sûr.|I'm sure.
correct / correcte|correct / fine|La réponse est correcte.|The answer is correct.`);
basicRows('Colours','More colours & shades','colours',`gris / grise|grey
brun / brune|brown
marron|brown (colour)
violet / violette|purple
mauve|mauve
beige|beige
turquoise|turquoise
doré / dorée|golden
argenté / argentée|silver-coloured
bleu clair|light blue
vert foncé|dark green
multicolore|multicoloured`);
basicRows('Pronouns & articles','Articles, possessives & pronouns','grammar',`j'|I (before vowel or silent h)|J'aime le thé.|I like tea.
le|the (masculine)|le train|the train
la|the (feminine)|la gare|the station
l'|the (before vowel or silent h)|l'hôpital|the hospital
les|the (plural)|les enfants|the children
un|a / an (masculine)|un chien|a dog
une|a / an (feminine)|une chaise|a chair
des|some (plural)|des amis|some friends
du|some (masculine partitive)|du café|some coffee
de la|some (feminine partitive)|de la viande|some meat
de l'|some (before vowel)|de l'huile|some oil
de / d'|of/from; after quantity or many negatives|pas de lait / pas d'eau|no milk / no water
au|to the (à + le)|au marché|to the market
aux|to the (à + les)|aux toilettes|to the washroom
à la|to the (feminine)|à la gare|to the station
à l'|to the (before vowel)|à l'école|to school
de / du / des|from/of; du = de + le, des = de + les|Je viens du marché.|I come from the market.
moi|me|avec moi|with me
toi|you (familiar)|avec toi|with you
lui|him / to him or her|Je lui parle.|I speak to him/her.
eux|them (masculine)|avec eux|with them
me / m'|me|Vous m'aidez.|You help me.
te / t'|you (familiar)|Je te vois.|I see you.
le / la / l'|him/her/it (direct object)|Je le connais.|I know him.
les|them (direct object)|Je les vois.|I see them.
leur|to them|Je leur parle.|I speak to them.
se / s'|self (reflexive)|Elle se lave.|She washes herself.
mon / ma / mes|my|mon père / ma mère / mes amis|my father / my mother / my friends
ton / ta / tes|your (familiar)|ton sac / ta clé / tes livres|your bag / your key / your books
son / sa / ses|his / her / its|son frère / sa sœur / ses amis|his or her brother / sister / friends
notre / nos|our|notre maison / nos enfants|our house / our children
votre / vos|your (polite/plural)|votre nom / vos clés|your name / your keys
leur / leurs|their|leur maison / leurs enfants|their house / their children
ce / cet / cette / ces|this/that, these/those|ce livre / cet ami / cette table / ces livres|this book / this friend / this table / these books
quel / quelle / quels / quelles|which / what|Quel jour ? Quelle heure ?|What day? What time?
quelqu'un|someone|Quelqu'un est ici.|Someone is here.
quelque chose|something|Je veux quelque chose.|I want something.
personne|nobody (with ne)|Je ne vois personne.|I see nobody.
rien|nothing (with ne)|Je ne vois rien.|I see nothing.`);
basicRows('Prepositions & directions','Where, when & relationships','prep',`à|at / to|Je vais à la gare.|I go to the station.
de|from / of|Je viens de Montréal.|I come from Montreal.
dans|in / inside|Le livre est dans le sac.|The book is in the bag.
sur|on|Le verre est sur la table.|The glass is on the table.
sous|under|Le chat est sous la chaise.|The cat is under the chair.
devant|in front of|Je suis devant la porte.|I'm in front of the door.
derrière|behind|Le jardin est derrière la maison.|The garden is behind the house.
entre|between|La pharmacie est entre deux magasins.|The pharmacy is between two stores.
près de|near|J'habite près de la gare.|I live near the station.
loin de|far from|C'est loin de chez moi.|It's far from my home.
à côté de|next to|La banque est à côté du café.|The bank is next to the café.
en face de|across from|Le parc est en face de l'école.|The park is across from the school.
avec|with|Je viens avec vous.|I'm coming with you.
sans|without|Un café sans sucre.|Coffee without sugar.
pour|for / in order to|C'est pour vous.|It's for you.
par|by / through|Je paie par carte.|I pay by card.
chez|at someone's place|Je vais chez le médecin.|I'm going to the doctor.
vers|toward / around (time)|Je pars vers huit heures.|I leave around eight.
avant|before|Avant le repas.|Before the meal.
après|after|Après le travail.|After work.
pendant|during / for|Pendant la pause.|During the break.
depuis|since / for|J'habite ici depuis un an.|I've lived here for a year.
jusqu'à|until / as far as|J'attends jusqu'à midi.|I wait until noon.
en|in / by|Je vais en train.|I go by train.
contre|against|Le vélo est contre le mur.|The bike is against the wall.
à gauche|on/to the left|Tournez à gauche.|Turn left.
à droite|on/to the right|Tournez à droite.|Turn right.
tout droit|straight ahead|Allez tout droit.|Go straight ahead.
au-dessus de|above|La lampe est au-dessus de la table.|The lamp is above the table.
au-dessous de|below|Le garage est au-dessous de la chambre.|The garage is below the bedroom.
au milieu de|in the middle of|Au milieu du parc.|In the middle of the park.
autour de|around|Nous marchons autour du lac.|We walk around the lake.`);
basicRows('Adverbs & connectors','Time, frequency & linking','adverb',`toujours|always|Je travaille toujours ici.|I always work here.
souvent|often|Je viens souvent.|I come often.
parfois|sometimes|Je lis parfois.|I sometimes read.
rarement|rarely|Je mange rarement ici.|I rarely eat here.
jamais|never (with ne)|Je ne bois jamais de café.|I never drink coffee.
maintenant|now|Je pars maintenant.|I'm leaving now.
déjà|already|Je suis déjà ici.|I'm already here.
encore|still / again / more|Encore un café.|Another coffee.
bientôt|soon|À bientôt !|See you soon!
tôt|early|Je me lève tôt.|I get up early.
tard|late|Je rentre tard.|I get home late.
ici|here|Venez ici.|Come here.
là|there / here|Je suis là.|I'm here.
là-bas|over there|La gare est là-bas.|The station is over there.
partout|everywhere|Il y a des fleurs partout.|There are flowers everywhere.
très|very|C'est très bon.|It's very good.
beaucoup|a lot|Merci beaucoup.|Thank you very much.
un peu|a little|Je parle un peu français.|I speak a little French.
trop|too much / too|C'est trop cher.|It's too expensive.
assez|enough / quite|C'est assez grand.|It's quite big.
bien|well|Je vais bien.|I'm well.
mal|badly|Je dors mal.|I sleep badly.
vite|quickly|Il marche vite.|He walks quickly.
lentement|slowly|Parlez lentement.|Speak slowly.
ensemble|together|Nous mangeons ensemble.|We eat together.
seulement|only|Deux dollars seulement.|Only two dollars.
aussi|also / too|Moi aussi.|Me too.
et|and|Un café et un croissant.|A coffee and a croissant.
ou|or|Du thé ou du café ?|Tea or coffee?
mais|but|C'est cher, mais c'est bon.|It's expensive, but it's good.
parce que|because|Je reste parce qu'il pleut.|I stay because it's raining.
donc|so / therefore|Il pleut, donc je reste.|It's raining, so I stay.
puis|then|Je mange, puis je pars.|I eat, then I leave.
ensuite|next / then|Ensuite, je travaille.|Then I work.
d'abord|first|D'abord, je mange.|First, I eat.
enfin|finally|Enfin, je suis ici.|Finally, I'm here.
peut-être|maybe|Peut-être demain.|Maybe tomorrow.
surtout|especially|J'aime surtout le café.|I especially like coffee.
vraiment|really|C'est vraiment bon.|It's really good.
comme|like / as|Comme vous.|Like you.`);
basicRows('Essential sentence patterns','Build your own sentences','patterns',`Je suis ici.|I am here.|Je suis au travail.|I am at work.
J'ai un livre.|I have a book.|J'ai deux enfants.|I have two children.
Je veux partir.|I want to leave.|Je veux apprendre.|I want to learn.
Je voudrais un café.|I would like a coffee.|Je voudrais un billet.|I would like a ticket.
Je peux venir.|I can come.|Je peux vous aider.|I can help you.
Je dois travailler.|I have to work.|Je dois attendre.|I have to wait.
Je vais au marché.|I am going to the market.|Je vais manger.|I am going to eat.
J'aime lire.|I like reading.|J'aime écouter la musique.|I like listening to music.
J'ai besoin de temps.|I need time.|J'ai besoin d'une carte.|I need a card.
Il y a un problème.|There is a problem.|Il y a deux cafés ici.|There are two cafés here.
C'est une bonne idée.|That's a good idea.|C'est mon sac.|That's my bag.
Ce n'est pas mon sac.|That's not my bag.|Ce n'est pas difficile.|It's not difficult.
Je ne peux pas venir.|I cannot come.|Je ne peux pas partir.|I cannot leave.
Je n'ai pas de voiture.|I don't have a car.|Je n'ai pas de temps.|I don't have time.
Je ne veux pas de sucre.|I don't want sugar.|Je ne veux pas de café.|I don't want coffee.
Je sais parler anglais.|I know how to speak English.|Je sais conduire.|I know how to drive.
Je cherche la gare.|I'm looking for the station.|Je cherche mon téléphone.|I'm looking for my phone.
J'attends le bus.|I'm waiting for the bus.|J'attends mon ami.|I'm waiting for my friend.
Je viens de l'Inde.|I come from India.|Je viens du travail.|I'm coming from work.
Je travaille à Toronto.|I work in Toronto.|Je travaille dans un bureau.|I work in an office.
Je vais vous appeler.|I'm going to call you.|Je vais vous montrer.|I'm going to show you.
Je viens de manger.|I just ate.|Je viens d'arriver.|I just arrived.
Je préfère le thé.|I prefer tea.|Je préfère marcher.|I prefer walking.
Je pense que oui.|I think so.|Je pense que c'est possible.|I think it's possible.
Il faut partir.|We need to leave.|Il faut attendre.|We need to wait.
On peut commencer.|We can start.|On peut manger ici.|We can eat here.
Nous allons partir.|We are going to leave.|Nous allons visiter Montréal.|We're going to visit Montreal.
Est-ce que vous travaillez ici ?|Do you work here?|Est-ce que vous habitez ici ?|Do you live here?
Pouvez-vous m'aider ?|Can you help me?|Pouvez-vous répéter ?|Can you repeat?
Avez-vous le temps ?|Do you have time?|Avez-vous une question ?|Do you have a question?
Voulez-vous du café ?|Would you like coffee?|Voulez-vous venir ?|Would you like to come?
Où est le métro ?|Where is the subway?|Où est la sortie ?|Where is the exit?
Comment puis-je payer ?|How can I pay?|Comment puis-je vous aider ?|How can I help you?
Combien coûte ce livre ?|How much does this book cost?|Combien coûte ce billet ?|How much is this ticket?
Quand est-ce que vous partez ?|When are you leaving?|Quand est-ce que vous arrivez ?|When are you arriving?
Pourquoi vous apprenez le français ?|Why are you learning French? (spoken)|Pourquoi vous travaillez ici ?|Why do you work here? (spoken)`);
basicRows('Everyday questions','Daily polite questions','questions',`Quel âge avez-vous ?|How old are you?
D'où venez-vous ?|Where are you from?
Où travaillez-vous ?|Where do you work?
Quelles langues parlez-vous ?|What languages do you speak?
Avez-vous des enfants ?|Do you have children?
Avez-vous des frères ou des sœurs ?|Do you have siblings?
Comment va votre famille ?|How is your family?
Quel est votre numéro de téléphone ?|What's your telephone number?
Quelle est votre adresse ?|What's your address?
Comment ça s'écrit ?|How is it spelled?
Qu'est-ce que ça veut dire ?|What does that mean?
Comment dit-on ça en français ?|How do you say that in French?
Pouvez-vous parler plus lentement ?|Can you speak more slowly?
Pouvez-vous me montrer ?|Can you show me?
Pouvez-vous m'expliquer ?|Can you explain to me?
Pouvez-vous m'aider ?|Can you help me?
Avez-vous une minute ?|Do you have a minute?
Avez-vous compris ?|Did you understand?
Vous parlez français ?|Do you speak French?
Vous apprenez le français ?|Are you learning French?
Vous allez bien ?|Are you doing well?
Vous êtes disponible ?|Are you available?
Vous êtes libre demain ?|Are you free tomorrow?
Avez-vous faim ?|Are you hungry?
Avez-vous soif ?|Are you thirsty?
Qu'est-ce que vous voulez manger ?|What do you want to eat?
Qu'est-ce que vous voulez boire ?|What do you want to drink?
Vous prenez du lait ?|Do you take milk?
Vous voulez autre chose ?|Would you like anything else?
Puis-je voir le menu ?|May I see the menu?
Est-ce que je peux avoir de l'eau ?|Can I have some water?
C'est quoi, ce plat ?|What is this dish? (spoken)
Est-ce que c'est épicé ?|Is it spicy?
L'addition, s'il vous plaît ?|Could I have the bill, please?
Combien coûte ce manteau ?|How much does this coat cost?
Est-ce que vous acceptez les cartes ?|Do you accept cards?
Puis-je essayer cette robe ?|May I try on this dress?
Avez-vous une autre taille ?|Do you have another size?
Avez-vous une autre couleur ?|Do you have another colour?
Où puis-je payer ?|Where can I pay?
Est-ce que c'est ouvert ?|Is it open?
À quelle heure ouvrez-vous ?|What time do you open?
À quelle heure fermez-vous ?|What time do you close?
Où est l'arrêt d'autobus ?|Where is the bus stop?
Où est la pharmacie ?|Where is the pharmacy?
Où est l'entrée ?|Where is the entrance?
Où est la sortie ?|Where is the exit?
C'est loin ?|Is it far?
C'est à gauche ou à droite ?|Is it on the left or right?
Quel autobus dois-je prendre ?|Which bus should I take?
À quelle station dois-je descendre ?|Which station should I get off at?
Combien de temps ça prend ?|How long does it take?
Quand arrive le train ?|When does the train arrive?
À quelle heure commence le cours ?|What time does the class start?
À quelle heure finit le travail ?|What time does work finish?
En quel mois sommes-nous ?|What month is it?
Quand est votre anniversaire ?|When is your birthday?
Quel temps fait-il ?|What's the weather like?
Est-ce qu'il pleut ?|Is it raining?
Est-ce qu'il neige ?|Is it snowing?
Fait-il froid dehors ?|Is it cold outside?
Qu'est-ce que vous faites ce soir ?|What are you doing tonight?
Qu'est-ce que vous aimez faire ?|What do you like doing?
Vous aimez le sport ?|Do you like sports?
Vous regardez la télé ?|Do you watch TV?
Où voulez-vous aller ?|Where do you want to go?
Quand voulez-vous partir ?|When do you want to leave?
Avec qui venez-vous ?|Who are you coming with?
Qui est cette personne ?|Who is this person?
Pourquoi êtes-vous ici ?|Why are you here?
Pourquoi vous apprenez le français ?|Why are you learning French? (spoken)
Comment allez-vous au travail ?|How do you get to work?
Avez-vous besoin d'aide ?|Do you need help?
Où avez-vous mal ?|Where does it hurt?
Avez-vous un rendez-vous ?|Do you have an appointment?
Est-ce que tout va bien ?|Is everything okay?
On commence ?|Shall we start?
On y va ?|Shall we go?
C'est à qui ?|Whose is it?
Pouvez-vous attendre un instant ?|Can you wait a moment?`);
basicRows('Common phrases','Everyday replies & requests','phrases',`Bien sûr.|Of course.
Tout à fait.|Exactly.
Peut-être.|Maybe.
Pas encore.|Not yet.
Pas maintenant.|Not now.
Moi aussi.|Me too.
Moi non plus.|Me neither.
Je pense que oui.|I think so.
Je pense que non.|I don't think so.
Je suis d'accord.|I agree.
Je ne suis pas d'accord.|I disagree.
C'est vrai.|That's true.
Ce n'est pas vrai.|That's not true.
Ça dépend.|It depends.
Ça marche.|That works / okay.
C'est parfait.|That's perfect.
C'est possible.|It's possible.
C'est impossible.|It's impossible.
C'est facile.|It's easy.
C'est difficile.|It's difficult.
Ce n'est pas grave.|It's no big deal.
Ne vous inquiétez pas.|Don't worry.
Prenez votre temps.|Take your time.
Attention !|Watch out!
Bonne idée !|Good idea!
Félicitations !|Congratulations!
Bon anniversaire !|Happy birthday!
Bon appétit !|Enjoy your meal!
Bon voyage !|Have a good trip!
Amusez-vous bien !|Have fun!
À votre santé !|Cheers!
Merci pour votre aide.|Thank you for your help.
Je vous en prie.|You're welcome / please go ahead.
Je vous remercie.|Thank you.
Excusez-moi pour le retard.|Sorry for being late.
Je suis perdu.|I'm lost (male).
Je suis perdue.|I'm lost (female).
Je cherche mon chemin.|I'm trying to find my way.
Je suis fatigué.|I'm tired (male).
Je suis fatiguée.|I'm tired (female).
Je suis malade.|I'm sick.
J'ai mal à la tête.|I have a headache.
J'ai mal au ventre.|I have a stomachache.
J'ai peur.|I'm afraid.
J'ai sommeil.|I'm sleepy.
J'ai le temps.|I have time.
Je n'ai pas le temps.|I don't have time.
Je suis pressé.|I'm in a hurry (male).
Je suis pressée.|I'm in a hurry (female).
J'arrive.|I'm coming.
Je reviens tout de suite.|I'll be right back.
Je vous attends.|I'm waiting for you.
Je suis déjà arrivé.|I've already arrived (male).
Je suis presque prêt.|I'm almost ready (male).
Je suis en train de travailler.|I'm working right now.
Je vais essayer.|I'll try.
Je vais vérifier.|I'll check.
Je vais réfléchir.|I'll think about it.
Je vous écoute.|I'm listening to you.
Je ne vous entends pas.|I can't hear you.
Je ne trouve pas le mot.|I can't find the word.
Je ne me souviens pas.|I don't remember.
Je ne suis pas sûr.|I'm not sure (male).
Je ne suis pas sûre.|I'm not sure (female).
Je comprends mieux.|I understand better.
Je comprends un peu.|I understand a little.
Pouvez-vous écrire ça ?|Could you write that down?
Un peu plus fort, s'il vous plaît.|A little louder, please.
Encore une fois, s'il vous plaît.|One more time, please.
Je voudrais pratiquer.|I'd like to practise.
Comment dit-on ce mot ?|How do you say this word?
C'est mon tour.|It's my turn.
C'est votre tour.|It's your turn.
Je voudrais un thé.|I'd like a tea.
Sans sucre, s'il vous plaît.|No sugar, please.
Avec du lait, s'il vous plaît.|With milk, please.
Pour ici, s'il vous plaît.|For here, please.
Pour emporter, s'il vous plaît.|To go, please.
C'est tout, merci.|That's all, thanks.
Je paie par carte.|I'll pay by card.
Je paie comptant.|I'll pay cash (Canada).
Gardez la monnaie.|Keep the change.
Un reçu, s'il vous plaît.|A receipt, please.
Je regarde seulement.|I'm just looking.
Je voudrais essayer ceci.|I'd like to try this.
C'est trop grand.|It's too big.
C'est trop petit.|It's too small.
Je vais prendre ça.|I'll take that.
Je voudrais échanger cet article.|I'd like to exchange this item.
Je cherche les toilettes.|I'm looking for the washroom.
C'est près d'ici.|It's near here.
Ce n'est pas loin.|It's not far.
Attendez-moi, s'il vous plaît.|Wait for me, please.
Venez avec moi.|Come with me.
Je prends le métro.|I'm taking the subway.
Je descends ici.|I'm getting off here.
Je vais à pied.|I'm going on foot.
Je vais au travail.|I'm going to work.
Je rentre chez moi.|I'm going home.
Je suis disponible demain.|I'm available tomorrow.
On se voit demain.|See you tomorrow.
Tout est prêt.|Everything is ready.
Il fait beau.|The weather is nice.
Il fait froid.|It's cold.
Il fait chaud.|It's hot.
Il pleut.|It's raining.
Il neige.|It's snowing.
C'est une belle journée.|It's a beautiful day.
Bonne fin de semaine !|Have a good weekend! (Canada)
Ça fait du bien.|That feels good.
C'est correct.|That's okay (common in Québec).
Pas de souci.|No worries.
Je suis à l'heure.|I'm on time.
Je vous rappelle plus tard.|I'll call you back later.
Je vous envoie un courriel.|I'll send you an email.`);
basicRows('Simple conversations','Daily role-play','dialogs',`D'où venez-vous ? — Je viens de l'Inde.|Where are you from? — I'm from India.
Quel âge avez-vous ? — J'ai trente ans.|How old are you? — I'm thirty.
Vous travaillez ici ? — Oui, dans un bureau.|Do you work here? — Yes, in an office.
Avez-vous des enfants ? — Oui, j'ai un fils.|Do you have children? — Yes, I have a son.
Quelles langues parlez-vous ? — Je parle anglais et un peu français.|What languages do you speak? — I speak English and a little French.
Comment ça s'écrit ? — A, L, E, X.|How is it spelled? — A, L, E, X.
Vous avez une minute ? — Oui, je vous écoute.|Do you have a minute? — Yes, I'm listening.
Vous voulez manger ici ? — Oui, s'il vous plaît.|Would you like to eat here? — Yes, please.
Vous prenez quoi ? — Un café, s'il vous plaît.|What are you having? — A coffee, please.
Vous voulez du sucre ? — Non, merci.|Would you like sugar? — No, thank you.
Autre chose ? — C'est tout, merci.|Anything else? — That's all, thanks.
Vous payez comment ? — Par carte, s'il vous plaît.|How will you pay? — By card, please.
Vous avez une autre taille ? — Oui, voici une taille plus grande.|Do you have another size? — Yes, here's a larger size.
Combien coûte ce sac ? — Vingt dollars.|How much does this bag cost? — Twenty dollars.
C'est ouvert ? — Oui, jusqu'à six heures.|Is it open? — Yes, until six.
Où est la banque ? — À côté de la pharmacie.|Where is the bank? — Next to the pharmacy.
C'est loin ? — Non, cinq minutes à pied.|Is it far? — No, five minutes on foot.
Quel autobus dois-je prendre ? — Le numéro dix.|Which bus do I take? — Number ten.
Vous descendez ici ? — Oui, merci.|Are you getting off here? — Yes, thanks.
Quel jour sommes-nous ? — Nous sommes lundi.|What day is it? — It's Monday.
Quand est le rendez-vous ? — Demain matin.|When's the appointment? — Tomorrow morning.
Quel temps fait-il ? — Il fait froid.|What's the weather like? — It's cold.
Vous aimez lire ? — Oui, j'aime beaucoup lire.|Do you like reading? — Yes, I love reading.
Qu'est-ce que vous faites ce soir ? — Je reste à la maison.|What are you doing tonight? — I'm staying home.
Où avez-vous mal ? — J'ai mal à la tête.|Where does it hurt? — I have a headache.
Vous pouvez venir demain ? — Oui, je suis disponible.|Can you come tomorrow? — Yes, I'm available.
Vous avez compris ? — Un peu, pouvez-vous répéter ?|Did you understand? — A little, can you repeat?
On commence ? — Oui, allons-y !|Shall we start? — Yes, let's go!
À quelle heure partez-vous ? — À huit heures.|What time do you leave? — At eight.
Bonne fin de semaine ! — Merci, à vous aussi !|Have a good weekend! — Thanks, you too!`);
// Reuse the existing conjugation source, not a competing tense engine.
const basicMorePresent={
 courir:['cours','cours','court','courons','courez','courent'],
 "se réveiller":['réveille','réveilles','réveille','réveillons','réveillez','réveillent'],
 "s'habiller":['habille','habilles','habille','habillons','habillez','habillent'],
 "se coucher":['couche','couches','couche','couchons','couchez','couchent'],
 nettoyer:['nettoie','nettoies','nettoie','nettoyons','nettoyez','nettoient'],
 changer:['change','changes','change','changeons','changez','changent'],
 envoyer:['envoie','envoies','envoie','envoyons','envoyez','envoient'],
 répéter:['répète','répètes','répète','répétons','répétez','répètent'],
 voyager:['voyage','voyages','voyage','voyageons','voyagez','voyagent'],
 nager:['nage','nages','nage','nageons','nagez','nagent'],
 descendre:['descends','descends','descend','descendons','descendez','descendent'],
 perdre:['perds','perds','perd','perdons','perdez','perdent'],
 vendre:['vends','vends','vend','vendons','vendez','vendent']
};
const basicRegularPresent=new Set('préparer cuisiner laver couper porter montrer rencontrer réserver chanter danser dessiner tomber monter passer gagner rentrer écarter goûter exister'.split(' '));
export function basicPresentForms(fr){
 fr=fr.replace(/’/g,"'");
 if(fr==='falloir')return ['il faut'];
 const v=FOUNDATION_VERBS.find(x=>x.fr.replace(/’/g,"'")===fr);
 const present=v?.present||basicMorePresent[fr]||(basicRegularPresent.has(fr)?['e','es','e','ons','ez','ent'].map(e=>fr.slice(0,-2)+e):null);
 if(!present)return [];
 const reflexive=v?.reflexive||fr.startsWith("se ")||fr.startsWith("s'");
 return ['je','tu','il','elle','nous','vous','ils','elles'].map((p,i)=>{
  const j=[0,1,2,2,3,4,5,5][i];let f=present[j];
  if(reflexive){const r=['me','te','se','nous','vous','se'][j];f= j!==3&&j!==4&&/^[aeiouéèêîôùh]/i.test(f)?r[0]+"'"+f:r+' '+f;}
  return (p==='je'&&/^[aeiouéèêîôùh]/i.test(f)?"j'":p+' ')+f;
 });
}
export const BASIC_EXPANSION=basicNew;

// English-friendly cues for common lexical items, with nasal vowels represented by
// an/ahn/ohn and ü for French u. These are teaching approximations, not IPA.
export const BASIC_SOUND_HINTS=Object.fromEntries(`chien|shyan
oiseau|wah-zoh
eau|oh
livre|leevr
stylo|stee-loh
autobus|oh-toh-büs
lune|lün
fleur|flur
arbre|arbr
balle|bal
clés|klay
tasse|tas
verre|vehr
bouteille|boo-tehy
épicerie|ay-pees-ree
collègue|koh-lehg
bibliothèque|bee-blee-yoh-tehk
riz|ree
pâtes|paht
œufs|uh (plural; f silent)
croissant|krwah-sahn
baguette|ba-geht
sel|sehl
huile|weel
pomme de terre|pom duh tehr
oignon|oh-nyohn
maïs|ma-ees
eau gazeuse|oh ga-zuz
souper|soo-pay
salle de bains|sal duh ban
salon|sa-lohn
jardin|zhar-dan
mur|mür
miroir|mee-rwahr
douche|doosh
brosse à dents|bros ah dahn
poubelle|poo-behl
homme|om
bébé|bay-bay
garçon|gar-sohn
grand-père|grahn-pehr
grand-mère|grahn-mehr
épouse|ay-pooz
voisin|vwah-zan
voisine|vwah-zeen
infirmière|an-feer-myehr
étudiante|ay-tü-dyahnt
vendeur|vahn-dur
vendeuse|vahn-duz
chauffeur|shoh-fur
ingénieur|an-zhay-nyur
village|vee-lahzh
quartier|kar-tyay
arrêt|a-reh
vélo|vay-loh
bateau|ba-toh
route|root
pont|pohn
feu de circulation|fuh duh seer-kü-la-syohn
centre commercial|sahntr koh-mehr-syal
piscine|pee-seen
salle de sport|sal duh spor
stationnement|sta-syohn-mahn
tee-shirt|tee-shirt
sac à dos|sak ah doh
montre|mohntr
parapluie|pa-ra-plwee
permis|pehr-mee
cahier|ka-yay
feuille|fuh-y
papier|pa-pyay
cours|koor
examen|ehg-za-man
mot|moh
ordinateur|or-dee-na-tur
écran|ay-krahn
courriel|koo-ree-ehl
fichier|fee-shyay
horaire|oh-rehr
pause|pohz
emploi|ahn-plwah
doigt|dwah
dos|doh
rivière|ree-vyehr
mer|mehr
forêt|foh-reh
feuille d'arbre|fuh-y darbr
cheval|shuh-val
vache|vash
prix|pree
pièce|pyehs
reçu|ruh-sü
carte de crédit|kart duh kray-dee
panier|pa-nyay
caisse|kehs
taille|tahy
couleur|koo-lur
produit|proh-dwee
jouer|zhoo-ay
payer|peh-yay
entendre|ahn-tahndr
répondre|ray-pohndr
sentir|sahn-teer
penser|pahn-say
retourner|ruh-toor-nay
essayer|eh-seh-yay
se lever|suh luh-vay
se laver|suh la-vay
s'appeler|sa-play
se souvenir|suh soo-vuh-neer
se réveiller|suh ray-veh-yay
se coucher|suh koo-shay
cuisiner|kwee-zee-nay
nettoyer|neh-twah-yay
laver|la-vay
porter|por-tay
voyager|vwah-ya-zhay
nager|na-zhay
chanter|shahn-tay
danser|dahn-say
dessiner|deh-see-nay
tomber|tohn-bay
descendre|deh-sahndr
perdre|pehrdr
gagner|ga-nyay
vendre|vahndr
rentrer|rahn-tray
goûter|goo-tay
exister|ehg-zees-tay
grand|grahn
grande|grahnd
petit|puh-tee
petite|puh-teet
bon|bohn
bonne|bon
mauvais|moh-veh
mauvaise|moh-vehz
chaud|shoh
chaude|shohd
froid|frwah
froide|frwahd
content|kohn-tahn
contente|kohn-tahnt
fatigué|fa-tee-gay
fatiguée|fa-tee-gay
beau|boh
belle|behl
nouveau|noo-voh
nouvelle|noo-vehl
vieux|vyuh
vieille|vyehy
bleu|bluh
bleue|bluh
vert|vehr
verte|vehrt
noir|nwahr
noire|nwahr
blanc|blahn
blanche|blahnsh
lent|lahn
lente|lahnt
propre|propr
sale|sal
ouvert|oo-vehr
ouverte|oo-vehrt
fermé|fehr-may
fermée|fehr-may
prêt|preh
prête|preht
occupé|oh-kü-pay
occupée|oh-kü-pay
gentil|zhahn-tee
gentille|zhahn-tee-y
joli|zhoh-lee
jolie|zhoh-lee
long|lohn
longue|lohng
court|koor
courte|koort
haut|oh
haute|oht
bas|ba
basse|bas
lourd|loor
lourde|loord
léger|lay-zhay
légère|lay-zhehr
plein|plan
pleine|plehn
cher|shehr
chère|shehr
gratuit|gra-twee
gratuite|gra-tweet
important|an-por-tahn
importante|an-por-tahnt
différent|dee-fay-rahn
différente|dee-fay-rahnt
excellent|ehk-seh-lahn
excellente|ehk-seh-lahnt
délicieux|day-lee-syuh
délicieuse|day-lee-syuz
frais|freh
fraîche|frehsh
sèche|sehsh
humide|ü-meed
dur|dür
dure|dür
doux|doo
douce|doos
fort|for
forte|fort
bruyant|brwee-yahn
heureux|uh-ruh
heureuse|uh-ruz
inquiet|an-kyeh
inquiète|an-kyeht
nerveux|nehr-vuh
surpris|sür-pree
surprise|sür-preez
sérieux|say-ryuh
sérieuse|say-ryuz
polie|poh-lee
drôle|drohl
intéressant|an-tay-reh-sahn
intéressante|an-tay-reh-sahnt
utile|ü-teel
complet|kohn-pleh
proche|prosh
sûr|sür
sûre|sür
correct|koh-rehkt
gris|gree
brun|brun (nasal)
bleu clair|bluh klehr
vert foncé|vehr fohn-say
avril|a-vreel
mai|meh
juillet|zhwee-yeh
août|oot
septembre|sehp-tahmbr
octobre|ok-tobr
novembre|noh-vahmbr
le matin|luh ma-tan
l'après-midi|la-preh mee-dee
le soir|luh swahr
midi|mee-dee
minuit|mee-nwee
premier|pruh-myay
première|pruh-myehr
deuxième|duh-zyehm
troisième|trwah-zyehm
cinquième|san-kyehm
dernier|dehr-nyay
dernière|dehr-nyehr
près de|preh duh
loin de|lwan duh
à côté de|ah koh-tay duh
en face de|ahn fas duh
contre|kohntr
à gauche|ah gohsh
à droite|ah drwaht
tout droit|too drwah
au-dessus de|oh duh-sü duh
au-dessous de|oh duh-soo duh
au milieu de|oh mee-lyuh duh
autour de|oh-toor duh
là-bas|la-ba
seulement|suhl-mahn
parce que|pars kuh
peut-être|puh-tehtr
surtout|sür-too
comme|kom`.split('\n').map(x=>x.split('|')));
