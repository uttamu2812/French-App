import {EVERYDAY_QA} from './everyday-qa-data.js';
import {BASIC_ITEMS} from './basics-data.js';
// Basics-only, reviewed fixed question variants. Stable IDs refer to existing
// entries, not new progress items. No generation of ungrammatical inversions.
const basicStyleRows={
'legacy':`3-11|Ça va ?|Comment est-ce que vous allez ?|Comment allez-vous ?
3-14|Tu t'appelles comment ?|Comment est-ce que tu t'appelles ?|Comment t'appelles-tu ?
3-23|Tu peux répéter ?|Est-ce que tu peux répéter ?|Peux-tu répéter ?
3-25|Les toilettes, c'est où ?|Où est-ce que se trouvent les toilettes ?|Où sont les toilettes ?
3-26|Ça coûte combien ?|Combien est-ce que ça coûte ?|Combien cela coûte-t-il ?`,
'v171':`0|Vous êtes qui ?|Qui est-ce que vous êtes ?|Qui êtes-vous ?
1|C'est quoi ?|Qu'est-ce que c'est ?|Qu'est-ce ?
2|Vous faites quoi ?|Qu'est-ce que vous faites ?|Que faites-vous ?
3|Vous habitez où ?|Où est-ce que vous habitez ?|Où habitez-vous ?
4|Vous allez où ?|Où est-ce que vous allez ?|Où allez-vous ?
5|Vous partez quand ?|Quand est-ce que vous partez ?|Quand partez-vous ?
6|Vous faites ça pourquoi ?|Pourquoi est-ce que vous faites ça ?|Pourquoi faites-vous cela ?
7|Vous vous appelez comment ?|Comment est-ce que vous vous appelez ?|Comment vous appelez-vous ?
8|Ça marche comment ?|Comment est-ce que ça marche ?|Comment cela marche-t-il ?
9|Il est quelle heure ?|Quelle heure est-ce qu'il est ?|Quelle heure est-il ?
10|On est quel jour ?|Quel jour est-ce que nous sommes ?|Quel jour sommes-nous ?
11|On est le combien ?|Quel jour du mois est-ce qu'on est ?|Quelle est la date ?
12|Vous avez un stylo ?|Est-ce que vous avez un stylo ?|Avez-vous un stylo ?
13|Vous voulez du café ?|Est-ce que vous voulez du café ?|Voulez-vous du café ?
14|Vous pouvez répéter ?|Est-ce que vous pouvez répéter ?|Pouvez-vous répéter ?
15|Vous parlez anglais ?|Est-ce que vous parlez anglais ?|Parlez-vous anglais ?
16|Vous comprenez ?|Est-ce que vous comprenez ?|Comprenez-vous ?
17|Vous êtes prêt ?|Est-ce que vous êtes prêt ?|Êtes-vous prêt ?
18|La gare, c'est où ?|Où est-ce que se trouve la gare ?|Où est la gare ?`,
'v175':`0|Vous avez quel âge ?|Quel âge est-ce que vous avez ?|Quel âge avez-vous ?
1|Vous venez d'où ?|D'où est-ce que vous venez ?|D'où venez-vous ?
2|Vous travaillez où ?|Où est-ce que vous travaillez ?|Où travaillez-vous ?
3|Vous parlez quelles langues ?|Quelles langues est-ce que vous parlez ?|Quelles langues parlez-vous ?
4|Vous avez des enfants ?|Est-ce que vous avez des enfants ?|Avez-vous des enfants ?
5|Vous avez des frères ou des sœurs ?|Est-ce que vous avez des frères ou des sœurs ?|Avez-vous des frères ou des sœurs ?
6|Votre famille va comment ?|Comment est-ce que votre famille va ?|Comment va votre famille ?
7|C'est quoi, votre numéro de téléphone ?|Quel numéro de téléphone est-ce que vous utilisez ?|Quel est votre numéro de téléphone ?
8|C'est quoi, votre adresse ?|À quelle adresse est-ce que vous habitez ?|Quelle est votre adresse ?
9|Ça s'écrit comment ?|Comment est-ce que ça s'écrit ?|Comment cela s'écrit-il ?
10|Ça veut dire quoi ?|Qu'est-ce que ça veut dire ?|Que veut dire cela ?
11|On dit ça comment en français ?|Comment est-ce qu'on dit ça en français ?|Comment dit-on ça en français ?
12|Vous pouvez parler plus lentement ?|Est-ce que vous pouvez parler plus lentement ?|Pouvez-vous parler plus lentement ?
13|Vous pouvez me montrer ?|Est-ce que vous pouvez me montrer ?|Pouvez-vous me montrer ?
14|Vous pouvez m'expliquer ?|Est-ce que vous pouvez m'expliquer ?|Pouvez-vous m'expliquer ?
15|Vous pouvez m'aider ?|Est-ce que vous pouvez m'aider ?|Pouvez-vous m'aider ?
16|Vous avez une minute ?|Est-ce que vous avez une minute ?|Avez-vous une minute ?
17|Vous avez compris ?|Est-ce que vous avez compris ?|Avez-vous compris ?
18|Vous parlez français ?|Est-ce que vous parlez français ?|Parlez-vous français ?
19|Vous apprenez le français ?|Est-ce que vous apprenez le français ?|Apprenez-vous le français ?
20|Vous allez bien ?|Est-ce que vous allez bien ?|Allez-vous bien ?
21|Vous êtes disponible ?|Est-ce que vous êtes disponible ?|Êtes-vous disponible ?
22|Vous êtes libre demain ?|Est-ce que vous êtes libre demain ?|Êtes-vous libre demain ?
23|Vous avez faim ?|Est-ce que vous avez faim ?|Avez-vous faim ?
24|Vous avez soif ?|Est-ce que vous avez soif ?|Avez-vous soif ?
25|Vous voulez manger quoi ?|Qu'est-ce que vous voulez manger ?|Que voulez-vous manger ?
26|Vous voulez boire quoi ?|Qu'est-ce que vous voulez boire ?|Que voulez-vous boire ?
27|Vous prenez du lait ?|Est-ce que vous prenez du lait ?|Prenez-vous du lait ?
28|Vous voulez autre chose ?|Est-ce que vous voulez autre chose ?|Voulez-vous autre chose ?
29|Je peux voir le menu ?|Est-ce que je peux voir le menu ?|Puis-je voir le menu ?
30|Je peux avoir de l'eau ?|Est-ce que je peux avoir de l'eau ?|Puis-je avoir de l'eau ?
31|C'est quoi, ce plat ?|Qu'est-ce que c'est, ce plat ?|Quel est ce plat ?
32|C'est épicé ?|Est-ce que c'est épicé ?|Est-ce épicé ?
33|Je peux avoir l'addition, s'il vous plaît ?|Est-ce que je peux avoir l'addition, s'il vous plaît ?|Puis-je avoir l'addition, s'il vous plaît ?
34|Ce manteau coûte combien ?|Combien est-ce que ce manteau coûte ?|Combien coûte ce manteau ?
35|Vous acceptez les cartes ?|Est-ce que vous acceptez les cartes ?|Acceptez-vous les cartes ?
36|Je peux essayer cette robe ?|Est-ce que je peux essayer cette robe ?|Puis-je essayer cette robe ?
37|Vous avez une autre taille ?|Est-ce que vous avez une autre taille ?|Avez-vous une autre taille ?
38|Vous avez une autre couleur ?|Est-ce que vous avez une autre couleur ?|Avez-vous une autre couleur ?
39|Je peux payer où ?|Où est-ce que je peux payer ?|Où puis-je payer ?
40|C'est ouvert ?|Est-ce que c'est ouvert ?|Est-ce ouvert ?
41|Vous ouvrez à quelle heure ?|À quelle heure est-ce que vous ouvrez ?|À quelle heure ouvrez-vous ?
42|Vous fermez à quelle heure ?|À quelle heure est-ce que vous fermez ?|À quelle heure fermez-vous ?
43|L'arrêt d'autobus, c'est où ?|Où est-ce que se trouve l'arrêt d'autobus ?|Où est l'arrêt d'autobus ?
44|La pharmacie, c'est où ?|Où est-ce que se trouve la pharmacie ?|Où est la pharmacie ?
45|L'entrée, c'est où ?|Où est-ce que se trouve l'entrée ?|Où est l'entrée ?
46|La sortie, c'est où ?|Où est-ce que se trouve la sortie ?|Où est la sortie ?
47|C'est loin ?|Est-ce que c'est loin ?|Est-ce loin ?
48|C'est à gauche ou à droite ?|Est-ce que c'est à gauche ou à droite ?|Est-ce à gauche ou à droite ?
49|Je dois prendre quel autobus ?|Quel autobus est-ce que je dois prendre ?|Quel autobus dois-je prendre ?
50|Je dois descendre à quelle station ?|À quelle station est-ce que je dois descendre ?|À quelle station dois-je descendre ?
51|Ça prend combien de temps ?|Combien de temps est-ce que ça prend ?|Combien de temps cela prend-il ?
52|Le train arrive quand ?|Quand est-ce que le train arrive ?|Quand arrive le train ?
53|Le cours commence à quelle heure ?|À quelle heure est-ce que le cours commence ?|À quelle heure commence le cours ?
54|Le travail finit à quelle heure ?|À quelle heure est-ce que le travail finit ?|À quelle heure finit le travail ?
55|On est en quel mois ?|En quel mois est-ce que nous sommes ?|En quel mois sommes-nous ?
56|Votre anniversaire, c'est quand ?|Quand est-ce que c'est, votre anniversaire ?|Quand est votre anniversaire ?
57|Il fait quel temps ?|Quel temps est-ce qu'il fait ?|Quel temps fait-il ?
58|Il pleut ?|Est-ce qu'il pleut ?|Pleut-il ?
59|Il neige ?|Est-ce qu'il neige ?|Neige-t-il ?
60|Il fait froid dehors ?|Est-ce qu'il fait froid dehors ?|Fait-il froid dehors ?
61|Vous faites quoi ce soir ?|Qu'est-ce que vous faites ce soir ?|Que faites-vous ce soir ?
62|Vous aimez faire quoi ?|Qu'est-ce que vous aimez faire ?|Qu'aimez-vous faire ?
63|Vous aimez le sport ?|Est-ce que vous aimez le sport ?|Aimez-vous le sport ?
64|Vous regardez la télé ?|Est-ce que vous regardez la télé ?|Regardez-vous la télé ?
65|Vous voulez aller où ?|Où est-ce que vous voulez aller ?|Où voulez-vous aller ?
66|Vous voulez partir quand ?|Quand est-ce que vous voulez partir ?|Quand voulez-vous partir ?
67|Vous venez avec qui ?|Avec qui est-ce que vous venez ?|Avec qui venez-vous ?
68|C'est qui, cette personne ?|Qui est-ce que c'est, cette personne ?|Qui est cette personne ?
69|Vous êtes ici pourquoi ?|Pourquoi est-ce que vous êtes ici ?|Pourquoi êtes-vous ici ?
70|Vous apprenez le français pourquoi ?|Pourquoi est-ce que vous apprenez le français ?|Pourquoi apprenez-vous le français ?
71|Vous allez au travail comment ?|Comment est-ce que vous allez au travail ?|Comment allez-vous au travail ?
72|Vous avez besoin d'aide ?|Est-ce que vous avez besoin d'aide ?|Avez-vous besoin d'aide ?
73|Vous avez mal où ?|Où est-ce que vous avez mal ?|Où avez-vous mal ?
74|Vous avez un rendez-vous ?|Est-ce que vous avez un rendez-vous ?|Avez-vous un rendez-vous ?
75|Tout va bien ?|Est-ce que tout va bien ?|Tout va-t-il bien ?
76|On commence ?|Est-ce qu'on commence ?|Commençons-nous ?
77|On y va ?|Est-ce qu'on y va ?|Y allons-nous ?
78|C'est à qui ?|À qui est-ce que c'est ?|À qui est-ce ?
79|Vous pouvez attendre un instant ?|Est-ce que vous pouvez attendre un instant ?|Pouvez-vous attendre un instant ?`
};
const basicStyleNotes={
 'basic-3-11':'The first is a casual greeting; the other two address someone politely using vous.',
 'basic-v171-questions-1':'Qu’est-ce ? is very formal and uncommon in conversation.',
 'basic-v171-questions-6':'Pourquoi ? alone means “Why?”; the three examples supply a context: “Why are you doing that?”',
 'basic-v171-questions-11':'The everyday equivalent asks for the day of the month.',
 'basic-v171-questions-17':'Use prête when addressing a woman.',
 'basic-v175-questions-7':'The est-ce que version asks which phone number the person uses.',
 'basic-v175-questions-8':'The est-ce que version asks the address where the person lives.',
 'basic-v175-questions-29':'With je, puis-je is the conventional inversion of pouvoir.',
 'basic-v175-questions-30':'With je, puis-je is the conventional inversion of pouvoir.',
 'basic-v175-questions-33':'The original short request is expanded into a complete question in each style.',
 'basic-v175-questions-36':'With je, puis-je is the conventional inversion of pouvoir.',
 'basic-v175-questions-39':'With je, puis-je is the conventional inversion of pouvoir.',
 'basic-v175-questions-68':'The est-ce que form is also conversational here; the inversion is the neutral written form.',
 'basic-v175-questions-76':'On is usual in speech; formal inversion uses nous.',
 'basic-v175-questions-77':'On is usual in speech; formal inversion uses nous.',
 'basic-v175-questions-78':'The inversion sounds formal; c’est à qui is usual in conversation.'
};
export const BASIC_QUESTION_STYLES=Object.fromEntries(Object.entries(basicStyleRows).flatMap(([version,rows])=>rows.split('\n').map(line=>{
 const [index,spoken,standard,inversion]=line.split('|');
 const id=version==='legacy'?'basic-'+index:'basic-'+version+'-questions-'+index;
 return [id,{spoken,standard,inversion,note:basicStyleNotes[id]||''}];
})));
export const BASIC_QUESTION_STYLE_LABELS=[['spoken','Everyday speech'],['standard','Est-ce que'],['inversion','Inversion']];

for(const x of EVERYDAY_QA){const id='basic-qa-'+x.id;if(BASIC_ITEMS.some(b=>b.id===id))BASIC_QUESTION_STYLES[id]={...x.styles,note:'All three questions can use the same model reply.'};}
