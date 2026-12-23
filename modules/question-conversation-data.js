import {EVERYDAY_QA} from './everyday-qa-data.js';
import {QUESTION_INTENTS} from './question-data.js';
// Fictional sample responses for learning, not claims about the learner, current schedules,
// health, location or prices. Each response has an English meaning.
// A0 short | A1 complete | A2/B1 complete + related detail | optional negative alternative.
const questionAnswersRaw=`name|Alex.|Alex.|Je m’appelle Alex.|My name is Alex.|Et vous, comment vous appelez-vous ?|And you, what is your name?
origin|De l’Inde.|From India.|Je viens de l’Inde.|I come from India.|J’habite maintenant au Canada.|I now live in Canada.
age|Trente-huit ans.|Thirty-eight years old.|J’ai trente-huit ans.|I am thirty-eight years old.|Et vous, quel âge avez-vous ?|And you, how old are you?
feeling|Très bien, merci.|Very well, thank you.|Je vais très bien, merci.|I am very well, thank you.|Et vous, comment allez-vous ?|And you, how are you?
languages|Anglais et français.|English and French.|Je parle anglais et un peu français.|I speak English and a little French.|J’apprends le français tous les jours.|I learn French every day.
reason-canada|Pour le travail.|For work.|Je suis au Canada pour le travail.|I am in Canada for work.|Je voudrais aussi améliorer mon français.|I would also like to improve my French.
introduce|Bien sûr.|Of course.|Je m’appelle Alex et j’habite au Canada.|My name is Alex and I live in Canada.|Je travaille dans le domaine de l’informatique.|I work in IT.|Non, pas maintenant.|No, not right now.
new-here|Oui, je viens d’arriver.|Yes, I just arrived.|Oui, je suis nouveau ici.|Yes, I am new here.|Je cherche encore mes repères.|I am still finding my way around.|Non, j’habite ici depuis longtemps.|No, I have lived here for a long time.
canada-since|Depuis quatre ans.|For four years.|J’habite au Canada depuis quatre ans.|I have lived in Canada for four years.|J’ai déménagé ici pour le travail.|I moved here for work.
french-speak|Un peu.|A little.|Oui, je parle un peu français.|Yes, I speak a little French.|Je pratique tous les jours.|I practise every day.|Non, je ne parle pas encore français.|No, I do not speak French yet.
siblings|Oui, un frère.|Yes, one brother.|Oui, j’ai un frère et une sœur.|Yes, I have a brother and a sister.|Ils habitent en Inde.|They live in India.|Non, je n’ai pas de frères ni de sœurs.|No, I have no brothers or sisters.
children|Oui, un enfant.|Yes, one child.|Oui, j’ai un enfant.|Yes, I have one child.|Il va à l’école ici.|He goes to school here.|Non, je n’ai pas d’enfants.|No, I do not have children.
parents|En Inde.|In India.|Mes parents habitent en Inde.|My parents live in India.|Je leur parle souvent au téléphone.|I often speak to them on the phone.
who|Mon ami.|My friend.|C’est mon ami Alex.|That is my friend Alex.|Nous travaillons ensemble.|We work together.
family-size|Trois.|Three.|Nous sommes trois dans ma famille.|There are three of us in my family.|Nous habitons ensemble.|We live together.
live-with|Avec ma famille.|With my family.|J’habite avec ma famille.|I live with my family.|Nous vivons dans un appartement.|We live in an apartment.
family-visit|Une fois par an.|Once a year.|Je rends visite à ma famille une fois par an.|I visit my family once a year.|Nous nous parlons aussi régulièrement.|We also speak regularly.
spouse|Oui.|Yes.|Oui, je suis marié.|Yes, I am married.|Nous habitons ensemble au Canada.|We live together in Canada.|Non, je ne suis pas marié.|No, I am not married.
child-age|Huit ans.|Eight years old.|Mon enfant a huit ans.|My child is eight years old.|Il est à l’école primaire.|He is in elementary school.
family-for|Pour ma sœur.|For my sister.|Ce cadeau est pour ma sœur.|This gift is for my sister.|C’est pour son anniversaire.|It is for her birthday.
day|Lundi.|Monday.|Aujourd’hui, nous sommes lundi.|Today is Monday.|Demain, ce sera mardi.|Tomorrow will be Tuesday.
date|Le dix mai.|May tenth.|Nous sommes le dix mai.|It is May tenth.|Le rendez-vous est demain.|The appointment is tomorrow.
month|En mai.|In May.|Nous sommes en mai.|It is May.|Le printemps est déjà là.|Spring is already here.
birthday|En juillet.|In July.|Mon anniversaire est le dix juillet.|My birthday is July tenth.|Je le fête avec ma famille.|I celebrate it with my family.
appointment-date|Le quinze juin.|June fifteenth.|Le rendez-vous est prévu pour le quinze juin.|The appointment is scheduled for June fifteenth.|Je vais le noter dans mon calendrier.|I will put it in my calendar.
return-date|Demain.|Tomorrow.|Je vais revenir demain.|I will come back tomorrow.|Je serai ici vers dix heures.|I will be here around ten o’clock.
date-tomorrow|Le onze mai.|May eleventh.|Demain, nous serons le onze mai.|Tomorrow will be May eleventh.|J’ai un rendez-vous le matin.|I have an appointment in the morning.
date-holiday|Lundi.|Monday.|Le jour férié tombe lundi.|The holiday falls on Monday.|Nous ne travaillerons pas ce jour-là.|We will not work that day.
date-until|Jusqu’à vendredi.|Until Friday.|Je reste ici jusqu’à vendredi.|I am staying here until Friday.|Ensuite, je rentre chez moi.|Then I am going home.
date-next|Le quinze juin.|June fifteenth.|Je préfère le quinze juin.|I prefer June fifteenth.|Je suis libre ce jour-là.|I am free that day.
time|Dix heures.|Ten o’clock.|Il est dix heures.|It is ten o’clock.|La réunion commence dans une heure.|The meeting starts in an hour.
start-time|À neuf heures.|At nine o’clock.|Ça commence à neuf heures.|It begins at nine o’clock.|Il faut arriver un peu avant.|You need to arrive a little earlier.
end-time|À cinq heures.|At five o’clock.|Ça finit à cinq heures.|It ends at five o’clock.|Nous partirons ensuite.|We will leave afterwards.
duration|Vingt minutes.|Twenty minutes.|Ça prend environ vingt minutes.|It takes about twenty minutes.|Nous avons assez de temps.|We have enough time.
available|Oui, demain.|Yes, tomorrow.|Oui, je suis disponible demain.|Yes, I am available tomorrow.|Je suis libre après midi.|I am free after noon.|Non, je ne suis pas disponible demain.|No, I am not available tomorrow.
time-left|Dix minutes.|Ten minutes.|J’ai encore dix minutes.|I still have ten minutes.|Après, je dois partir.|After that, I have to leave.
time-late|Oui.|Yes.|Oui, je suis en retard.|Yes, I am running late.|J’arrive dans dix minutes.|I will arrive in ten minutes.|Non, je suis à l’heure.|No, I am on time.
time-leave|À six heures.|At six o’clock.|Je dois partir à six heures.|I have to leave at six o’clock.|Je prends l’autobus ce soir.|I am taking the bus this evening.
time-often|Une fois par semaine.|Once a week.|Ça arrive une fois par semaine.|It happens once a week.|Nous en parlons à la réunion.|We discuss it at the meeting.
time-move|Oui, bien sûr.|Yes, of course.|Oui, nous pouvons changer l’heure.|Yes, we can change the time.|Dix heures me convient mieux.|Ten o’clock suits me better.|Non, l’heure est déjà fixée.|No, the time is already fixed.
bathroom|À gauche.|On the left.|Les toilettes sont à gauche.|The washroom is on the left.|C’est au bout du couloir.|It is at the end of the hallway.
station|Près d’ici.|Nearby.|La gare est près d’ici.|The station is nearby.|Continuez tout droit.|Keep going straight.
far|Non, pas loin.|No, not far.|Non, ce n’est pas loin d’ici.|No, it is not far from here.|Vous pouvez y aller à pied.|You can walk there.|Oui, c’est assez loin.|Yes, it is quite far.
way|Tout droit.|Straight ahead.|Allez tout droit jusqu’au coin de la rue.|Go straight to the street corner.|Puis tournez à gauche.|Then turn left.
turn|Oui, à gauche.|Yes, left.|Oui, tournez à gauche ici.|Yes, turn left here.|La bibliothèque est juste après.|The library is just after that.|Non, continuez tout droit.|No, keep going straight.
go-place|Au travail.|To work.|Je vais au travail.|I am going to work.|Je prends l’autobus.|I am taking the bus.
place-near|Oui, là-bas.|Yes, over there.|Oui, il y a une pharmacie près d’ici.|Yes, there is a pharmacy nearby.|Elle est à droite de la banque.|It is to the right of the bank.|Non, il n’y en a pas près d’ici.|No, there is not one nearby.
place-walk|Oui, à pied.|Yes, on foot.|Oui, vous pouvez y aller à pied.|Yes, you can walk there.|Ce n’est qu’à dix minutes.|It is only ten minutes away.|Non, c’est trop loin à pied.|No, it is too far to walk.
place-map|Oui, ici.|Yes, here.|Oui, regardez ici sur la carte.|Yes, look here on the map.|Vous êtes à cet endroit.|You are at this location.|Non, je n’ai pas de carte.|No, I do not have a map.
place-right|Oui, à droite.|Yes, on the right.|Oui, c’est à droite.|Yes, it is on the right.|Vous verrez la porte bleue.|You will see the blue door.|Non, c’est à gauche.|No, it is on the left.
bus|Le numéro dix.|Number ten.|Prenez l’autobus numéro dix.|Take bus number ten.|Il va directement au centre-ville.|It goes directly downtown.
ticket|À la gare.|At the station.|Vous pouvez acheter un billet à la gare.|You can buy a ticket at the station.|Il y a aussi une billetterie en ligne.|There is also online ticketing.
departure|À onze heures.|At eleven o’clock.|Le prochain train part à onze heures.|The next train leaves at eleven o’clock.|Il faut aller au quai numéro deux.|You need to go to platform two.
airport|En train.|By train.|Vous pouvez aller à l’aéroport en train.|You can get to the airport by train.|Le trajet prend environ trente minutes.|The trip takes about thirty minutes.
stop|Oui, ici.|Yes, here.|Oui, cet autobus s’arrête ici.|Yes, this bus stops here.|C’est le prochain arrêt.|It is the next stop.|Non, il ne s’arrête pas ici.|No, it does not stop here.
travel-how|En autobus.|By bus.|Je vais au travail en autobus.|I go to work by bus.|Le trajet dure environ trente minutes.|The trip lasts about thirty minutes.
transport-transfer|Oui, une fois.|Yes, once.|Oui, vous devez changer d’autobus.|Yes, you have to transfer.|Le changement se fait à la gare.|The transfer is at the station.|Non, ce trajet est direct.|No, this trip is direct.
transport-fare|Trois dollars.|Three dollars.|Le trajet coûte trois dollars.|The trip costs three dollars.|Vous pouvez payer par carte.|You can pay by card.
transport-arrive|À midi.|At noon.|Nous allons arriver à midi.|We will arrive at noon.|Le train est à l’heure.|The train is on time.
transport-luggage|Oui, ce sac.|Yes, this bag.|Oui, vous pouvez prendre ce sac.|Yes, you can take this bag.|Gardez-le près de vous.|Keep it near you.|Non, ce sac est trop grand.|No, this bag is too large.
menu|Oui, voilà.|Yes, here you go.|Bien sûr, voici le menu.|Of course, here is the menu.|Vous pouvez prendre votre temps.|You can take your time.|Désolé, je n’ai pas le menu ici.|Sorry, I do not have the menu here.
order|Une soupe.|A soup.|J’aimerais manger une soupe.|I would like to eat soup.|Je prendrai aussi une salade.|I will also have a salad.
drink|De l’eau.|Some water.|J’aimerais boire de l’eau.|I would like to drink water.|Sans glace, s’il vous plaît.|No ice, please.
bill|Oui, bien sûr.|Yes, of course.|Oui, je vous apporte l’addition.|Yes, I will bring you the bill.|Vous pouvez payer à la caisse.|You can pay at the counter.|Pas tout de suite, désolé.|Not right away, sorry.
ingredients|Oui, du lait.|Yes, milk.|Oui, ce plat contient du lait.|Yes, this dish contains milk.|Je peux vérifier les ingrédients.|I can check the ingredients.|Non, ce plat ne contient pas de lait.|No, this dish does not contain milk.
food-why|C’est délicieux.|It is delicious.|J’aime ce plat parce qu’il est délicieux.|I like this dish because it is delicious.|J’aime aussi les légumes.|I also like the vegetables.
food-recommend|La soupe.|The soup.|Je recommande la soupe du jour.|I recommend the soup of the day.|Elle est faite avec des légumes.|It is made with vegetables.
food-vegetarian|Oui, une salade.|Yes, a salad.|Oui, nous avons un plat végétarien.|Yes, we have a vegetarian dish.|Vous pouvez aussi prendre la salade.|You can also have the salad.|Non, nous n’en avons pas aujourd’hui.|No, we do not have one today.
food-water|Oui, bien sûr.|Yes, of course.|Je vous apporte un verre d’eau.|I will bring you a glass of water.|Vous voulez de l’eau froide ?|Would you like cold water?|Désolé, pas tout de suite.|Sorry, not right away.
food-spicy|Un peu.|A little.|Oui, ce plat est un peu épicé.|Yes, this dish is a little spicy.|Vous pouvez demander moins d’épices.|You can ask for less spice.|Non, ce plat n’est pas épicé.|No, this dish is not spicy.
price|Dix dollars.|Ten dollars.|Ça coûte dix dollars.|It costs ten dollars.|Le prix est indiqué ici.|The price is shown here.
card|Oui, bien sûr.|Yes, of course.|Oui, vous pouvez payer par carte.|Yes, you can pay by card.|Vous pouvez utiliser cette machine.|You can use this machine.|Non, seulement en espèces.|No, cash only.
size|Oui, plus grand.|Yes, a larger one.|Oui, nous avons une taille plus grande.|Yes, we have a larger size.|Je vais vous la chercher.|I will get it for you.|Non, c’est la plus grande taille.|No, this is the largest size.
try|Oui, bien sûr.|Yes, of course.|Oui, vous pouvez essayer ce vêtement.|Yes, you can try this garment on.|Les cabines sont au fond.|The fitting rooms are at the back.|Non, ce n’est pas possible.|No, that is not possible.
open|Oui, aujourd’hui.|Yes, today.|Oui, le magasin est ouvert aujourd’hui.|Yes, the store is open today.|Il ferme à six heures.|It closes at six o’clock.|Non, le magasin est fermé aujourd’hui.|No, the store is closed today.
buy-what|Un manteau.|A coat.|Je cherche un manteau pour l’hiver.|I am looking for a coat for winter.|Je préfère un manteau noir.|I prefer a black coat.
shop-discount|Oui, dix pour cent.|Yes, ten percent.|Oui, il y a une réduction de dix pour cent.|Yes, there is a ten percent discount.|Elle est valable aujourd’hui.|It is valid today.|Non, il n’y a pas de réduction.|No, there is no discount.
shop-return|Oui, avec le reçu.|Yes, with the receipt.|Oui, vous pouvez retourner cet article avec le reçu.|Yes, you can return this item with the receipt.|Gardez votre reçu.|Keep your receipt.|Non, cet article ne peut pas être retourné.|No, this item cannot be returned.
shop-color|Bleu et noir.|Blue and black.|Nous avons aussi du bleu et du noir.|We also have blue and black.|Je peux vous montrer les deux couleurs.|I can show you both colours.
shop-receipt|Oui, voilà.|Yes, here you go.|Oui, voici votre reçu.|Yes, here is your receipt.|Merci et bonne journée.|Thank you and have a good day.|Désolé, je ne peux pas l’imprimer.|Sorry, I cannot print it.
job|Dans l’informatique.|In IT.|Je travaille dans l’informatique.|I work in IT.|Je participe à différents projets.|I work on different projects.
work-place|À Toronto.|In Toronto.|Je travaille à Toronto.|I work in Toronto.|Je travaille dans une entreprise informatique.|I work at an IT company.
meeting|Demain matin.|Tomorrow morning.|La réunion est prévue pour demain matin.|The meeting is scheduled for tomorrow morning.|Elle commencera à neuf heures.|It will start at nine o’clock.
help-task|Oui, bien sûr.|Yes, of course.|Oui, je peux vous aider avec cette tâche.|Yes, I can help you with this task.|Expliquez-moi ce qu’il faut faire.|Explain what needs to be done.|Non, je ne peux pas vous aider maintenant.|No, I cannot help you right now.
deadline|Pour vendredi.|By Friday.|Vous devez terminer ce travail pour vendredi.|You have to finish this work by Friday.|Nous le vérifierons ensemble.|We will check it together.
work-who|Avec mon équipe.|With my team.|Je travaille avec mon équipe.|I work with my team.|Nous avons des réunions régulières.|We have regular meetings.
work-opinion|C’est intéressant.|It is interesting.|Je trouve ce projet intéressant.|I find this project interesting.|Il faut encore discuter des détails.|We still need to discuss the details.
work-happened|Un problème technique.|A technical problem.|Il y a eu un problème technique hier.|There was a technical problem yesterday.|Nous avons trouvé une solution.|We found a solution.
work-explain|Oui, bien sûr.|Yes, of course.|Oui, je peux vous expliquer cette étape.|Yes, I can explain this step to you.|Il faut d’abord vérifier les données.|First we need to check the data.|Non, pas pour le moment.|No, not at the moment.
work-finish|Oui, c’est prêt.|Yes, it is ready.|Oui, j’ai terminé mon travail.|Yes, I have finished my work.|Je vais vous envoyer le fichier.|I will send you the file.|Non, je n’ai pas encore terminé.|No, I have not finished yet.
wake|À sept heures.|At seven o’clock.|Je me lève à sept heures.|I get up at seven o’clock.|Je prends ensuite mon déjeuner.|Then I have breakfast.
live|À Mississauga.|In Mississauga.|J’habite à Mississauga.|I live in Mississauga.|J’habite avec ma famille.|I live with my family.
breakfast|Du pain et du café.|Bread and coffee.|Je mange du pain et je bois du café.|I eat bread and drink coffee.|Parfois, je prends un fruit.|Sometimes I have some fruit.
home-time|Vers six heures.|Around six o’clock.|Je rentre chez moi vers six heures.|I get home around six o’clock.|Je prépare ensuite le repas.|Then I prepare the meal.
weekend|Je lis.|I read.|Je lis et je passe du temps avec ma famille.|I read and spend time with my family.|Nous allons parfois au parc.|We sometimes go to the park.
morning-why|Pour travailler.|To work.|Je me lève tôt pour travailler.|I get up early to work.|J’aime aussi avoir du temps le matin.|I also like having time in the morning.
home-cook|Moi.|Me.|C’est moi qui cuisine chez nous.|I am the one who cooks at our home.|Ma famille m’aide parfois.|My family sometimes helps me.
home-evening|Je lis.|I read.|Le soir, je lis et je me repose.|In the evening, I read and rest.|Je passe aussi du temps avec ma famille.|I also spend time with my family.
home-exercise|Trois fois par semaine.|Three times a week.|Je fais du sport trois fois par semaine.|I exercise three times a week.|Je marche souvent dans le parc.|I often walk in the park.
home-tomorrow|Je vais travailler.|I am going to work.|Demain, je vais travailler le matin.|Tomorrow I will work in the morning.|Ensuite, je ferai les courses.|Then I will do the shopping.
understand|Oui, un peu.|Yes, a little.|Oui, je comprends un peu.|Yes, I understand a little.|Pouvez-vous parler plus lentement ?|Can you speak more slowly?|Non, je ne comprends pas encore.|No, I do not understand yet.
repeat|Oui, bien sûr.|Yes, of course.|Oui, je peux répéter.|Yes, I can repeat.|Je vais parler plus lentement.|I will speak more slowly.|Pas maintenant, désolé.|Not right now, sorry.
meaning|Cela veut dire oui.|It means yes.|Ce mot exprime un accord.|This word expresses agreement.|Le sens dépend parfois du contexte.|The meaning sometimes depends on the context.
spell|C-O-U-R-S.|C-O-U-R-S.|On écrit ce mot C-O-U-R-S.|This word is spelled C-O-U-R-S.|Le s final ne se prononce pas ici.|The final s is not pronounced here.
learn|Avec des cours.|With lessons.|J’apprends le français avec des cours.|I learn French through lessons.|Je pratique aussi la conversation.|I also practise conversation.
learn-why|Pour le travail.|For work.|J’apprends le français pour le travail.|I am learning French for work.|Je voudrais parler avec plus de confiance.|I would like to speak with more confidence.
school-slow|Oui, bien sûr.|Yes, of course.|Oui, je peux donner un exemple.|Yes, I can give an example.|Par exemple, je parle français.|For example, I speak French.|Pas maintenant, désolé.|Not right now, sorry.
school-homework|Lire un texte.|Read a text.|Nous devons lire un texte.|We have to read a text.|Il faut aussi répondre aux questions.|We also need to answer the questions.
school-difficulty|La prononciation.|Pronunciation.|Je trouve la prononciation difficile.|I find pronunciation difficult.|Je voudrais pratiquer les sons.|I would like to practise the sounds.
school-correction|Oui, bien sûr.|Yes, of course.|Oui, je peux corriger votre phrase.|Yes, I can correct your sentence.|Montrez-moi votre phrase.|Show me your sentence.|Non, pas maintenant.|No, not right now.
weather|Il fait beau.|The weather is nice.|Il fait beau aujourd’hui.|The weather is nice today.|Le ciel est bleu.|The sky is blue.
rain|Oui, peut-être.|Yes, maybe.|Oui, il va peut-être pleuvoir.|Yes, it might rain.|Je vais prendre mon parapluie.|I will take my umbrella.|Non, il ne devrait pas pleuvoir.|No, it should not rain.
cold|Oui, très froid.|Yes, very cold.|Oui, il fait froid dehors.|Yes, it is cold outside.|Je vais mettre mon manteau.|I will put on my coat.|Non, il ne fait pas froid.|No, it is not cold.
snow|Demain.|Tomorrow.|Il va peut-être neiger demain.|It might snow tomorrow.|Je vais vérifier la météo.|I will check the weather.
season|Le printemps.|Spring.|Je préfère le printemps.|I prefer spring.|J’aime les fleurs et le beau temps.|I like flowers and nice weather.
weather-why|Pour le soleil.|For the sunshine.|Je préfère l’été parce qu’il fait chaud.|I prefer summer because it is warm.|J’aime faire des activités dehors.|I like doing activities outdoors.
weather-tomorrow|Oui, peut-être.|Yes, maybe.|Oui, il fera peut-être beau demain.|Yes, it might be nice tomorrow.|Nous allons vérifier la météo.|We will check the weather.|Non, il risque de pleuvoir.|No, it might rain.
weather-temperature|Dix degrés.|Ten degrees.|Il fait dix degrés.|It is ten degrees.|Il fait assez frais aujourd’hui.|It is rather cool today.
weather-wind|Oui, un peu.|Yes, a little.|Oui, il y a un peu de vent aujourd’hui.|Yes, it is a little windy today.|Le ciel est aussi couvert.|The sky is also overcast.|Non, il n’y a pas de vent.|No, there is no wind.
weather-coat|Oui, un manteau.|Yes, a coat.|Oui, un manteau serait utile.|Yes, a coat would be useful.|Il fait froid dehors.|It is cold outside.|Non, il fait assez chaud.|No, it is quite warm.
feel|Un peu mieux.|A little better.|Oui, je me sens un peu mieux.|Yes, I feel a little better.|Merci de demander.|Thank you for asking.|Non, je ne me sens pas mieux.|No, I do not feel better.
pharmacy|Près de la gare.|Near the station.|La pharmacie est près de la gare.|The pharmacy is near the station.|Vous pouvez y aller à pied.|You can walk there.
doctor|Oui, aujourd’hui.|Yes, today.|Oui, vous pouvez voir un médecin aujourd’hui.|Yes, you can see a doctor today.|Je vais vérifier les disponibilités.|I will check availability.|Non, il n’y a pas de rendez-vous aujourd’hui.|No, there are no appointments today.
appointment|Oui, demain.|Yes, tomorrow.|Oui, nous pouvons prendre un rendez-vous pour demain.|Yes, we can make an appointment for tomorrow.|Quelle heure vous convient ?|What time suits you?|Non, il n’y a pas de disponibilité demain.|No, there is no availability tomorrow.
cancel|Oui, bien sûr.|Yes, of course.|Oui, vous pouvez annuler votre rendez-vous.|Yes, you can cancel your appointment.|Je peux vérifier la date avec vous.|I can check the date with you.|Non, je ne peux pas le faire ici.|No, I cannot do that here.
pain-where|Au dos.|In my back.|J’ai mal au dos.|My back hurts.|La douleur a commencé hier.|The pain started yesterday.
health-since|Depuis hier.|Since yesterday.|Je me sens comme ça depuis hier.|I have felt like this since yesterday.|Je voudrais en parler au médecin.|I would like to discuss it with the doctor.
health-card|Oui, la voici.|Yes, here it is.|Oui, j’ai ma carte santé.|Yes, I have my health card.|Je peux vous la montrer.|I can show it to you.|Non, je ne l’ai pas avec moi.|No, I do not have it with me.
health-wait|Vingt minutes.|Twenty minutes.|Vous devez attendre environ vingt minutes.|You need to wait about twenty minutes.|Nous vous appellerons ensuite.|We will call you afterwards.
health-reschedule|Oui, bien sûr.|Yes, of course.|Oui, nous pouvons déplacer votre rendez-vous.|Yes, we can reschedule your appointment.|Quelle date vous convient ?|Which date suits you?|Non, je n’ai pas d’autre heure disponible.|No, I do not have another time available.
number|Mon numéro est ici.|My number is here.|Voici mon numéro de téléphone.|Here is my phone number.|Je peux vous l’écrire.|I can write it down for you.
email|Mon courriel est ici.|My email is here.|Voici mon adresse courriel.|Here is my email address.|Je peux vous l’écrire.|I can write it down for you.
wifi|Oui, ici.|Yes, here.|Oui, il y a du Wi-Fi ici.|Yes, there is Wi-Fi here.|Le mot de passe est indiqué à l’accueil.|The password is posted at reception.|Non, il n’y a pas de Wi-Fi ici.|No, there is no Wi-Fi here.
call|Oui, ce soir.|Yes, this evening.|Oui, vous pouvez m’appeler ce soir.|Yes, you can call me this evening.|Je serai libre après six heures.|I will be free after six o’clock.|Non, appelez-moi demain.|No, call me tomorrow.
send|Oui, tout de suite.|Yes, right away.|Oui, je peux vous envoyer le fichier.|Yes, I can send you the file.|Je vais le faire par courriel.|I will do it by email.|Non, je ne peux pas l’envoyer maintenant.|No, I cannot send it right now.
call-who|Mon collègue.|My coworker.|J’appelle mon collègue.|I am calling my coworker.|Je voudrais lui poser une question.|I would like to ask him a question.
tech-password|Il est affiché ici.|It is displayed here.|Le mot de passe est affiché ici.|The password is displayed here.|Vous pouvez le lire sur cette feuille.|You can read it on this sheet.
tech-hear|Oui, très bien.|Yes, very well.|Oui, je vous entends très bien.|Yes, I can hear you very well.|Vous pouvez continuer.|You can continue.|Non, je ne vous entends pas.|No, I cannot hear you.
tech-connect|Avec votre courriel.|With your email.|Connectez-vous avec votre adresse courriel.|Sign in with your email address.|Puis entrez votre mot de passe.|Then enter your password.
tech-broken|Le son.|The sound.|Le son ne fonctionne pas.|The sound is not working.|Je vais vérifier les paramètres.|I will check the settings.
hobby|Lire.|Reading.|J’aime lire et écouter de la musique.|I like reading and listening to music.|Je fais cela le soir.|I do that in the evening.
coffee|Oui, merci.|Yes, thank you.|Oui, j’aimerais prendre un café.|Yes, I would like a coffee.|Sans sucre, s’il vous plaît.|No sugar, please.|Non, merci, je préfère du thé.|No, thank you, I prefer tea.
movie|Oui, volontiers.|Yes, gladly.|Oui, j’aimerais aller voir un film.|Yes, I would like to go see a movie.|On pourrait y aller samedi.|We could go on Saturday.|Non, je préfère rester à la maison.|No, I prefer to stay home.
meet|Au café.|At the café.|Retrouvons-nous au café.|Let’s meet at the café.|C’est près de la gare.|It is near the station.
plans|Oui, un dîner.|Yes, dinner.|Oui, j’ai prévu un dîner avec des amis.|Yes, I have planned dinner with friends.|Nous allons nous retrouver à sept heures.|We will meet at seven o’clock.|Non, je n’ai rien prévu ce soir.|No, I have nothing planned tonight.
meet-when|Samedi.|Saturday.|J’aimerais qu’on se retrouve samedi.|I would like us to meet on Saturday.|Je suis libre l’après-midi.|I am free in the afternoon.
leisure-music|La musique classique.|Classical music.|J’aime la musique classique.|I like classical music.|J’en écoute souvent le soir.|I often listen to it in the evening.
leisure-last|Je suis allé au parc.|I went to the park.|La fin de semaine dernière, je suis allé au parc.|Last weekend I went to the park.|J’ai passé du temps avec ma famille.|I spent time with my family.
leisure-together|Oui, avec plaisir.|Yes, with pleasure.|Oui, j’aimerais venir avec vous.|Yes, I would like to come with you.|À quelle heure partez-vous ?|What time are you leaving?|Non, je ne peux pas venir.|No, I cannot come.
leisure-time|Oui, le soir.|Yes, in the evening.|Oui, j’ai du temps libre le soir.|Yes, I have free time in the evening.|J’en profite pour lire.|I use it to read.|Non, je n’ai pas beaucoup de temps libre.|No, I do not have much free time.
help|Oui, bien sûr.|Yes, of course.|Oui, je peux vous aider.|Yes, I can help you.|De quoi avez-vous besoin ?|What do you need?|Non, je ne peux pas vous aider maintenant.|No, I cannot help you right now.
slowly|Oui, bien sûr.|Yes, of course.|Oui, je peux parler plus lentement.|Yes, I can speak more slowly.|Dites-moi si vous comprenez.|Tell me if you understand.|Désolé, je dois partir maintenant.|Sorry, I have to leave now.
information|À l’accueil.|At reception.|Vous pouvez obtenir des renseignements à l’accueil.|You can get information at reception.|Quelqu’un pourra vous aider.|Someone will be able to help you.
permission|Oui, bien sûr.|Yes, of course.|Oui, vous pouvez vous asseoir ici.|Yes, you can sit here.|Cette place est libre.|This seat is free.|Non, cette place est occupée.|No, this seat is taken.
problem|Le formulaire.|The form.|Je ne comprends pas le formulaire.|I do not understand the form.|J’aurais besoin d’aide pour le remplir.|I would need help filling it out.
need-why|Pour comprendre.|To understand.|J’ai besoin d’aide pour comprendre ce formulaire.|I need help understanding this form.|Certaines questions sont difficiles pour moi.|Some questions are difficult for me.
service-open|À neuf heures.|At nine o’clock.|Nous ouvrons à neuf heures.|We open at nine o’clock.|Nous fermons à cinq heures.|We close at five o’clock.
service-form|Oui, bien sûr.|Yes, of course.|Oui, je peux vous montrer comment le remplir.|Yes, I can show you how to fill it out.|Commencez par votre nom.|Start with your name.|Non, demandez à l’accueil.|No, ask at reception.
service-documents|Votre pièce d’identité.|Your ID.|Vous avez besoin de votre pièce d’identité.|You need your ID.|Vérifiez la liste des documents demandés.|Check the list of required documents.
service-possible|Oui, un instant.|Yes, one moment.|Oui, je vais chercher quelqu’un.|Yes, I will get someone.|Veuillez patienter un instant.|Please wait a moment.|Non, personne n’est disponible maintenant.|No, no one is available right now.
housing-share|Oui, avec une amie.|Yes, with a friend.|Oui, je partage un appartement avec une amie.|Yes, I share an apartment with a friend.|Nous avons une cuisine commune.|We have a shared kitchen.|Non, j'habite seul.|No, I live alone.
housing-rent|Six cents dollars.|Six hundred dollars.|Je paie six cents dollars par mois.|I pay six hundred dollars a month.|Le chauffage est compris dans le loyer.|Heating is included in the rent.
housing-furniture|Oui.|Yes.|Oui, ma chambre est meublée.|Yes, my room is furnished.|Il y a un lit et un bureau.|There is a bed and a desk.|Non, elle est vide.|No, it is empty.
study-year|En première année.|In my first year.|Je suis en première année.|I am in my first year.|J'étudie le français à l'université.|I study French at university.
recipe-quantity|Deux carottes.|Two carrots.|J'ajoute deux carottes.|I add two carrots.|Je les coupe en petits morceaux.|I cut them into small pieces.
recipe-time|Vingt minutes.|Twenty minutes.|Je fais cuire la soupe pendant vingt minutes.|I cook the soup for twenty minutes.|Je laisse la casserole à feu doux.|I leave the saucepan on low heat.
travel-return-ticket|Oui, s'il vous plaît.|Yes, please.|Oui, je voudrais un billet aller-retour.|Yes, I would like a round-trip ticket.|Je rentre dimanche soir.|I return Sunday evening.|Non, un aller simple suffit.|No, a one-way ticket is enough.
travel-platform|Du quai deux.|From platform two.|Le train part du quai deux.|The train leaves from platform two.|Il faut vérifier l'écran avant de partir.|You need to check the screen before leaving.
culture-exhibition|Une exposition de photos.|A photography exhibition.|Je vais visiter une exposition de photos.|I am going to visit a photography exhibition.|J'aime beaucoup la photographie.|I really like photography.`;

export const QUESTION_ANSWERS=Object.fromEntries(questionAnswersRaw.split('\n').map(line=>{
 const [id,short,shortEn,full,fullEn,detail,detailEn,negative,negativeEn]=line.split('|');
 const models={A0:{fr:short,en:shortEn},A1:{fr:full,en:fullEn},A2:{fr:full+' '+detail,en:fullEn+' '+detailEn},B1:{fr:full+' '+detail,en:fullEn+' '+detailEn}};
 return [id,{models,negative:negative?{fr:negative,en:negativeEn}:null}];
}));
// A source reply is a sample, not the only correct reply. The same concise reply
// is suitable across levels; do not invent advanced wording or change old models.
for(const pair of EVERYDAY_QA){
 const m={fr:pair.answer,en:pair.answerEn};
 const entry=QUESTION_ANSWERS[pair.intent]??={models:Object.fromEntries(['A0','A1','A2','B1'].map(l=>[l,m])),negative:null};
 entry.alternatives??=[];
 if(![...Object.values(entry.models),entry.negative,...entry.alternatives].filter(Boolean).some(a=>a.fr===m.fr))entry.alternatives.push(m);
}
// Topic-specific paths order related questions into purposeful real-life practice.
// They are model scenarios, not an assertion that every answer is appropriate for the learner.
export const QUESTION_SCENARIOS=[
 ['Introductions','Identity & greetings',['name','origin','canada-since','reason-canada','languages','french-speak']],
 ['Family','Family & people',['family-size','siblings','children','child-age','live-with','parents','family-visit']],
 ['Booking a date','Dates, days & months',['date','appointment-date','date-next','date-until','return-date']],
 ['Scheduling','Time & schedules',['time','start-time','duration','end-time','time-leave','time-move']],
 ['Finding your way','Places & directions',['station','far','place-walk','place-map','turn','place-right']],
 ['Taking transit','Transport & travel',['bus','ticket','transport-fare','transport-transfer','stop','transport-arrive','travel-return-ticket','travel-platform']],
 ['At a restaurant','Food & restaurants',['menu','food-recommend','ingredients','order','drink','food-water','bill','recipe-quantity','recipe-time']],
 ['Shopping','Shopping & money',['buy-what','size','shop-color','try','price','card','shop-receipt']],
 ['At work','Work & meetings',['job','work-place','work-who','meeting','work-opinion','help-task','deadline']],
 ['Daily life','Home & daily routine',['live','wake','breakfast','home-time','home-evening','weekend','housing-share','housing-rent','housing-furniture']],
 ['French class','School & learning',['learn-why','learn','school-difficulty','understand','repeat','school-slow','school-correction','study-year']],
 ['The weather','Weather & seasons',['weather','weather-temperature','cold','weather-coat','weather-tomorrow','rain']],
 ['Booking a visit','Health & appointments',['appointment','health-card','health-wait','pain-where','health-since','feel']],
 ['On the phone','Phone & technology',['tech-hear','wifi','tech-password','tech-connect','send','call']],
 ['Making plans','Friends & leisure',['hobby','leisure-time','plans','leisure-together','meet-when','meet','culture-exhibition']],
 ['Asking for help','Help & services',['help','problem','need-why','service-form','service-documents','information']]
].map(([name,topic,ids])=>({name,topic,ids}));
// Reference-only dialogue order: each original intent appears exactly once.
// Separate situations rather than making unrelated prompts into circular follow-ups.
// Within a situation, read each exchange before moving to the next one.
export const QUESTION_DIALOGUES=[
 ['Getting acquainted',['name','origin','canada-since','reason-canada','languages','french-speak','age']],
 ['Meeting someone new',['feeling','new-here','introduce']],
 ['Talking about family',['family-size','live-with','spouse','children','child-age','siblings','parents','family-visit']],
 ['People and gifts',['who','family-for']],
 ['Checking the calendar',['day','date','month','date-tomorrow','date-holiday']],
 ['Choosing a date',['birthday','date-next','appointment-date']],
 ['Planning a stay',['date-until','return-date']],
 ['Arranging a meeting',['available','start-time','end-time','time-move']],
 ['Checking the time',['time','time-late','time-left']],
 ['Planning departure',['time-leave']],
 ['Discussing a regular task',['duration','time-often']],
 ['Finding the station',['station','far','place-walk','place-map']],
 ['Getting to the library',['way','turn']],
 ['Finding a pharmacy',['place-near','place-right']],
 ['Finding the washroom',['bathroom']],
 ['On your way out',['go-place']],
 ['Taking the bus',['bus','stop','transport-transfer','transport-fare','transport-arrive']],
 ['Getting to the airport',['airport','ticket','departure','transport-luggage']],
 ['Talking about your commute',['travel-how']],
 ['Ordering at a restaurant',['menu','food-recommend','ingredients','food-spicy','food-vegetarian','order','drink','food-water','bill']],
 ['Talking about a favourite dish',['food-why']],
 ['Buying a coat',['open','buy-what','size','shop-color','try','price','shop-discount','card','shop-receipt','shop-return']],
 ['Meeting a colleague',['job','work-place','work-who','work-opinion']],
 ['Working on a task',['work-happened','help-task','work-explain','deadline','meeting','work-finish']],
 ['A typical day',['live','wake','morning-why','breakfast','home-time','home-cook','home-evening','home-exercise','weekend','home-tomorrow']],
 ['Learning French',['learn-why','learn','school-difficulty','understand','repeat','school-slow','meaning','spell','school-correction','school-homework']],
 ['Getting ready to go out',['weather','weather-temperature','weather-wind','cold','weather-coat','weather-tomorrow','rain','snow']],
 ['Favourite season',['season']],
 ['Talking about summer',['weather-why']],
 ['Speaking with reception',['doctor','appointment','health-card','health-wait']],
 ['Speaking with a clinician',['pain-where','health-since','feel']],
 ['Changing an appointment',['health-reschedule']],
 ['Cancelling an appointment',['cancel']],
 ['Finding a pharmacy',['pharmacy']],
 ['Connecting to a service',['wifi','tech-password','tech-connect','tech-broken','tech-hear','send']],
 ['Getting in touch',['number','email','call','call-who']],
 ['Finding shared interests',['hobby','leisure-music','leisure-last','leisure-time']],
 ['Making plans together',['coffee','movie','leisure-together','meet-when','meet','plans']],
 ['Getting help with a form',['help','problem','need-why','slowly','service-form','service-documents']],
 ['At reception',['information','service-open','permission','service-possible']]
,
 ['Finding a room',['housing-share','housing-rent','housing-furniture']],
 ['Meeting a fellow student',['study-year']],
 ['Preparing a soup',['recipe-quantity','recipe-time']],
 ['Booking a return journey',['travel-return-ticket','travel-platform']],
 ['Visiting an exhibition',['culture-exhibition']]
].map(([name,ids])=>({name,ids}));
// These are independent short Q&A exchanges, not a single scripted conversation.
const qaSceneIds=new Set(QUESTION_DIALOGUES.flatMap(g=>g.ids));
for(const topic of new Set(EVERYDAY_QA.map(q=>q.topic))){
 const ids=[...new Set(EVERYDAY_QA.filter(q=>q.topic===topic&&!qaSceneIds.has(q.intent)).map(q=>q.intent))];
 for(let i=0;i<ids.length;i+=8)QUESTION_DIALOGUES.push({name:topic+' · Everyday Q&A '+(i/8+1),ids:ids.slice(i,i+8)});
}
export function questionDialogueGroups(items){
 const byId=new Map(items.map(q=>[q.id,q]));
 return QUESTION_DIALOGUES.flatMap(({name,ids})=>{
  const questions=ids.map(id=>byId.get(id)).filter(Boolean);
  return questions.length?[{name,topic:questions[0].topic,questions}]:[];
 });
}
// In the reference dialogue, replace only nine reciprocal-question tails with
// statements so the next displayed question can take its intended turn.
// Original expanded replies remain available and accepted in speaking practice.
const dialogueDetails={
 name:['Enchanté de faire votre connaissance.','Nice to meet you.'],
 age:['Je vais avoir trente-neuf ans cette année.','I will turn thirty-nine this year.'],
 feeling:['Je passe une bonne journée.','I am having a good day.'],
 'food-water':['Elle est bien fraîche.','It is nice and cool.'],
 understand:['J’ai besoin d’un peu plus de temps.','I need a little more time.'],
 appointment:['Nous avons des disponibilités le matin.','We have openings in the morning.'],
 'health-reschedule':['Nous avons des disponibilités cette semaine.','We have openings this week.'],
 'leisure-together':['Je suis libre samedi.','I am free on Saturday.'],
 help:['Prenez votre temps.','Take your time.']
};
export function questionDialogueReply(item,lv){
 const base=QUESTION_ANSWERS[item.id]?.models[lv];
 const detail=dialogueDetails[item.id];
 if(!base||!detail||!['A2','B1'].includes(lv))return base||null;
 const full=QUESTION_ANSWERS[item.id].models.A1;
 return {fr:full.fr+' '+detail[0],en:full.en+' '+detail[1]};
}
// Preserve every caption exchange and its saved ID; append one model pair for
// each canonical intent not already represented. Additional pairs use level models.
const captionIntentIds=new Set(EVERYDAY_QA.map(q=>q.intent));
export const CONTINUOUS_MISSING_INTENTS=QUESTION_INTENTS.filter(q=>!captionIntentIds.has(q.id));
export function questionContinuousPairs(lv){
 return [...EVERYDAY_QA,...CONTINUOUS_MISSING_INTENTS.map(q=>{
  const reply=questionDialogueReply(q,lv);
  return {id:'bank-'+q.id,intent:q.id,topic:q.topic,en:q.en,styles:q.styles,answer:reply.fr,answerEn:reply.en,source:[]}
 })];
}
export function questionAnswerModels(item,lv){return QUESTION_ANSWERS[item.id]?.models[lv]||null}
export function questionFollowUp(item,intents){const scenario=QUESTION_SCENARIOS.find(s=>s.topic===item.topic),all=intents.filter(q=>q.topic===item.topic),ids=scenario?.ids||all.map(q=>q.id),i=ids.indexOf(item.id),next=ids[(i+1)%ids.length];return intents.find(q=>q.id===next&&q.id!==item.id)||all.find(q=>q.id!==item.id)}
// A deliberate, limited set of phrase-formation examples. Learners can practise all
// three versions; the original Formation Lab keeps the broader verb/tense generator.
export const QUESTION_MISTAKES=[
 ['Do you speak French?','Est-ce que parlez-vous français ?','Est-ce que vous parlez français ?','After est-ce que, keep the subject before the verb. Do not combine it with inversion.'],
 ['Where do you live?','Où vous habitez-vous ?','Où habitez-vous ?','In inversion, put the subject after the verb only once.'],
 ['Can you help me?','Pouvez-vous m’aide ?','Pouvez-vous m’aider ?','After pouvoir, the second verb is an infinitive.'],
 ['What are you doing?','Que est-ce que vous faites ?','Qu’est-ce que vous faites ?','Que contracts to qu’ before est-ce.'],
 ['Who do you speak to?','Qui parlez-vous ?','À qui parlez-vous ?','Parler à requires à before qui.'],
 ['Where are your parents?','Où est vos parents ?','Où sont vos parents ?','Plural parents requires sont.'],
 ['What did you do?','Qu’avez-vous faire ?','Qu’avez-vous fait ?','Passé composé uses the past participle fait.'],
 ['Do you have children?','Est-ce que vous avez enfants ?','Est-ce que vous avez des enfants ?','Use des for an unspecified plural noun.']
].map(([en,wrong,correct,tip])=>({en,wrong,correct,tip}));
export const QUESTION_TRANSFORMS=[
 ['name','Vous vous appelez Alex.'],['french-speak','Vous parlez français.'],['languages','Vous parlez anglais et français.'],['live','Vous habitez à Mississauga.'],['work-place','Vous travaillez à Toronto.'],['children','Vous avez des enfants.'],['help','Vous pouvez m’aider.'],['wake','Vous vous levez à sept heures.'],['work-finish','Vous avez terminé votre travail.'],['home-tomorrow','Vous allez faire les courses demain.'],['learn-why','Vous apprenez le français pour le travail.'],['leisure-last','Vous êtes allé au parc la fin de semaine dernière.']
].map(([id,statement])=>({id,statement}));
