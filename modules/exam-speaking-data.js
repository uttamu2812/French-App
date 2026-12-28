// Original learning examples organized around the six themes in the supplied
// TCF Task 1 screenshots. Not an official examiner question list.
export const EXAM_SPEAKING_TOPICS = [
 {id:'identity',title:'Identity & where you live',fr:'Identité et lieu de vie',cue:'Name · origin · current city · why you live there',template:'Je m’appelle [prénom]. Je viens de [pays] et j’habite à [ville] depuis [durée].',en:'My name is [first name]. I come from [country] and I have lived in [city] for [length of time].',example:'Je m’appelle Alex. Je viens du Maroc et j’habite à Ottawa depuis deux ans.',exampleEn:"My name is Alex. I come from Morocco and have lived in Ottawa for two years."},
 {id:'work',title:'Work or study',fr:'Travail ou études',cue:'Role or studies · what you enjoy · one useful quality',template:'Je travaille comme [métier] / J’étudie [matière]. Ce que j’aime, c’est [activité]. Il faut être [qualité].',en:'I work as [job] / I study [subject]. What I like is [activity]. You need to be [quality].',example:'Je travaille dans un magasin. J’aime aider les clients. Il faut être patient.',exampleEn:"I work in a store. I like helping customers. You need to be patient."},
 {id:'french',title:'Learning French',fr:'Apprentissage du français',cue:'Your motivation · how you practise · your next goal',template:'J’apprends le français pour [objectif]. Chaque jour, je [activité]. Je voudrais [objectif].',en:'I am learning French to [goal]. Every day, I [activity]. I would like to [goal].',example:'J’apprends le français pour communiquer au Canada. Chaque jour, j’écoute des dialogues. Je voudrais parler avec plus de confiance.',exampleEn:"I am learning French to communicate in Canada. Every day I listen to dialogues. I would like to speak more confidently."},
 {id:'family',title:'Family',fr:'Ma famille',cue:'Who is in your family · how you keep in touch · shared activities',template:'Dans ma famille, nous sommes [nombre] personnes. Nous aimons [activité] ensemble. Nous restons en contact par [moyen].',en:'There are [number] people in my family. We enjoy [activity] together. We keep in touch by [method].',example:'Dans ma famille, nous sommes trois. Nous aimons cuisiner ensemble et nous parlons souvent au téléphone.',exampleEn:"There are three of us in my family. We like cooking together and often talk on the phone."},
 {id:'leisure',title:'Leisure & daily life',fr:'Loisirs et quotidien',cue:'Two hobbies · when you do them · why you like them',template:'Pendant mon temps libre, j’aime [activité] et [activité]. Cela me permet de [bénéfice].',en:'In my free time, I like [activity] and [activity]. That allows me to [benefit].',example:'Pendant mon temps libre, j’aime marcher et lire. Cela m’aide à me détendre.',exampleEn:"In my free time, I like walking and reading. It helps me relax."},
 {id:'plans',title:'Future plans & personality',fr:'Projets et personnalité',cue:'A future plan · two qualities · a skill you want to improve',template:'À l’avenir, j’aimerais [projet]. Je suis [qualité] et [qualité]. Je voudrais améliorer [compétence].',en:'In the future, I would like to [plan]. I am [quality] and [quality]. I would like to improve [skill].',example:'À l’avenir, j’aimerais trouver un nouveau travail. Je suis curieux et calme. Je voudrais améliorer mon français.',exampleEn:"In the future I would like to find a new job. I am curious and calm. I would like to improve my French."}
];
// Each entry: stable ID, French question, English meaning, original model reply,
// English meaning of reply. Model replies are examples, never expected answers.
const examQuestionRows = [
 ['identity',[
 ['01','Comment vous appelez-vous ?','What is your name?','Je m’appelle Alex.','My name is Alex.'],
 ['02','Quel âge avez-vous ?','How old are you?','J’ai trente ans.','I am thirty years old.'],
 ['03','D’où venez-vous ?','Where are you from?','Je viens du Maroc.','I come from Morocco.'],
 ['04','Depuis combien de temps vivez-vous au Canada ?','How long have you lived in Canada?','Je vis au Canada depuis deux ans.','I have lived in Canada for two years.'],
 ['05','Pourquoi avez-vous choisi de venir au Canada ?','Why did you choose to come to Canada?','J’ai choisi le Canada pour le travail et pour découvrir un nouveau pays.','I chose Canada for work and to discover a new country.'],
 ['06','Où habitez-vous actuellement ?','Where do you live now?','J’habite à Ottawa, près du centre-ville.','I live in Ottawa, near downtown.'],
 ['07','Qu’aimez-vous le plus dans votre ville ?','What do you like most about your city?','J’aime les parcs et les transports. Je peux me déplacer facilement.','I like the parks and public transit. I can get around easily.']]],
 ['work',[
 ['01','Que faites-vous dans la vie ?','What do you do for a living?','Je travaille dans un magasin.','I work in a store.'],
 ['02','Dans quel domaine travaillez-vous ou étudiez-vous ?','What field do you work or study in?','Je travaille dans le commerce.','I work in retail.'],
 ['03','Pourquoi avez-vous choisi ce métier ou ces études ?','Why did you choose this job or these studies?','J’aime parler avec les gens et apprendre de nouvelles choses.','I like talking to people and learning new things.'],
 ['04','Qu’est-ce qui vous plaît le plus dans votre travail ou vos études ?','What do you like most about your work or studies?','J’aime aider les clients et travailler en équipe.','I like helping customers and working in a team.'],
 ['05','Comment se passe une journée normale pour vous ?','What is a typical day like for you?','Je commence le travail le matin. Le soir, je rentre chez moi.','I start work in the morning. In the evening, I go home.'],
 ['06','Quelles qualités sont importantes dans votre domaine ?','What qualities are important in your field?','Il faut être patient, organisé et poli.','You need to be patient, organized and polite.'],
 ['07','Aimeriez-vous continuer vos études ? Pourquoi ?','Would you like to continue studying? Why?','Oui, j’aimerais apprendre de nouvelles choses pour mon travail.','Yes, I would like to learn new things for my work.']]],
 ['french',[
 ['01','Pourquoi apprenez-vous le français ?','Why are you learning French?','J’apprends le français pour communiquer au Canada.','I am learning French to communicate in Canada.'],
 ['02','Depuis quand étudiez-vous le français ?','How long have you studied French?','J’étudie le français depuis six mois.','I have studied French for six months.'],
 ['03','Comment pratiquez-vous le français chaque jour ?','How do you practise French every day?','J’écoute des dialogues et je répète les phrases.','I listen to dialogues and repeat sentences.'],
 ['04','Qu’est-ce qui est le plus difficile pour vous en français ?','What is most difficult for you in French?','La prononciation est difficile, surtout les sons que je ne connais pas.','Pronunciation is hard, especially sounds I do not know.'],
 ['05','Préférez-vous apprendre avec des vidéos ou des livres ? Pourquoi ?','Do you prefer learning with videos or books? Why?','Je préfère les vidéos parce que je peux écouter et répéter.','I prefer videos because I can listen and repeat.'],
 ['06','Avez-vous déjà parlé français au travail ou avec des amis ?','Have you ever spoken French at work or with friends?','Oui, je dis souvent bonjour et je pose des questions simples.','Yes, I often say hello and ask simple questions.'],
 ['07','Comment le français pourrait-il vous aider à l’avenir ?','How could French help you in the future?','Le français pourrait m’aider à trouver un travail et à rencontrer des gens.','French could help me find a job and meet people.']]],
 ['family',[
 ['01','Combien de personnes y a-t-il dans votre famille ?','How many people are there in your family?','Nous sommes trois dans ma famille.','There are three of us in my family.'],
 ['02','Où habitent les membres de votre famille ?','Where do your family members live?','Une partie de ma famille habite au Canada et le reste vit au Maroc.','Part of my family lives in Canada and the rest lives in Morocco.'],
 ['03','Êtes-vous proche de votre famille ?','Are you close to your family?','Oui, ma famille est très importante pour moi.','Yes, my family is very important to me.'],
 ['04','Comment restez-vous en contact avec votre famille ?','How do you stay in touch with your family?','Nous nous appelons et nous envoyons des messages.','We call each other and send messages.'],
 ['05','À quelle fréquence parlez-vous à votre famille ?','How often do you speak with your family?','Je parle à ma famille tous les jours.','I talk to my family every day.'],
 ['06','Qu’aimez-vous faire quand vous êtes en famille ?','What do you like to do when you are with family?','Nous aimons cuisiner et nous promener ensemble.','We like cooking and going for walks together.'],
 ['07','Qui vous soutient le plus dans votre famille ? Pourquoi ?','Who supports you most in your family? Why?','Ma sœur me soutient. Elle m’écoute et me donne des conseils.','My sister supports me. She listens to me and gives me advice.']]],
 ['leisure',[
 ['01','Que faites-vous pendant votre temps libre ?','What do you do in your free time?','J’aime lire et marcher dans le parc.','I like reading and walking in the park.'],
 ['02','Préférez-vous sortir ou rester à la maison ? Pourquoi ?','Do you prefer going out or staying home? Why?','Je préfère sortir pour voir mes amis et prendre l’air.','I prefer going out to see my friends and get some fresh air.'],
 ['03','Quel type de films aimez-vous regarder ?','What kind of movies do you like watching?','J’aime les comédies parce qu’elles me font rire.','I like comedies because they make me laugh.'],
 ['04','Aimez-vous découvrir de nouveaux restaurants ?','Do you like discovering new restaurants?','Oui, j’aime goûter des plats différents.','Yes, I like trying different dishes.'],
 ['05','Que faites-vous généralement le week-end ?','What do you usually do on weekends?','Je fais les courses et je passe du temps avec mes amis.','I do the shopping and spend time with my friends.'],
 ['06','Avec qui passez-vous votre temps libre ?','Who do you spend your free time with?','Je passe mon temps libre avec ma famille ou mes amis.','I spend my free time with my family or friends.'],
 ['07','Pourquoi est-il important de prendre du temps pour soi ?','Why is it important to take time for yourself?','C’est important pour se détendre et avoir de l’énergie.','It is important for relaxing and having energy.']]],
 ['plans',[
 ['01','Quels sont vos projets pour les prochaines années ?','What are your plans for the coming years?','J’aimerais améliorer mon français et trouver un nouveau travail.','I would like to improve my French and find a new job.'],
 ['02','Aimeriez-vous évoluer dans votre métier ? Comment ?','Would you like to advance in your career? How?','Oui, je voudrais apprendre à gérer une équipe.','Yes, I would like to learn how to manage a team.'],
 ['03','Où aimeriez-vous vivre à l’avenir ?','Where would you like to live in the future?','J’aimerais vivre dans une ville calme au Canada.','I would like to live in a quiet city in Canada.'],
 ['04','Quelles compétences aimeriez-vous développer ?','What skills would you like to develop?','Je voudrais mieux parler français et apprendre à utiliser de nouveaux outils.','I would like to speak French better and learn to use new tools.'],
 ['05','Comment vous décririez-vous en trois mots ?','How would you describe yourself in three words?','Je suis calme, curieux et organisé.','I am calm, curious and organized.'],
 ['06','Quel est votre plus grand objectif personnel ?','What is your biggest personal goal?','Mon objectif est de parler français avec confiance.','My goal is to speak French confidently.'],
 ['07','Que feriez-vous si vous aviez plus de temps libre ?','What would you do if you had more free time?','Je voyagerais plus souvent et je passerais plus de temps avec ma famille.','I would travel more often and spend more time with my family.']]]
];
export const EXAM_SPEAKING_QUESTIONS=examQuestionRows.flatMap(([topic,rows])=>rows.map(([id,fr,en,reply,replyEn])=>({id:'tcf1-'+topic+'-'+id,topic,fr,en,reply,replyEn})));
export const EXAM_TASK1_SECONDS=120;
