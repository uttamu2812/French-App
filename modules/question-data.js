import {EVERYDAY_QA} from './everyday-qa-data.js';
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
// Curated same-intent style triples. Prefer vous for direct address;
// retain je/on/il and noun subjects where the communicative intent requires them.
// These are not generated by mechanically replacing tu: verbs, reflexives, possessives
// and inversion are conjugated and checked independently.
const questionStyles=`name|Vous vous appelez comment ?|Comment est-ce que vous vous appelez ?|Comment vous appelez-vous ?
origin|Vous venez d’où ?|D’où est-ce que vous venez ?|D’où venez-vous ?
age|Vous avez quel âge ?|Quel âge est-ce que vous avez ?|Quel âge avez-vous ?
feeling|Comment vous allez ?|Comment est-ce que vous allez ?|Comment allez-vous ?
languages|Vous parlez quelles langues ?|Quelles langues est-ce que vous parlez ?|Quelles langues parlez-vous ?
siblings|Vous avez des frères et sœurs ?|Est-ce que vous avez des frères et sœurs ?|Avez-vous des frères et sœurs ?
children|Vous avez des enfants ?|Est-ce que vous avez des enfants ?|Avez-vous des enfants ?
parents|Vos parents habitent où ?|Où est-ce que vos parents habitent ?|Où vos parents habitent-ils ?
who|C’est qui ?|Qui est-ce que c’est ?|Qui est-ce ?
family-size|Vous êtes combien dans votre famille ?|Combien est-ce que vous êtes dans votre famille ?|Combien êtes-vous dans votre famille ?
day|On est quel jour ?|Quel jour est-ce qu’on est ?|Quel jour sommes-nous ?
date|On est le combien ?|Quel jour du mois est-ce qu’on est ?|Quelle date sommes-nous aujourd’hui ?
month|On est en quel mois ?|En quel mois est-ce qu’on est ?|En quel mois sommes-nous ?
birthday|Vous fêtez votre anniversaire quand ?|Quand est-ce que vous fêtez votre anniversaire ?|Quand fêtez-vous votre anniversaire ?
appointment-date|Le rendez-vous est prévu pour quelle date ?|Pour quelle date est-ce que le rendez-vous est prévu ?|Pour quelle date le rendez-vous est-il prévu ?
time|Il est quelle heure ?|Quelle heure est-ce qu’il est ?|Quelle heure est-il ?
start-time|Ça commence à quelle heure ?|À quelle heure est-ce que ça commence ?|À quelle heure cela commence-t-il ?
end-time|Ça finit à quelle heure ?|À quelle heure est-ce que ça finit ?|À quelle heure cela finit-il ?
duration|Ça prend combien de temps ?|Combien de temps est-ce que ça prend ?|Combien de temps cela prend-il ?
available|Vous êtes disponible demain ?|Est-ce que vous êtes disponible demain ?|Êtes-vous disponible demain ?
bathroom|Les toilettes sont où ?|Où est-ce que se trouvent les toilettes ?|Où sont les toilettes ?
station|La gare est où ?|Où est-ce que se trouve la gare ?|Où se trouve la gare ?
far|C’est loin d’ici ?|Est-ce que c’est loin d’ici ?|Est-ce loin d’ici ?
way|Je peux me rendre à la bibliothèque comment ?|Comment est-ce que je peux me rendre à la bibliothèque ?|Comment puis-je me rendre à la bibliothèque ?
turn|Je dois tourner à gauche ici ?|Est-ce que je dois tourner à gauche ici ?|Dois-je tourner à gauche ici ?
bus|On prend quel autobus pour aller au centre-ville ?|Quel autobus est-ce qu’on prend pour aller au centre-ville ?|Quel autobus doit-on prendre pour aller au centre-ville ?
ticket|Je peux acheter un billet où ?|Où est-ce que je peux acheter un billet ?|Où puis-je acheter un billet ?
departure|Le prochain train part quand ?|Quand est-ce que le prochain train part ?|Quand le prochain train part-il ?
airport|Je peux aller à l’aéroport comment ?|Comment est-ce que je peux aller à l’aéroport ?|Comment puis-je aller à l’aéroport ?
stop|Cet autobus s’arrête ici ?|Est-ce que cet autobus s’arrête ici ?|Cet autobus s’arrête-t-il ici ?
menu|Je peux voir le menu ?|Est-ce que je peux voir le menu ?|Puis-je voir le menu ?
order|Vous aimeriez manger quoi ?|Qu’est-ce que vous aimeriez manger ?|Qu’aimeriez-vous manger ?
drink|Vous aimeriez boire quoi ?|Qu’est-ce que vous aimeriez boire ?|Qu’aimeriez-vous boire ?
bill|Je peux avoir l’addition ?|Est-ce que je peux avoir l’addition ?|Puis-je avoir l’addition ?
ingredients|Ce plat contient du lait ?|Est-ce que ce plat contient du lait ?|Ce plat contient-il du lait ?
price|Ça coûte combien ?|Combien est-ce que ça coûte ?|Combien cela coûte-t-il ?
card|Je peux payer par carte ?|Est-ce que je peux payer par carte ?|Puis-je payer par carte ?
size|Vous avez une taille plus grande ?|Est-ce que vous avez une taille plus grande ?|Avez-vous une taille plus grande ?
try|Je peux essayer ce vêtement ?|Est-ce que je peux essayer ce vêtement ?|Puis-je essayer ce vêtement ?
open|Le magasin est ouvert aujourd’hui ?|Est-ce que le magasin est ouvert aujourd’hui ?|Le magasin est-il ouvert aujourd’hui ?
job|Vous faites quoi comme travail ?|Qu’est-ce que vous faites comme travail ?|Que faites-vous comme travail ?
work-place|Vous travaillez où ?|Où est-ce que vous travaillez ?|Où travaillez-vous ?
meeting|La réunion est prévue pour quand ?|Pour quand est-ce que la réunion est prévue ?|Pour quand la réunion est-elle prévue ?
help-task|Vous pouvez m’aider avec cette tâche ?|Est-ce que vous pouvez m’aider avec cette tâche ?|Pouvez-vous m’aider avec cette tâche ?
deadline|Je dois terminer ce travail pour quand ?|Pour quand est-ce que je dois terminer ce travail ?|Pour quand dois-je terminer ce travail ?
wake|Vous vous levez à quelle heure ?|À quelle heure est-ce que vous vous levez ?|À quelle heure vous levez-vous ?
live|Vous habitez où ?|Où est-ce que vous habitez ?|Où habitez-vous ?
breakfast|Vous mangez quoi au déjeuner ?|Qu’est-ce que vous mangez au déjeuner ?|Que mangez-vous au déjeuner ?
home-time|Vous rentrez chez vous quand ?|Quand est-ce que vous rentrez chez vous ?|Quand rentrez-vous chez vous ?
weekend|Vous faites quoi la fin de semaine ?|Qu’est-ce que vous faites la fin de semaine ?|Que faites-vous la fin de semaine ?
understand|Vous comprenez ?|Est-ce que vous comprenez ?|Comprenez-vous ?
repeat|Vous pouvez répéter ?|Est-ce que vous pouvez répéter ?|Pouvez-vous répéter ?
meaning|Ce mot veut dire quoi ?|Qu’est-ce que ce mot veut dire ?|Que veut dire ce mot ?
spell|Ce mot s’écrit comment ?|Comment est-ce que ce mot s’écrit ?|Comment ce mot s’écrit-il ?
learn|Vous apprenez le français comment ?|Comment est-ce que vous apprenez le français ?|Comment apprenez-vous le français ?
weather|Il fait quel temps ?|Quel temps est-ce qu’il fait ?|Quel temps fait-il ?
rain|Il va pleuvoir ?|Est-ce qu’il va pleuvoir ?|Va-t-il pleuvoir ?
cold|Il fait froid dehors ?|Est-ce qu’il fait froid dehors ?|Fait-il froid dehors ?
snow|Il va neiger quand ?|Quand est-ce qu’il va neiger ?|Quand va-t-il neiger ?
season|Vous préférez quelle saison ?|Quelle saison est-ce que vous préférez ?|Quelle saison préférez-vous ?
feel|Vous vous sentez mieux ?|Est-ce que vous vous sentez mieux ?|Vous sentez-vous mieux ?
pharmacy|La pharmacie est où ?|Où est-ce que se trouve la pharmacie ?|Où se trouve la pharmacie ?
doctor|Je peux voir un médecin ?|Est-ce que je peux voir un médecin ?|Puis-je voir un médecin ?
appointment|Je peux prendre rendez-vous ?|Est-ce que je peux prendre rendez-vous ?|Puis-je prendre rendez-vous ?
cancel|Je peux annuler mon rendez-vous ?|Est-ce que je peux annuler mon rendez-vous ?|Puis-je annuler mon rendez-vous ?
number|Vous utilisez quel numéro de téléphone ?|Quel numéro de téléphone est-ce que vous utilisez ?|Quel numéro de téléphone utilisez-vous ?
email|Vous utilisez quelle adresse courriel ?|Quelle adresse courriel est-ce que vous utilisez ?|Quelle adresse courriel utilisez-vous ?
wifi|Il y a du Wi-Fi ici ?|Est-ce qu’il y a du Wi-Fi ici ?|Y a-t-il du Wi-Fi ici ?
call|Je peux vous appeler plus tard ?|Est-ce que je peux vous appeler plus tard ?|Puis-je vous appeler plus tard ?
send|Vous pouvez m’envoyer le fichier ?|Est-ce que vous pouvez m’envoyer le fichier ?|Pouvez-vous m’envoyer le fichier ?
hobby|Vous aimez faire quoi ?|Qu’est-ce que vous aimez faire ?|Qu’aimez-vous faire ?
coffee|Vous aimeriez prendre un café ?|Est-ce que vous aimeriez prendre un café ?|Aimeriez-vous prendre un café ?
movie|Vous voulez aller voir un film ?|Est-ce que vous voulez aller voir un film ?|Voulez-vous aller voir un film ?
meet|On se retrouve où ?|Où est-ce qu’on se retrouve ?|Où nous retrouvons-nous ?
plans|Vous avez des projets pour ce soir ?|Est-ce que vous avez des projets pour ce soir ?|Avez-vous des projets pour ce soir ?
help|Vous pouvez m’aider ?|Est-ce que vous pouvez m’aider ?|Pouvez-vous m’aider ?
slowly|Vous pouvez parler plus lentement ?|Est-ce que vous pouvez parler plus lentement ?|Pouvez-vous parler plus lentement ?
information|Je peux obtenir des renseignements où ?|Où est-ce que je peux obtenir des renseignements ?|Où puis-je obtenir des renseignements ?
permission|Je peux m’asseoir ici ?|Est-ce que je peux m’asseoir ici ?|Puis-je m’asseoir ici ?
problem|Vous rencontrez quel problème ?|Quel problème est-ce que vous rencontrez ?|Quel problème rencontrez-vous ?`;
export const QUESTION_LEVELS=['A0','A1','A2','B1'];
export const QUESTION_STYLES=[['spoken','Everyday speech'],['standard','Est-ce que'],['inversion','Inversion']];
const questionStyleMap=Object.fromEntries(questionStyles.split('\n').map(row=>{const [id,...styles]=row.split('|');return [id,Object.fromEntries(QUESTION_STYLES.map(([key],i)=>[key,styles[i]]))]}));
export const QUESTION_INTENTS=Object.entries(questionRows).flatMap(([topic,raw])=>raw.split('\n').map(row=>{
 const [id,en,...original]=row.split('|'),styles=questionStyleMap[id];
 const legacyForms=Object.fromEntries(QUESTION_LEVELS.map((level,i)=>[level,original[i]]));
 return {id,topic,en,styles,legacyForms,forms:{A0:styles.spoken,A1:styles.standard,A2:styles.inversion,B1:legacyForms.B1}};
}));

// One additional practical intent per topic, including why and who questions.
const questionExtra=`Identity & greetings|reason-canada|Why are you in Canada?|Pourquoi vous êtes au Canada ?|Pourquoi est-ce que vous êtes au Canada ?|Pourquoi êtes-vous au Canada ?|Pourriez-vous me dire pour quelle raison vous êtes au Canada ?
Family & people|live-with|Who do you live with?|Vous habitez avec qui ?|Avec qui est-ce que vous habitez ?|Avec qui habitez-vous ?|Pourriez-vous me dire avec qui vous habitez ?
Dates, days & months|return-date|When will you be back?|Vous allez revenir quand ?|Quand est-ce que vous allez revenir ?|Quand allez-vous revenir ?|Pourriez-vous me préciser la date de votre retour ?
Time & schedules|time-left|How much time do you have?|Vous avez combien de temps ?|Combien de temps est-ce que vous avez ?|Combien de temps avez-vous ?|Pourriez-vous me préciser de combien de temps vous disposez ?
Places & directions|go-place|Where are you going?|Vous allez où ?|Où est-ce que vous allez ?|Où allez-vous ?|Pourriez-vous me dire où vous vous rendez ?
Transport & travel|travel-how|How do you get to work?|Vous allez au travail comment ?|Comment est-ce que vous allez au travail ?|Comment allez-vous au travail ?|Quel moyen de transport utilisez-vous pour vous rendre au travail ?
Food & restaurants|food-why|Why do you like this dish?|Pourquoi vous aimez ce plat ?|Pourquoi est-ce que vous aimez ce plat ?|Pourquoi aimez-vous ce plat ?|Qu’est-ce qui vous plaît dans ce plat ?
Shopping & money|buy-what|What are you looking for?|Vous cherchez quoi ?|Qu’est-ce que vous cherchez ?|Que cherchez-vous ?|Pourriez-vous me préciser ce que vous recherchez ?
Work & meetings|work-who|Who do you work with?|Vous travaillez avec qui ?|Avec qui est-ce que vous travaillez ?|Avec qui travaillez-vous ?|Pourriez-vous me dire avec qui vous travaillez ?
Home & daily routine|morning-why|Why do you get up early?|Pourquoi vous vous levez tôt ?|Pourquoi est-ce que vous vous levez tôt ?|Pourquoi vous levez-vous tôt ?|Pour quelle raison avez-vous l’habitude de vous lever tôt ?
School & learning|learn-why|Why are you learning French?|Pourquoi vous apprenez le français ?|Pourquoi est-ce que vous apprenez le français ?|Pourquoi apprenez-vous le français ?|Qu’est-ce qui vous motive à apprendre le français ?
Weather & seasons|weather-why|Why do you prefer summer?|Pourquoi vous préférez l’été ?|Pourquoi est-ce que vous préférez l’été ?|Pourquoi préférez-vous l’été ?|Pour quelle raison préférez-vous l’été aux autres saisons ?
Health & appointments|pain-where|Where does it hurt?|Vous avez mal où ?|Où est-ce que vous avez mal ?|Où avez-vous mal ?|Pourriez-vous me préciser où vous avez mal ?
Phone & technology|call-who|Who are you calling?|Vous appelez qui ?|Qui est-ce que vous appelez ?|Qui appelez-vous ?|Pourriez-vous me dire qui vous appelez ?
Friends & leisure|meet-when|When would you like to meet?|Vous voudriez qu’on se retrouve quand ?|Quand est-ce que vous voudriez qu’on se retrouve ?|Quand voudriez-vous qu’on se retrouve ?|À quel moment souhaiteriez-vous que nous nous retrouvions ?
Help & services|need-why|Why do you need help?|Pourquoi vous avez besoin d’aide ?|Pourquoi est-ce que vous avez besoin d’aide ?|Pourquoi avez-vous besoin d’aide ?|Pour quelle raison avez-vous besoin d’aide ?`;
for(const line of questionExtra.split('\n')){
 const [topic,id,en,spoken,standard,inversion,B1]=line.split('|');
 QUESTION_INTENTS.push({id,topic,en,styles:{spoken,standard,inversion},legacyForms:null,forms:{A0:spoken,A1:standard,A2:inversion,B1}});
}

// V16.9: four additional curated intents for each of the 16 original topics.
// All existing identifiers and forms are retained.
const questionMore=`Identity & greetings|introduce|Could you introduce yourself?|Vous pouvez vous présenter ?|Est-ce que vous pouvez vous présenter ?|Pouvez-vous vous présenter ?|Pourriez-vous vous présenter en quelques mots ?
Identity & greetings|new-here|Are you new here?|Vous êtes nouveau ici ?|Est-ce que vous êtes nouveau ici ?|Êtes-vous nouveau ici ?|Pourriez-vous me dire si vous venez d’arriver ici ?
Identity & greetings|canada-since|How long have you lived in Canada?|Vous habitez au Canada depuis combien de temps ?|Depuis combien de temps est-ce que vous habitez au Canada ?|Depuis combien de temps habitez-vous au Canada ?|Pourriez-vous me dire depuis quand vous habitez au Canada ?
Identity & greetings|french-speak|Do you speak French?|Vous parlez français ?|Est-ce que vous parlez français ?|Parlez-vous français ?|Pourriez-vous me dire si vous parlez français ?
Family & people|family-visit|How often do you visit your family?|Vous rendez visite à votre famille à quelle fréquence ?|À quelle fréquence est-ce que vous rendez visite à votre famille ?|À quelle fréquence rendez-vous visite à votre famille ?|Pourriez-vous me dire à quelle fréquence vous voyez votre famille ?
Family & people|spouse|Are you married?|Vous êtes marié ?|Est-ce que vous êtes marié ?|Êtes-vous marié ?|Pourriez-vous me dire si vous êtes marié ?
Family & people|child-age|How old is your child?|Votre enfant a quel âge ?|Quel âge est-ce que votre enfant a ?|Quel âge votre enfant a-t-il ?|Pourriez-vous me préciser l’âge de votre enfant ?
Family & people|family-for|Who is this gift for?|C’est pour qui, ce cadeau ?|Pour qui est-ce que ce cadeau est prévu ?|Pour qui ce cadeau est-il prévu ?|Pourriez-vous me dire à qui ce cadeau est destiné ?
Dates, days & months|date-tomorrow|What is tomorrow’s date?|Demain, on sera le combien ?|Quel jour du mois est-ce qu’on sera demain ?|Quel jour du mois serons-nous demain ?|Pourriez-vous me confirmer la date de demain ?
Dates, days & months|date-holiday|When is the holiday?|Le jour férié tombe quand ?|Quand est-ce que le jour férié tombe ?|Quand le jour férié tombe-t-il ?|Pourriez-vous me préciser la date du jour férié ?
Dates, days & months|date-until|Until when will you be here?|Vous restez ici jusqu’à quand ?|Jusqu’à quand est-ce que vous restez ici ?|Jusqu’à quand restez-vous ici ?|Pourriez-vous me préciser jusqu’à quelle date vous restez ici ?
Dates, days & months|date-next|Which date suits you?|Vous préférez quelle date ?|Quelle date est-ce que vous préférez ?|Quelle date préférez-vous ?|Pourriez-vous m’indiquer la date qui vous convient le mieux ?
Time & schedules|time-late|Are you running late?|Vous êtes en retard ?|Est-ce que vous êtes en retard ?|Êtes-vous en retard ?|Pourriez-vous me dire si vous êtes en retard ?
Time & schedules|time-leave|What time do you have to leave?|Vous devez partir à quelle heure ?|À quelle heure est-ce que vous devez partir ?|À quelle heure devez-vous partir ?|Pourriez-vous me préciser à quelle heure vous devez partir ?
Time & schedules|time-often|How often does it happen?|Ça arrive à quelle fréquence ?|À quelle fréquence est-ce que ça arrive ?|À quelle fréquence cela arrive-t-il ?|Pourriez-vous me dire à quelle fréquence cela se produit ?
Time & schedules|time-move|Could we change the time?|On pourrait changer l’heure ?|Est-ce qu’on pourrait changer l’heure ?|Pourrions-nous changer l’heure ?|Serait-il possible de changer l’heure prévue ?
Places & directions|place-near|Is there a pharmacy nearby?|Il y a une pharmacie près d’ici ?|Est-ce qu’il y a une pharmacie près d’ici ?|Y a-t-il une pharmacie près d’ici ?|Pourriez-vous me dire s’il y a une pharmacie près d’ici ?
Places & directions|place-walk|Can I walk there?|Je peux y aller à pied ?|Est-ce que je peux y aller à pied ?|Puis-je y aller à pied ?|Serait-il possible de m’y rendre à pied ?
Places & directions|place-map|Could you show me on the map?|Vous pouvez me montrer sur la carte ?|Est-ce que vous pouvez me montrer sur la carte ?|Pouvez-vous me montrer sur la carte ?|Pourriez-vous me montrer où c’est sur la carte ?
Places & directions|place-right|Is it on the right?|C’est à droite ?|Est-ce que c’est à droite ?|Est-ce à droite ?|Pourriez-vous me confirmer si c’est à droite ?
Transport & travel|transport-transfer|Do I need to transfer?|Je dois changer d’autobus ?|Est-ce que je dois changer d’autobus ?|Dois-je changer d’autobus ?|Pourriez-vous me dire si je dois changer d’autobus ?
Transport & travel|transport-fare|How much is the fare?|Le trajet coûte combien ?|Combien est-ce que le trajet coûte ?|Combien le trajet coûte-t-il ?|Pourriez-vous me préciser le prix du trajet ?
Transport & travel|transport-arrive|When will we arrive?|On va arriver quand ?|Quand est-ce qu’on va arriver ?|Quand allons-nous arriver ?|Pourriez-vous me préciser notre heure d’arrivée ?
Transport & travel|transport-luggage|Can I take this bag?|Je peux prendre ce sac ?|Est-ce que je peux prendre ce sac ?|Puis-je prendre ce sac ?|Pourriez-vous me dire si je peux emporter ce sac ?
Food & restaurants|food-recommend|What do you recommend?|Vous recommandez quoi ?|Qu’est-ce que vous recommandez ?|Que recommandez-vous ?|Quel plat me conseilleriez-vous ?
Food & restaurants|food-vegetarian|Do you have a vegetarian dish?|Vous avez un plat végétarien ?|Est-ce que vous avez un plat végétarien ?|Avez-vous un plat végétarien ?|Pourriez-vous me dire si vous proposez un plat végétarien ?
Food & restaurants|food-water|Could I have some water?|Je pourrais avoir de l’eau ?|Est-ce que je pourrais avoir de l’eau ?|Pourrais-je avoir de l’eau ?|Serait-il possible d’avoir un verre d’eau ?
Food & restaurants|food-spicy|Is this dish spicy?|Ce plat est épicé ?|Est-ce que ce plat est épicé ?|Ce plat est-il épicé ?|Pourriez-vous me dire si ce plat est épicé ?
Shopping & money|shop-discount|Is there a discount?|Il y a une réduction ?|Est-ce qu’il y a une réduction ?|Y a-t-il une réduction ?|Pourriez-vous me dire si une réduction est possible ?
Shopping & money|shop-return|Can I return this?|Je peux retourner cet article ?|Est-ce que je peux retourner cet article ?|Puis-je retourner cet article ?|Pourriez-vous me préciser si je peux retourner cet article ?
Shopping & money|shop-color|What other colours do you have?|Vous avez quelles autres couleurs ?|Quelles autres couleurs est-ce que vous avez ?|Quelles autres couleurs avez-vous ?|Pourriez-vous me dire quelles autres couleurs sont disponibles ?
Shopping & money|shop-receipt|Could I have a receipt?|Je pourrais avoir un reçu ?|Est-ce que je pourrais avoir un reçu ?|Pourrais-je avoir un reçu ?|Serait-il possible d’obtenir un reçu ?
Work & meetings|work-opinion|What do you think of this project?|Vous pensez quoi de ce projet ?|Qu’est-ce que vous pensez de ce projet ?|Que pensez-vous de ce projet ?|Pourriez-vous me donner votre avis sur ce projet ?
Work & meetings|work-happened|What happened yesterday?|Il s’est passé quoi hier ?|Qu’est-ce qui s’est passé hier ?|Que s’est-il passé hier ?|Pourriez-vous m’expliquer ce qui s’est passé hier ?
Work & meetings|work-explain|Could you explain this step?|Vous pouvez m’expliquer cette étape ?|Est-ce que vous pouvez m’expliquer cette étape ?|Pouvez-vous m’expliquer cette étape ?|Pourriez-vous m’expliquer cette étape plus en détail ?
Work & meetings|work-finish|Have you finished your work?|Vous avez terminé votre travail ?|Est-ce que vous avez terminé votre travail ?|Avez-vous terminé votre travail ?|Pourriez-vous me confirmer si vous avez terminé votre travail ?
Home & daily routine|home-cook|Who cooks at your home?|C’est qui qui cuisine chez vous ?|Qui est-ce qui cuisine chez vous ?|Qui cuisine chez vous ?|Pourriez-vous me dire qui cuisine chez vous ?
Home & daily routine|home-evening|What do you do in the evening?|Vous faites quoi le soir ?|Qu’est-ce que vous faites le soir ?|Que faites-vous le soir ?|Pourriez-vous me dire ce que vous faites habituellement le soir ?
Home & daily routine|home-exercise|How often do you exercise?|Vous faites du sport à quelle fréquence ?|À quelle fréquence est-ce que vous faites du sport ?|À quelle fréquence faites-vous du sport ?|Pourriez-vous me dire à quelle fréquence vous pratiquez une activité physique ?
Home & daily routine|home-tomorrow|What will you do tomorrow?|Vous allez faire quoi demain ?|Qu’est-ce que vous allez faire demain ?|Qu’allez-vous faire demain ?|Pourriez-vous me dire ce que vous comptez faire demain ?
School & learning|school-slow|Could you give an example?|Vous pouvez donner un exemple ?|Est-ce que vous pouvez donner un exemple ?|Pouvez-vous donner un exemple ?|Pourriez-vous me donner un exemple concret ?
School & learning|school-homework|What is the homework?|On doit faire quoi comme devoir ?|Qu’est-ce qu’on doit faire comme devoir ?|Que devons-nous faire comme devoir ?|Pourriez-vous nous préciser ce que nous devons faire comme devoir ?
School & learning|school-difficulty|Which part is difficult for you?|Vous trouvez quelle partie difficile ?|Quelle partie est-ce que vous trouvez difficile ?|Quelle partie trouvez-vous difficile ?|Pourriez-vous me préciser quelle partie vous pose problème ?
School & learning|school-correction|Can you correct my sentence?|Vous pouvez corriger ma phrase ?|Est-ce que vous pouvez corriger ma phrase ?|Pouvez-vous corriger ma phrase ?|Pourriez-vous vérifier et corriger ma phrase ?
Weather & seasons|weather-tomorrow|Will it be nice tomorrow?|Il va faire beau demain ?|Est-ce qu’il va faire beau demain ?|Va-t-il faire beau demain ?|Pourriez-vous me dire quel temps il fera demain ?
Weather & seasons|weather-temperature|What is the temperature?|Il fait combien de degrés ?|Combien de degrés est-ce qu’il fait ?|Combien de degrés fait-il ?|Pourriez-vous me préciser la température actuelle ?
Weather & seasons|weather-wind|Is it windy today?|Il y a du vent aujourd’hui ?|Est-ce qu’il y a du vent aujourd’hui ?|Y a-t-il du vent aujourd’hui ?|Pourriez-vous me dire s’il y aura du vent aujourd’hui ?
Weather & seasons|weather-coat|Do I need a coat?|J’ai besoin d’un manteau ?|Est-ce que j’ai besoin d’un manteau ?|Ai-je besoin d’un manteau ?|Pensez-vous que j’ai besoin d’un manteau ?
Health & appointments|health-since|How long have you felt this way?|Vous vous sentez comme ça depuis quand ?|Depuis quand est-ce que vous vous sentez comme ça ?|Depuis quand vous sentez-vous comme ça ?|Pourriez-vous me préciser depuis quand vous vous sentez ainsi ?
Health & appointments|health-card|Do you have your health card?|Vous avez votre carte santé ?|Est-ce que vous avez votre carte santé ?|Avez-vous votre carte santé ?|Pourriez-vous me confirmer si vous avez votre carte santé ?
Health & appointments|health-wait|How long should I wait?|Je dois attendre combien de temps ?|Combien de temps est-ce que je dois attendre ?|Combien de temps dois-je attendre ?|Pourriez-vous me préciser le temps d’attente ?
Health & appointments|health-reschedule|Could I change my appointment?|Je pourrais déplacer mon rendez-vous ?|Est-ce que je pourrais déplacer mon rendez-vous ?|Pourrais-je déplacer mon rendez-vous ?|Serait-il possible de déplacer mon rendez-vous ?
Phone & technology|tech-password|What is the password?|C’est quoi le mot de passe ?|Quel mot de passe est-ce qu’on doit utiliser ?|Quel mot de passe doit-on utiliser ?|Pourriez-vous me communiquer le mot de passe ?
Phone & technology|tech-hear|Can you hear me?|Vous m’entendez ?|Est-ce que vous m’entendez ?|M’entendez-vous ?|Pourriez-vous me confirmer si vous m’entendez ?
Phone & technology|tech-connect|How do I connect?|Je me connecte comment ?|Comment est-ce que je me connecte ?|Comment puis-je me connecter ?|Pourriez-vous m’expliquer comment me connecter ?
Phone & technology|tech-broken|What is not working?|C’est quoi qui ne marche pas ?|Qu’est-ce qui ne marche pas ?|Qu’est-ce qui ne fonctionne pas ?|Pourriez-vous me préciser ce qui ne fonctionne pas ?
Friends & leisure|leisure-music|What kind of music do you like?|Vous aimez quel genre de musique ?|Quel genre de musique est-ce que vous aimez ?|Quel genre de musique aimez-vous ?|Pourriez-vous me parler du genre de musique que vous aimez ?
Friends & leisure|leisure-last|What did you do last weekend?|Vous avez fait quoi la fin de semaine dernière ?|Qu’est-ce que vous avez fait la fin de semaine dernière ?|Qu’avez-vous fait la fin de semaine dernière ?|Pourriez-vous me raconter ce que vous avez fait la fin de semaine dernière ?
Friends & leisure|leisure-together|Would you like to come with us?|Vous aimeriez venir avec nous ?|Est-ce que vous aimeriez venir avec nous ?|Aimeriez-vous venir avec nous ?|Cela vous intéresserait-il de venir avec nous ?
Friends & leisure|leisure-time|Do you have free time?|Vous avez du temps libre ?|Est-ce que vous avez du temps libre ?|Avez-vous du temps libre ?|Pourriez-vous me dire si vous avez du temps libre ?
Help & services|service-open|What time do you open?|Vous ouvrez à quelle heure ?|À quelle heure est-ce que vous ouvrez ?|À quelle heure ouvrez-vous ?|Pourriez-vous me préciser votre heure d’ouverture ?
Help & services|service-form|Can you show me how to fill out the form?|Vous pouvez me montrer comment remplir le formulaire ?|Est-ce que vous pouvez me montrer comment remplir le formulaire ?|Pouvez-vous me montrer comment remplir le formulaire ?|Pourriez-vous m’indiquer comment remplir ce formulaire ?
Help & services|service-documents|Which documents do I need?|J’ai besoin de quels documents ?|De quels documents est-ce que j’ai besoin ?|De quels documents ai-je besoin ?|Pourriez-vous me préciser les documents dont j’ai besoin ?
Help & services|service-possible|Would it be possible to speak to someone?|Ce serait possible de parler à quelqu’un ?|Est-ce que ce serait possible de parler à quelqu’un ?|Serait-ce possible de parler à quelqu’un ?|Pourriez-vous me dire s’il serait possible de parler à quelqu’un ?`;
for(const line of questionMore.split('\n')){
 const [topic,id,en,spoken,standard,inversion,B1]=line.split('|');
 QUESTION_INTENTS.push({id,topic,en,styles:{spoken,standard,inversion},legacyForms:null,forms:{A0:spoken,A1:standard,A2:inversion,B1}});
}

// V17.7: original situations missing from the existing everyday bank.
const curriculumQuestionsRaw=`Home & daily routine|housing-share|Do you share an apartment?|Vous partagez un appartement ?|Est-ce que vous partagez un appartement ?|Partagez-vous un appartement ?|Pourriez-vous me dire si vous partagez un appartement ?
Home & daily routine|housing-rent|How much rent do you pay?|Vous payez combien de loyer ?|Combien est-ce que vous payez de loyer ?|Combien payez-vous de loyer ?|Pourriez-vous me dire combien vous payez de loyer ?
Home & daily routine|housing-furniture|Is your room furnished?|Votre chambre est meublée ?|Est-ce que votre chambre est meublée ?|Votre chambre est-elle meublée ?|Pourriez-vous me dire si votre chambre est meublée ?
School & learning|study-year|What year are you in?|Vous êtes en quelle année ?|En quelle année est-ce que vous êtes ?|En quelle année êtes-vous ?|Pourriez-vous me préciser en quelle année vous êtes ?
Food & restaurants|recipe-quantity|How many carrots are you adding?|Vous ajoutez combien de carottes ?|Combien de carottes est-ce que vous ajoutez ?|Combien de carottes ajoutez-vous ?|Pourriez-vous me dire combien de carottes vous ajoutez ?
Food & restaurants|recipe-time|How long do you cook the soup?|Vous faites cuire la soupe combien de temps ?|Combien de temps est-ce que vous faites cuire la soupe ?|Combien de temps faites-vous cuire la soupe ?|Pourriez-vous me préciser combien de temps vous faites cuire la soupe ?
Transport & travel|travel-return-ticket|Do you want a round-trip ticket?|Vous voulez un billet aller-retour ?|Est-ce que vous voulez un billet aller-retour ?|Voulez-vous un billet aller-retour ?|Pourriez-vous me confirmer si vous voulez un billet aller-retour ?
Transport & travel|travel-platform|Which platform does the train leave from?|Le train part de quel quai ?|De quel quai est-ce que le train part ?|De quel quai le train part-il ?|Pourriez-vous me préciser de quel quai part le train ?
Friends & leisure|culture-exhibition|What exhibition are you going to visit?|Vous allez visiter quelle exposition ?|Quelle exposition est-ce que vous allez visiter ?|Quelle exposition allez-vous visiter ?|Pourriez-vous me dire quelle exposition vous allez visiter ?`;
for(const line of curriculumQuestionsRaw.split('\n')){
 const [topic,id,en,spoken,standard,inversion,B1]=line.split('|');
 QUESTION_INTENTS.push({id,topic,en,styles:{spoken,standard,inversion},legacyForms:null,forms:{A0:spoken,A1:standard,A2:inversion,B1}});
}

// Keep all legacy records and IDs; append only one canonical intent per new question.
export const CORE_QUESTION_COUNT=QUESTION_INTENTS.length;
const qaCanonicalById=new Map(QUESTION_INTENTS.map(q=>[q.id,q]));
for(const pair of EVERYDAY_QA){
 let q=qaCanonicalById.get(pair.intent);
 if(!q){
  const {spoken,standard,inversion}=pair.styles;
  q={id:pair.intent,topic:pair.topic,en:pair.en,styles:pair.styles,legacyForms:null,forms:{A0:spoken,A1:standard,A2:inversion,B1:inversion},everydayQA:true};
  QUESTION_INTENTS.push(q);qaCanonicalById.set(q.id,q);
 }
 q.extraForms??=[];for(const text of Object.values(pair.styles))if(!q.extraForms.includes(text)&&!Object.values(q.styles).includes(text))q.extraForms.push(text);
}
