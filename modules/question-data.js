// Stable conversation intents. Each row gives the same communicative goal at A0, A1, A2 and B1.
// The English column is an intent, not always a literal translation of each register.
const questionRows={
'Identity & greetings':`name|What is your name?|Tu t’appelles comment ?|Comment est-ce que tu t’appelles ?|Comment vous appelez-vous ?|Pourriez-vous me dire comment vous vous appelez ?
origin|Where are you from?|Tu viens d’où ?|D’où viens-tu ?|De quel pays est-ce que vous venez ?|Pourriez-vous me dire de quel pays vous êtes originaire ?
age|How old are you?|Tu as quel âge ?|Quel âge as-tu ?|Quel âge avez-vous ?|Si ce n’est pas indiscret, quel âge avez-vous ?
feeling|How are you?|Ça va ?|Comment vas-tu ?|Comment allez-vous aujourd’hui ?|Comment vous sentez-vous ces derniers temps ?
languages|What languages do you speak?|Tu parles quelles langues ?|Quelles langues parles-tu ?|Quelles langues est-ce que vous parlez ?|Pourriez-vous me dire quelles langues vous parlez ?`,
'Family & people':`siblings|Do you have siblings?|Tu as des frères ou des sœurs ?|Est-ce que tu as des frères ou des sœurs ?|Avez-vous des frères et sœurs ?|Pourriez-vous me dire si vous avez des frères et sœurs ?
children|Do you have children?|Tu as des enfants ?|Est-ce que tu as des enfants ?|Avez-vous des enfants ?|Si ce n’est pas indiscret, avez-vous des enfants ?
parents|Where do your parents live?|Tes parents habitent où ?|Où habitent tes parents ?|Où est-ce que vos parents habitent ?|Pourriez-vous me dire où vivent vos parents ?
who|Who is that person?|C’est qui ?|Qui est cette personne ?|De qui est-ce qu’il s’agit ?|Pourriez-vous me dire de qui il s’agit ?
family-size|How many people are in your family?|Vous êtes combien dans ta famille ?|Combien de personnes y a-t-il dans ta famille ?|Combien êtes-vous dans votre famille ?|Pourriez-vous me dire combien de personnes composent votre famille ?`,
'Dates, days & months':`day|What day is today?|On est quel jour ?|Quel jour sommes-nous aujourd’hui ?|Quel jour de la semaine est-ce aujourd’hui ?|Pourriez-vous me rappeler quel jour de la semaine nous sommes ?
date|What is today’s date?|On est le combien ?|Quelle est la date aujourd’hui ?|Quelle date sommes-nous aujourd’hui ?|Pourriez-vous me confirmer la date d’aujourd’hui ?
month|What month is it?|On est en quel mois ?|En quel mois sommes-nous ?|Dans quel mois sommes-nous ?|Pourriez-vous me rappeler dans quel mois nous sommes ?
birthday|When is your birthday?|Ton anniversaire, c’est quand ?|Quand est ton anniversaire ?|À quelle date fêtez-vous votre anniversaire ?|Pourriez-vous me préciser la date de votre anniversaire ?
appointment-date|What date is the appointment?|Le rendez-vous, c’est quel jour ?|À quelle date est le rendez-vous ?|Pour quelle date le rendez-vous est-il prévu ?|Pourriez-vous me confirmer la date à laquelle le rendez-vous est prévu ?`,
'Time & schedules':`time|What time is it?|Il est quelle heure ?|Quelle heure est-il ?|Est-ce que vous avez l’heure ?|Pourriez-vous me dire quelle heure il est ?
start-time|What time does it start?|Ça commence à quelle heure ?|À quelle heure ça commence ?|À quelle heure est-ce que cela commence ?|Pourriez-vous me préciser à quelle heure cela commence ?
end-time|What time does it finish?|Ça finit quand ?|À quelle heure ça finit ?|À quelle heure est-ce que cela se termine ?|Pourriez-vous m’indiquer à quelle heure cela se termine ?
duration|How long does it take?|Ça prend combien de temps ?|Combien de temps ça prend ?|Combien de temps est-ce que cela prend ?|Pourriez-vous me dire combien de temps il faut prévoir ?
available|Are you available tomorrow?|Tu es libre demain ?|Est-ce que tu es disponible demain ?|Seriez-vous disponible demain ?|Auriez-vous un moment de libre demain ?`,
'Places & directions':`bathroom|Where is the washroom?|Les toilettes, c’est où ?|Où sont les toilettes ?|Où est-ce que se trouvent les toilettes ?|Pourriez-vous m’indiquer où se trouvent les toilettes ?
station|Where is the train station?|La gare, c’est où ?|Où est la gare ?|Où se trouve la gare ?|Pourriez-vous m’indiquer où se trouve la gare ?
far|Is it far from here?|C’est loin ?|Est-ce que c’est loin d’ici ?|Est-ce que cet endroit est loin d’ici ?|Pourriez-vous me dire si cet endroit est loin d’ici ?
way|How do I get to the library?|La bibliothèque, c’est par où ?|Comment je vais à la bibliothèque ?|Comment est-ce que je peux me rendre à la bibliothèque ?|Pourriez-vous m’expliquer comment me rendre à la bibliothèque ?
turn|Do I turn left here?|Je tourne à gauche ici ?|Est-ce que je dois tourner à gauche ici ?|Faut-il tourner à gauche à cet endroit ?|Pourriez-vous me confirmer si je dois tourner à gauche ici ?`,
'Transport & travel':`bus|Which bus goes downtown?|Quel bus va au centre-ville ?|Quel autobus va au centre-ville ?|Quel autobus faut-il prendre pour aller au centre-ville ?|Pourriez-vous m’indiquer quel autobus je dois prendre pour me rendre au centre-ville ?
ticket|Where can I buy a ticket?|Où acheter un billet ?|Où est-ce que je peux acheter un billet ?|Où puis-je acheter un billet ?|Pourriez-vous me dire où je pourrais acheter un billet ?
departure|When does the next train leave?|Le prochain train, c’est quand ?|Quand part le prochain train ?|À quelle heure part le prochain train ?|Pourriez-vous me préciser l’heure de départ du prochain train ?
airport|How do I get to the airport?|L’aéroport, c’est par où ?|Comment aller à l’aéroport ?|Comment puis-je me rendre à l’aéroport ?|Quel serait le moyen le plus simple de me rendre à l’aéroport ?
stop|Does this bus stop here?|Ce bus s’arrête ici ?|Est-ce que cet autobus s’arrête ici ?|Cet autobus fait-il un arrêt ici ?|Pourriez-vous me confirmer que cet autobus fait un arrêt ici ?`,
'Food & restaurants':`menu|Can I see the menu?|Le menu, s’il vous plaît ?|Je peux voir le menu ?|Est-ce que je pourrais voir le menu ?|Serait-il possible de consulter le menu ?
order|What would you like to eat?|Tu veux manger quoi ?|Qu’est-ce que tu veux manger ?|Qu’aimeriez-vous manger ?|Qu’est-ce qui vous ferait plaisir de manger ?
drink|What would you like to drink?|Tu veux boire quoi ?|Qu’est-ce que tu veux boire ?|Que souhaiteriez-vous boire ?|Qu’est-ce que je pourrais vous servir à boire ?
bill|Can I have the bill?|L’addition, s’il vous plaît ?|Je peux avoir l’addition ?|Est-ce que je pourrais avoir l’addition ?|Serait-il possible d’avoir l’addition, s’il vous plaît ?
ingredients|Does this contain milk?|Il y a du lait ?|Est-ce qu’il y a du lait dedans ?|Ce plat contient-il du lait ?|Pourriez-vous me confirmer si ce plat contient du lait ?`,
'Shopping & money':`price|How much does it cost?|C’est combien ?|Combien ça coûte ?|Combien est-ce que cet article coûte ?|Pourriez-vous me préciser le prix de cet article ?
card|Can I pay by card?|Je peux payer par carte ?|Est-ce que je peux payer par carte ?|Acceptez-vous les paiements par carte ?|Serait-il possible de régler par carte ?
size|Do you have a larger size?|Vous avez plus grand ?|Vous avez une taille plus grande ?|Auriez-vous cet article dans une taille plus grande ?|Pourriez-vous vérifier si vous avez ce modèle dans une taille plus grande ?
try|Can I try this on?|Je peux essayer ça ?|Est-ce que je peux essayer ce vêtement ?|Puis-je essayer ce vêtement ?|Serait-il possible d’essayer ce vêtement avant de l’acheter ?
open|Is the store open today?|C’est ouvert aujourd’hui ?|Le magasin est ouvert aujourd’hui ?|Est-ce que le magasin est ouvert aujourd’hui ?|Pourriez-vous me confirmer si le magasin est ouvert aujourd’hui ?`,
'Work & meetings':`job|What do you do for work?|Tu fais quoi comme travail ?|Qu’est-ce que tu fais dans la vie ?|Quelle est votre profession ?|Pourriez-vous me parler de votre activité professionnelle ?
work-place|Where do you work?|Tu travailles où ?|Où travailles-tu ?|Dans quel établissement travaillez-vous ?|Pourriez-vous me dire où vous travaillez actuellement ?
meeting|When is the meeting?|La réunion, c’est quand ?|Quand est la réunion ?|Quand est-ce que la réunion est prévue ?|Pourriez-vous me confirmer quand la réunion aura lieu ?
help-task|Can you help with this task?|Tu m’aides avec ça ?|Tu peux m’aider avec cette tâche ?|Pourriez-vous m’aider à faire cette tâche ?|Auriez-vous la possibilité de m’aider à accomplir cette tâche ?
deadline|When is it due?|C’est pour quand ?|Pour quand est-ce que je dois finir ?|À quelle date faut-il terminer ce travail ?|Pourriez-vous me préciser la date limite pour terminer ce travail ?`,
'Home & daily routine':`wake|What time do you get up?|Tu te lèves quand ?|À quelle heure te lèves-tu ?|À quelle heure est-ce que vous vous levez ?|À quelle heure avez-vous l’habitude de vous lever ?
live|Where do you live?|Tu habites où ?|Où habites-tu ?|Où est-ce que vous habitez ?|Pourriez-vous me dire dans quel quartier vous habitez ?
breakfast|What do you eat for breakfast?|Tu manges quoi le matin ?|Qu’est-ce que tu manges au déjeuner ?|Que prenez-vous au petit-déjeuner ?|Qu’avez-vous l’habitude de prendre au déjeuner ?
home-time|When do you get home?|Tu rentres quand ?|À quelle heure rentres-tu ?|À quelle heure est-ce que vous rentrez chez vous ?|À quelle heure avez-vous l’habitude de rentrer chez vous ?
weekend|What do you do on weekends?|Tu fais quoi le week-end ?|Qu’est-ce que tu fais la fin de semaine ?|Que faites-vous habituellement la fin de semaine ?|Comment avez-vous l’habitude de passer vos fins de semaine ?`,
'School & learning':`understand|Do you understand?|Tu comprends ?|Est-ce que tu comprends ?|Est-ce que vous comprenez ce que je dis ?|Est-ce que mes explications sont suffisamment claires pour vous ?
repeat|Can you repeat that?|Tu peux répéter ?|Est-ce que vous pouvez répéter ?|Pourriez-vous répéter, s’il vous plaît ?|Serait-il possible de répéter ce que vous venez de dire ?
meaning|What does this word mean?|Ça veut dire quoi ?|Qu’est-ce que ce mot veut dire ?|Que signifie ce mot ?|Pourriez-vous m’expliquer ce que signifie ce mot ?
spell|How do you spell it?|Ça s’écrit comment ?|Comment est-ce que ça s’écrit ?|Comment ce mot s’écrit-il ?|Pourriez-vous m’indiquer comment ce mot s’écrit ?
learn|How are you learning French?|Tu apprends le français comment ?|Comment apprends-tu le français ?|Comment est-ce que vous apprenez le français ?|Quelle méthode utilisez-vous pour apprendre le français ?`,
'Weather & seasons':`weather|What is the weather like?|Il fait quel temps ?|Quel temps fait-il ?|Quel temps fait-il aujourd’hui ?|Pourriez-vous me dire quel temps il fait actuellement ?
rain|Is it going to rain?|Il va pleuvoir ?|Est-ce qu’il va pleuvoir ?|Est-ce qu’il va pleuvoir aujourd’hui ?|Est-ce qu’il y a un risque de pluie aujourd’hui ?
cold|Is it cold outside?|Il fait froid dehors ?|Est-ce qu’il fait froid dehors ?|Fait-il froid à l’extérieur ?|Pourriez-vous me dire s’il fait froid à l’extérieur ?
snow|When will it snow?|Il va neiger quand ?|Quand est-ce qu’il va neiger ?|Quand prévoit-on de la neige ?|Pourriez-vous me dire quand il devrait neiger ?
season|What is your favourite season?|Tu aimes quelle saison ?|Quelle est ta saison préférée ?|Quelle saison préférez-vous ?|Parmi les quatre saisons, laquelle préférez-vous ?`,
'Health & appointments':`feel|Are you feeling better?|Ça va mieux ?|Est-ce que tu te sens mieux ?|Vous sentez-vous mieux aujourd’hui ?|Diriez-vous que vous vous sentez mieux aujourd’hui ?
pharmacy|Where is the pharmacy?|La pharmacie, c’est où ?|Où est la pharmacie ?|Où se trouve la pharmacie ?|Pourriez-vous m’indiquer où se trouve la pharmacie la plus proche ?
doctor|Can I see a doctor?|Je peux voir un médecin ?|Est-ce que je peux voir un médecin ?|Est-il possible de consulter un médecin ?|Serait-il possible de prendre rendez-vous avec un médecin ?
appointment|Can I make an appointment?|Un rendez-vous, c’est possible ?|Je peux prendre rendez-vous ?|Pourrais-je prendre rendez-vous ?|Serait-il possible de fixer un rendez-vous ?
cancel|Can I cancel my appointment?|Je peux annuler mon rendez-vous ?|Est-ce que je peux annuler mon rendez-vous ?|Pourrais-je annuler mon rendez-vous ?|Serait-il possible d’annuler le rendez-vous que j’ai pris ?`,
'Phone & technology':`number|What is your phone number?|C’est quoi ton numéro ?|Quel est ton numéro de téléphone ?|Quel est votre numéro de téléphone ?|Pourriez-vous me communiquer votre numéro de téléphone ?
email|What is your email address?|C’est quoi ton courriel ?|Quelle est ton adresse courriel ?|Quelle est votre adresse courriel ?|Pourriez-vous me transmettre votre adresse courriel ?
wifi|Is there Wi-Fi?|Il y a du Wi-Fi ?|Est-ce qu’il y a du Wi-Fi ici ?|Disposez-vous d’une connexion Wi-Fi ?|Pourriez-vous me dire si je peux accéder au Wi-Fi ici ?
call|Can I call you later?|Je peux t’appeler plus tard ?|Est-ce que je peux t’appeler plus tard ?|Pourrais-je vous appeler plus tard ?|Serait-il possible de vous rappeler un peu plus tard ?
send|Can you send me the file?|Tu peux m’envoyer le fichier ?|Est-ce que tu peux m’envoyer le fichier ?|Pourriez-vous m’envoyer le fichier ?|Auriez-vous la possibilité de me transmettre le fichier ?`,
'Friends & leisure':`hobby|What do you like doing?|Tu aimes faire quoi ?|Qu’est-ce que tu aimes faire ?|Qu’aimez-vous faire pendant votre temps libre ?|Quelles activités aimez-vous pratiquer pendant votre temps libre ?
coffee|Would you like a coffee?|Tu veux un café ?|Est-ce que tu veux prendre un café ?|Est-ce que vous aimeriez prendre un café ?|Cela vous dirait-il de prendre un café ?
movie|Do you want to see a movie?|Tu veux voir un film ?|Est-ce que tu veux aller voir un film ?|Aimeriez-vous aller voir un film ?|Cela vous tenterait-il d’aller voir un film ?
meet|Where shall we meet?|On se voit où ?|Où est-ce qu’on se retrouve ?|Où devrions-nous nous retrouver ?|À quel endroit souhaiteriez-vous que nous nous retrouvions ?
plans|Do you have plans for tonight?|Tu fais quoi ce soir ?|Est-ce que tu as des projets pour ce soir ?|Avez-vous quelque chose de prévu ce soir ?|Avez-vous déjà prévu quelque chose pour ce soir ?`,
'Help & services':`help|Can you help me?|Tu peux m’aider ?|Est-ce que vous pouvez m’aider ?|Pourriez-vous m’aider ?|Serait-il possible de me donner un coup de main ?
slowly|Can you speak more slowly?|Tu peux parler plus lentement ?|Est-ce que vous pouvez parler plus lentement ?|Pourriez-vous parler un peu moins vite ?|Serait-il possible de parler un peu plus lentement ?
information|Where can I get information?|Les renseignements, c’est où ?|Où est-ce que je peux avoir des renseignements ?|Où puis-je obtenir des renseignements ?|Pourriez-vous m’indiquer où je pourrais obtenir des renseignements ?
permission|May I sit here?|Je peux m’asseoir ici ?|Est-ce que je peux m’asseoir ici ?|Puis-je m’asseoir ici ?|Est-ce que cela vous dérangerait si je m’asseyais ici ?
problem|What is the problem?|C’est quoi le problème ?|Quel est le problème ?|Quel problème est-ce que vous rencontrez ?|Pourriez-vous m’expliquer quel problème vous rencontrez ?`
};
export const QUESTION_LEVELS=['A0','A1','A2','B1'];
export const QUESTION_INTENTS=Object.entries(questionRows).flatMap(([topic,raw])=>raw.split('\n').map(row=>{const [id,en,...forms]=row.split('|');return {id,topic,en,forms:Object.fromEntries(QUESTION_LEVELS.map((level,i)=>[level,forms[i]]))}}));
