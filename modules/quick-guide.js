import {FOUNDATION_VERBS} from './foundations-data.js';
import {FD_TENSES,FD_SUBJECTS,fdConjugate} from './foundations.js';

// Reference content only: no level filtering, assessment or progress writes.
const qgFrench=(fr,en='',audio=true)=>({fr,en,audio});
const qgTable=(title,headers,rows,note='')=>({title,headers,rows,note});
const qgSubjects=['je','tu','il','nous','vous','ils'];
const qgSubjectLabels=['je','tu','il / elle / on','nous','vous','ils / elles'];
const qgFind=fr=>FOUNDATION_VERBS.find(v=>v.fr===fr);
const qgModels=['parler','finir','attendre'];
const qgIrregular=['être','avoir','aller','faire','pouvoir','vouloir','devoir','venir','prendre'];
const qgForms=(subject,verbs,tense)=>verbs.map(v=>qgFrench(fdConjugate(qgFind(v),subject,tense)));
const qgPresentEndings=[['-e','-is','-s'],['-es','-is','-s'],['-e','-it','—'],['-ons','-issons','-ons'],['-ez','-issez','-ez'],['-ent','-issent','-ent']];
const qgTenseRules=[
 ['Present','Stem + present endings','I speak / finish / wait'],
 ['Completed past','Present of avoir or être + past participle','I spoke / finished / waited'],
 ['Imperfect','Nous present stem without -ons + imperfect endings','I used to speak / finish / wait'],
 ['Near future','Present of aller + infinitive','I am going to speak / finish / wait'],
 ['Simple future','Infinitive (drop final e on -re) + future endings','I will speak / finish / wait'],
 ['Conditional','Future stem + imperfect endings','I would speak / finish / wait']
];
// Full six-tense models; all nine pronouns get their actual spoken form.
const qgMatrixLabels=['-ER · parler (to speak)','-IR · finir (to finish)','-RE · attendre (to wait)'];
const qgMatrixNotes=[
 'Present stem parl-; imperfect stem parl-; future/conditional stem parler-; past participle parlé.',
 'Present stem fin-; plural and imperfect stem finiss-; future/conditional stem finir-; past participle fini.',
 'Present stem attend-; imperfect stem attend-; future/conditional stem attendr- (drop final e); past participle attendu.'
];
const qgMatrixTables=qgModels.map((verb,i)=>({
 ...qgTable(qgMatrixLabels[i],['Pronoun',...FD_TENSES.map(([,fr,en])=>fr+' · '+en)],
 FD_SUBJECTS.map(([subject,en])=>[qgFrench(subject,en,false),...FD_TENSES.map(([tense])=>qgFrench(fdConjugate(qgFind(verb),subject,tense)))]),qgMatrixNotes[i]),
 matrix:verb
}));
export const QUICK_GUIDE=[
 {id:'verbs',label:'Verbs & tenses',intro:'Compare regular patterns first, then check common irregular forms. All examples use standard French.',tables:[
 qgTable('Regular verbs · present tense',['Subject','-ER · parler (speak)','-IR · finir (finish)','-RE · attendre (wait)'],qgSubjects.map((s,i)=>[qgFrench(qgSubjectLabels[i],'',false),...qgForms(s,qgModels,'present')]),'Remove -er, -ir or -re to find the stem of these regular models. The finir pattern applies to second-group -ir verbs, not all -ir verbs. Attendre is a common regular -re pattern, not a rule for every -re verb.'),
 qgTable('Present endings at a glance',['Subject','-ER','-IR (finir)','-RE (attendre)'],qgSubjects.map((s,i)=>[qgFrench(qgSubjectLabels[i],'',false),...qgPresentEndings[i]]),'— means no added ending for third-person singular: il attend.'),
 qgTable('Six tenses side by side · je',['Tense','Build rule','parler','finir','attendre','English'],FD_TENSES.map(([t,fr],i)=>[qgFrench(fr,qgTenseRules[i][0],false),qgTenseRules[i][1],...qgForms('je',qgModels,t),qgTenseRules[i][2]]),'Regular past participles: -er → -é, second-group -ir → -i, attendre-type -re → -u. Être has the imperfect stem ét-.'),
 qgTable('Imperfect, future & conditional endings',['Subject','Imperfect','Future','Conditional'],qgSubjects.map((s,i)=>[qgFrench(qgSubjectLabels[i],'',false),['-ais','-ais','-ait','-ions','-iez','-aient'][i],['-ai','-as','-a','-ons','-ez','-ont'][i],['-ais','-ais','-ait','-ions','-iez','-aient'][i]])),
 ...qgMatrixTables,
 qgTable('High-frequency irregular verbs · present',['Subject','être (be)','avoir (have)','aller (go)','faire (do/make)'],qgSubjects.map((s,i)=>[qgFrench(qgSubjectLabels[i],'',false),...qgForms(s,qgIrregular.slice(0,4),'present')])),
 qgTable('Modal & common irregular verbs · present',['Subject','pouvoir (can)','vouloir (want)','devoir (must)','venir (come)','prendre (take)'],qgSubjects.map((s,i)=>[qgFrench(qgSubjectLabels[i],'',false),...qgForms(s,qgIrregular.slice(4),'present')])),
 qgTable('Irregular future stems & past participles',['Verb','Future stem','Past participle'],qgIrregular.map(v=>[qgFrench(v,qgFind(v).en),qgFind(v).future+'-',qgFrench(qgFind(v).pp)])),
 qgTable('Exceptions & agreement',['Rule','Example'],[
 ['-ger: keep e before a/o when needed',qgFrench('Nous mangeons.','We eat.')],
 ['-cer: use ç before a/o when needed',qgFrench('Nous commençons.','We start.')],
 ['Some -ir verbs are irregular',qgFrench('Je pars. Nous partons.','I leave. We leave.')],
 ['Aller is irregular despite -er',qgFrench('Je vais au travail.','I go to work.')],
 ['Most verbs take avoir in the completed past',qgFrench("J’ai travaillé.",'I worked.')],
 ['Some verbs and all reflexive verbs use être',qgFrench('Elle est arrivée.','She arrived.')],
 ['With être, non-reflexive participles agree with the subject',qgFrench('Elles sont arrivées.','They arrived.')],
 ['Reflexive agreement depends on direct object placement',qgFrench('Elle s’est lavée.','She washed herself.')],
 ['With avoir, usually no agreement unless the direct object precedes the verb',qgFrench('Elle a mangé.','She ate.')]])
 ],links:[['qglesson:a1-conjugation-er-verbs','-ER verbs'],['qglesson:a2-present-tense-ir-re-irregular','-IR, -RE & irregular verbs'],['qglesson:a2-past-what-i-did','Passé composé'],['qglesson:a2-future-going-to-will','Future tenses'],['qglesson:b1-imperfect-used-to-was','Imparfait'],['qglesson:b1-conditional-polite-and-what-if','Conditionnel'],['qgpractice:verbs','Practise verb tenses']]},
 {id:'articles',label:'Articles',intro:'Learn nouns with their article. The article changes with gender, number, sound and meaning.',tables:[
 qgTable('Definite, indefinite & partitive',['Use','Masculine','Feminine','Before vowel / mute h','Plural'],[
 ['Specific / general (the)',qgFrench('le livre','the book'),qgFrench('la table','the table'),qgFrench("l’école",'the school'),qgFrench('les livres','the books')],
 ['One / some (a, an)',qgFrench('un livre','a book'),qgFrench('une table','a table'),qgFrench('une école','a school'),qgFrench('des livres','some books')],
 ['Unspecified quantity (some)',qgFrench('du pain','some bread'),qgFrench('de la soupe','some soup'),qgFrench("de l’eau",'some water'),qgFrench('des fruits','some fruit')]]),
 qgTable('Contractions & elision',['Pattern','Example'],[
 ['à + le → au',qgFrench('Je vais au marché.','I am going to the market.')],
 ['à + les → aux',qgFrench('Je parle aux enfants.','I speak to the children.')],
 ['de + le → du',qgFrench('Je viens du marché.','I come from the market.')],
 ['de + les → des',qgFrench('Je parle des enfants.','I talk about the children.')],
 ['la / le → l’ before vowel or mute h; no contraction with à la, de la',qgFrench("Je vais à l’école.",'I go to school.')],
 ['de → d’ before vowel or mute h; d’ is not a separate article',qgFrench("J’ai besoin d’eau.",'I need water.')],
 ['Negative indefinite/partitive → de or d’ (usually)',qgFrench("Je n’ai pas de voiture.",'I don’t have a car.')],
 ['After être, keep the indefinite/partitive article',qgFrench("Ce n’est pas un problème.",'It is not a problem.')],
 ['Aspirated h blocks elision',qgFrench('le haricot','the bean')]])
 ],links:[['qglesson:a1-articles','Articles'],['qglesson:a1-v14-partitive','Partitive articles'],['qglesson:a0-v14-liaison','Liaison & elision'],['qgpractice:articles','Practise articles']]},
 {id:'preposition-choice',label:'À, de, en & contractions',intro:'Choose the meaning first, then the noun’s article. Do not memorize au and du as having only one English translation.',tables:[
 qgTable('1. Start here · what do you mean?',['I want to say…','Choose','French example'],[
 ['To / at a place, time or person','à (then combine with the article if needed)',qgFrench('Je vais à la gare.','I am going to the station.')],
 ['From or about','de (then combine with the article if needed)',qgFrench('Je viens du travail.','I come from work.')],
 ['Of / belonging to (possession)','de (often + person or article)',qgFrench('C’est le livre du professeur.','It is the teacher’s book.')],
 ['Some (unspecified quantity)','du / de la / de l’ / des',qgFrench('Je bois de l’eau.','I drink some water.')],
 ['In/to a country that takes en; by transport; in a language','en',qgFrench('Je vais en France.','I am going to France.')],
 ['Inside a specific place or after a future delay','dans',qgFrench('Je suis dans la maison.','I am inside the house.')],
 ['At/to someone’s place or a professional’s office','chez',qgFrench('Je vais chez le médecin.','I am going to the doctor’s.')],
 ['On a surface','sur',qgFrench('Le livre est sur la table.','The book is on the table.')]],'À and de often depend on the verb or expression, not a word-for-word English translation. En also has a separate use as a pronoun; see the last table.'),
 qgTable('2. Match the article · the four patterns',['Noun with the','To / at the (à)','From / of the (de)','Some (quantity)'],[
 [qgFrench('le marché','masculine singular'),qgFrench('au marché','à + le → au'),qgFrench('du marché','de + le → du'),qgFrench('du pain','some bread')],
 [qgFrench('la gare','feminine singular'),qgFrench('à la gare','à + la → à la'),qgFrench('de la gare','de + la → de la'),qgFrench('de la soupe','some soup')],
 [qgFrench('l’école','vowel / mute h, either gender'),qgFrench('à l’école','à + l’ → à l’'),qgFrench('de l’école','de + l’ → de l’'),qgFrench('de l’eau','some water')],
 [qgFrench('les magasins','plural, either gender'),qgFrench('aux magasins','à + les → aux'),qgFrench('des magasins','de + les → des'),qgFrench('des pommes','some apples')]],'Contract only these four article combinations: à + le, à + les, de + le, de + les. Never write à le, à les, de le or de les when le/les is the definite article before a noun. À la, de la, à l’ and de l’ stay separate.'),
 qgTable('3. Same words, different meanings · compare the whole sentence',['Destination / recipient (à)','Origin / topic (de)','Quantity / indefinite (some)'],[
 [qgFrench('Je vais au café.','I am going to the café.'),qgFrench('Je viens du café.','I come from the café.'),qgFrench('Je bois du café.','I drink some coffee.')],
 [qgFrench('Je vais à la ferme.','I am going to the farm.'),qgFrench('Je viens de la ferme.','I come from the farm.'),qgFrench('Je mange de la soupe.','I am eating some soup.')],
 [qgFrench('Je vais à l’école.','I am going to school.'),qgFrench('Je viens de l’école.','I come from school.'),qgFrench('Je bois de l’eau.','I drink some water.')],
 [qgFrench('Je parle aux enfants.','I speak to the children.'),qgFrench('Je parle des enfants.','I talk about the children.'),qgFrench('J’ai des enfants.','I have children.')]],'Du, de la and de l’ can mean “from/of the” OR “some.” Des can mean “of/from the” OR an indefinite plural (some). The verb and meaning tell you which.'),
 qgTable('4. When to use de, d’, de l’, un or une',['Situation','French example'],[
 ['After a quantity or measure: de + consonant',qgFrench('Je bois beaucoup de café.','I drink a lot of coffee.')],
 ['Before a vowel or mute h, bare de becomes d’',qgFrench('Un verre d’eau.','A glass of water.')],
 ['Some water, with the partitive article: de l’',qgFrench('Je veux de l’eau.','I want some water.')],
 ['A specific origin with l’: keep de l’',qgFrench('Je rentre de l’école.','I come home from school.')],
 ['In a negative, indefinite/partitive usually becomes de or d’',qgFrench('Je ne bois pas de café.','I do not drink coffee.')],
 ['Before a vowel in the negative: d’',qgFrench('Je n’ai pas d’argent.','I have no money.')],
 ['Definite article stays after negation',qgFrench('Je n’aime pas le café.','I do not like coffee.')],
 ['After être, keep the indefinite/partitive article',qgFrench('Ce n’est pas du café.','That is not coffee.')],
 ['One countable item: un / une; à un / à une do not contract',qgFrench('Je parle à un ami.','I am talking to a friend.')],
 ['de + un / une elides to d’un / d’une',qgFrench('Je parle d’un ami.','I am talking about a friend.')],
 ['Feminine example: à une / d’une',qgFrench('Je parle d’une amie.','I am talking about a female friend.')]],'D’ is simply de with its e removed; d’ is not a separate article. De l’ is de + l’, or the partitive. Before an aspirated h, do not elide: le haricot, les haricots.'),
 qgTable('5. Places · which preposition with each destination?',['Place type','To / at / in','From'],[
 ['City (normally à / de)',qgFrench('à Toronto','in/to Toronto'),qgFrench('de Toronto','from Toronto')],
 ['Masculine country, consonant at start',qgFrench('au Canada','in/to Canada'),qgFrench('du Canada','from Canada')],
 ['Feminine country',qgFrench('en France','in/to France'),qgFrench('de France','from France')],
 ['Country with initial vowel (including many masculine countries)',qgFrench('en Inde','in/to India'),qgFrench('d’Inde','from India')],
 ['Plural country',qgFrench('aux États-Unis','in/to the United States'),qgFrench('des États-Unis','from the United States')],
 ['Canadian province of Québec',qgFrench('au Québec','in/to Québec province'),qgFrench('du Québec','from Québec province')],
 ['Québec City (city pattern)',qgFrench('à Québec','in/to Québec City'),qgFrench('de Québec','from Québec City')],
 ['Person / professional’s place',qgFrench('chez le médecin','at/to the doctor’s'),qgFrench('de chez le médecin','from the doctor’s')]],'These are the common geographic patterns; some place names have exceptions. Avec (with) describes company rather than a destination.'),
 qgTable('6. En, dans, à, chez and sur · common contrasts',['Use','French + English','Why'],[
 ['Country / region',qgFrench('Je vis en France.','I live in France.'),'Country convention, not inside a specific room.'],
 ['Inside a particular place',qgFrench('Je suis dans la cuisine.','I am in the kitchen.'),'Physical interior; use the article.'],
 ['At the location (not necessarily inside)',qgFrench('Je suis à la gare.','I am at the station.'),'General location.'],
 ['At someone’s home / workplace',qgFrench('Je suis chez moi.','I am at home.'),'Chez + person or business / professional.'],
 ['Surface',qgFrench('Le livre est sur la table.','The book is on the table.'),'On top of a surface.'],
 ['By transport',qgFrench('Je vais en train.','I go by train.'),'En train, en voiture, en avion; à pied, à vélo.'],
 ['On foot',qgFrench('Je vais à pied.','I go on foot.'),'Fixed expression with à.'],
 ['By bicycle',qgFrench('Je vais à vélo.','I go by bicycle.'),'Another common expression with à.'],
 ['Language',qgFrench('Je parle en français.','I speak in French.'),'En + language to describe the language used; parler français is also correct.'],
 ['Month or season',qgFrench('Je pars en janvier.','I leave in January.'),'En + month; en été, en automne, en hiver.'],
 ['Spring (exception)',qgFrench('Je voyage au printemps.','I travel in spring.'),'Au printemps, not en printemps.'],
 ['Material',qgFrench('Une table en bois.','A wooden table / a table made of wood.'),'En + material.'],
 ['Specific clock time',qgFrench('Je pars à huit heures.','I leave at eight o’clock.'),'À + exact time.'],
 ['Time needed to finish',qgFrench('Je termine en dix minutes.','I finish in ten minutes.'),'Duration to complete an action.'],
 ['Time until a future event',qgFrench('Je pars dans dix minutes.','I leave in ten minutes.'),'Delay before the event starts.'],
 ['While/by doing (more advanced)',qgFrench('J’apprends en écoutant.','I learn by listening.'),'En + present participle expresses how or while doing something.']], 'English “in” can become en, dans, à or au depending on the situation.'),
 qgTable('7. Learn common verbs with their preposition',['Verb pattern','French example'],[
 ['parler à + person → speak to',qgFrench('Je parle à mon ami.','I speak to my friend.')],
 ['parler de + topic → talk about',qgFrench('Je parle de mon travail.','I talk about my work.')],
 ['penser à → think about / of',qgFrench('Je pense à mon travail.','I think about my work.')],
 ['avoir besoin de → need',qgFrench('J’ai besoin d’aide.','I need help.')],
 ['commencer à + infinitive → start to',qgFrench('Je commence à travailler.','I start working.')],
 ['essayer de + infinitive → try to',qgFrench('J’essaie de parler français.','I try to speak French.')],
 ['venir de + infinitive → have just done',qgFrench('Je viens de manger.','I have just eaten.')],
 ['de + le (object pronoun) is allowed before a verb',qgFrench('J’ai besoin de le voir.','I need to see him/it.')],
 ['à + le (object pronoun) is allowed before a verb',qgFrench('J’apprends à le faire.','I am learning to do it.')]],'Do not contract à/de with an object pronoun le or les before a verb. The contractions in table 2 apply to articles before nouns. Some verbs take no preposition before an infinitive (vouloir, pouvoir, devoir).'),
 qgTable('8. En and y as pronouns · not the same as prepositions',['Original sentence','Shorter sentence','What changed'],[
 [qgFrench('Je veux du café.','I want some coffee.'),qgFrench('J’en veux.','I want some.'),'en replaces an unspecified quantity (du café).'],
 [qgFrench('J’ai trois livres.','I have three books.'),qgFrench('J’en ai trois.','I have three of them.'),'en replaces the noun; keep the number.'],
 [qgFrench('Je parle de mon travail.','I talk about my work.'),qgFrench('J’en parle.','I talk about it.'),'en replaces de + thing.'],
 [qgFrench('Je vais à la gare.','I go to the station.'),qgFrench('J’y vais.','I go there.'),'y replaces the place.'],
 [qgFrench('Je pense à mon travail.','I think about my work.'),qgFrench('J’y pense.','I think about it.'),'y replaces à + thing.'],
 [qgFrench('Je parle à mon ami.','I talk to my friend.'),qgFrench('Je lui parle.','I talk to him.'),'For parler à a person, use lui/leur instead of y.']], 'En and y usually come before the conjugated verb. For de + a specific person, often keep a stressed pronoun: de lui, d’elle. This is different from en as a preposition in en France or en train.')
 ],links:[['qglesson:a1-articles','Articles & contractions'],['qglesson:a1-v14-partitive','Partitive & quantity'],['qglesson:a1-prepositions','Prepositions'],['qglesson:a1-negation','Negation'],['qgpractice:articles','Practise articles'],['qgpractice:prepositions','Practise prepositions']]},
 {id:'pronouns',label:'Pronouns & possessives',intro:'Subject, object and reflexive pronouns each have a different job in a sentence.',tables:[
 qgTable('Pronoun chart',['Subject','English','Direct object','Indirect object','Reflexive','Stressed'],[
 ['je','I','me / m’','me / m’','me / m’','moi'],['tu','you (informal)','te / t’','te / t’','te / t’','toi'],['il','he / it','le / l’','lui','se / s’','lui'],['elle','she / it','la / l’','lui','se / s’','elle'],['on','we / one','—','—','se / s’','soi (general) / nous'],['nous','we','nous','nous','nous','nous'],['vous','you (polite/plural)','vous','vous','vous','vous'],['ils / elles','they','les','leur','se / s’','eux / elles']
 ].map(r=>r.map((x,i)=>i===1||x==='—'?x:qgFrench(x,'',i===0&&!x.includes('/'))))),
 qgTable('Object pronouns in use',['Purpose','Example'],[
 ['Direct: replaces a person/thing without à',qgFrench('Je le vois.','I see him/it.')],
 ['Indirect: often replaces à + person',qgFrench('Je lui parle.','I speak to him/her.')],
 ['Reflexive: action back on subject',qgFrench('Je me lève.','I get up.')],
 ['y: location or à + thing',qgFrench("J’y vais.",'I’m going there.')],
 ['en: de + thing or quantity',qgFrench("J’en veux deux.",'I want two of them.')],
 ['Stressed: after a preposition or for emphasis',qgFrench('avec moi','with me')]]),
 qgTable('Possessive adjectives',['Owner','Masculine noun','Feminine noun','Plural noun'],[
 ['my','mon','ma','mes'],['your (tu)','ton','ta','tes'],['his/her','son','sa','ses'],['our','notre','notre','nos'],['your (vous)','votre','votre','vos'],['their','leur','leur','leurs']
 ].map(r=>[r[0],...r.slice(1).map(x=>qgFrench(x))]),'Agree with the thing owned, not the owner. Use mon, ton, son before a feminine noun beginning with a vowel or mute h (mon amie).'),
 qgTable('Demonstrative adjectives',['Use','Example'],[
 ['ce (masculine)',qgFrench('ce livre','this book')],['cet (masculine before vowel/mute h)',qgFrench('cet homme','this man')],['cette (feminine)',qgFrench('cette table','this table')],['ces (plural)',qgFrench('ces livres','these books')]])
 ],links:[['qglesson:a1-pronouns','Subject pronouns'],['qglesson:a2-v14-objects','Object pronouns'],['qglesson:a1-v14-reflexive','Reflexive verbs'],['qglesson:a1-my-your-his-possessives','Possessives'],['qglesson:a1-this-and-that','Demonstratives'],['qglesson:a2-v14-y-en','Y and en'],['qgpractice:pronouns','Practise pronouns']]},
 {id:'prepositions',label:'Prepositions',intro:'A preposition links a noun, place, time or action to the rest of the sentence.',tables:[
 qgTable('Everyday prepositions',['French','English','Example'],[
 ['à','to / at','Je vais à Paris.','I go to Paris.'],['de','from / of','Je viens de Paris.','I come from Paris.'],['dans','in / inside / in (time)','Je suis dans la maison.','I am in the house.'],['sur','on','Le livre est sur la table.','The book is on the table.'],['sous','under','Le chat est sous la table.','The cat is under the table.'],['devant','in front of','Je suis devant la porte.','I am in front of the door.'],['derrière','behind','Le jardin est derrière la maison.','The garden is behind the house.'],['près de','near','Je suis près de la gare.','I am near the station.'],['chez','at someone’s place','Je vais chez le médecin.','I am going to the doctor.'],['avec','with','Je parle avec vous.','I speak with you.'],['sans','without','Un café sans sucre.','A coffee without sugar.'],['pour','for / in order to','Je travaille pour vous.','I work for you.'],['par','by / through / per','Je passe par la porte.','I go through the door.'],['entre','between','Entre deux maisons.','Between two houses.'],['avant','before','Avant le dîner.','Before dinner.'],['après','after','Après le travail.','After work.'],['depuis','since / for (ongoing)','Je travaille ici depuis quatre ans.','I have worked here for four years.'],['pendant','during / for (duration)','Je travaille pendant deux heures.','I work for two hours.'],['en','in / by / within','Je vais en train.','I go by train.']
 ].map(([fr,en,ex,tr])=>[qgFrench(fr),en,qgFrench(ex,tr)])),
 qgTable('Countries & cities',['Destination / location','Origin'],[
 [qgFrench('à Paris','in/to Paris'),qgFrench('de Paris','from Paris')],[qgFrench('en France','in/to France'),qgFrench('de France','from France')],[qgFrench('au Canada','in/to Canada'),qgFrench('du Canada','from Canada')],[qgFrench('aux États-Unis','in/to the United States'),qgFrench('des États-Unis','from the United States')],[qgFrench('en Inde','in/to India'),qgFrench("d’Inde",'from India')]],'Cities usually take à/de. Feminine countries and masculine countries starting with a vowel generally take en; masculine consonant-initial countries take au; plural countries take aux. There are geographic exceptions.')
 ],links:[['qglesson:a1-prepositions','Prepositions'],['qglesson:a1-position-and-place-words','Position & place'],['qglesson:b1-time-since-for-ago','Since, for & ago'],['qgpractice:prepositions','Practise prepositions']]},
 {id:'questions',label:'Question words',intro:'Use vous in polite conversations. Inversion is useful for formal questions and exams.',tables:[
 qgTable('Core question words',['French','English','Example'],[
 ['qui','who','Qui êtes-vous ?','Who are you?'],['que','what (before inversion)','Que faites-vous ?','What do you do?'],['quoi','what (after a preposition or in casual speech)','De quoi parlez-vous ?','What are you talking about?'],['où','where','Où habitez-vous ?','Where do you live?'],['quand','when','Quand partez-vous ?','When are you leaving?'],['pourquoi','why','Pourquoi apprenez-vous le français ?','Why are you learning French?'],['comment','how','Comment allez-vous ?','How are you?'],['combien','how much / many','Combien de livres avez-vous ?','How many books do you have?'],['quel / quelle / quels / quelles','which / what (agrees with noun)','Quelle est votre profession ?','What is your profession?'],['depuis combien de temps','how long (ongoing)','Depuis combien de temps habitez-vous ici ?','How long have you lived here?']
 ].map(([fr,en,ex,tr])=>[qgFrench(fr,'',!fr.includes('/')),en,qgFrench(ex,tr)])),
 qgTable('Same question in three styles',['Inversion (formal)','Est-ce que (neutral)','Intonation (spoken)'],[
 [qgFrench('Parlez-vous français ?','Do you speak French?'),qgFrench('Est-ce que vous parlez français ?'),qgFrench('Vous parlez français ?')],
 [qgFrench('Où habitez-vous ?','Where do you live?'),qgFrench('Où est-ce que vous habitez ?'),qgFrench('Vous habitez où ?')],
 [qgFrench('Avez-vous des enfants ?','Do you have children?'),qgFrench('Est-ce que vous avez des enfants ?'),qgFrench('Vous avez des enfants ?')],
 [qgFrench('Où va-t-il ?','Where is he going?'),qgFrench('Où est-ce qu’il va ?'),qgFrench('Il va où ?')]],'Inversion joins verb and subject with a hyphen. Add -t- where needed with il, elle or on: va-t-il. In a compound tense invert the auxiliary: avez-vous mangé ?')
 ],links:[['qglesson:a1-more-question-words','Question words'],['qglesson:a1-asking-questions','Asking questions'],['qgpractice:questions','Practise question formation'],['qgpractice:question-words','Practise question words']]},
 {id:'adjectives',label:'Adjectives & colours',intro:'Adjectives generally agree with nouns in gender and number.',tables:[
 qgTable('Common agreement patterns',['Masculine','Feminine','Masculine plural','Feminine plural','English'],[
 ['petit','petite','petits','petites','small'],['grand','grande','grands','grandes','big / tall'],['bon','bonne','bons','bonnes','good'],['heureux','heureuse','heureux','heureuses','happy'],['beau','belle','beaux','belles','beautiful'],['nouveau','nouvelle','nouveaux','nouvelles','new'],['blanc','blanche','blancs','blanches','white'],['vert','verte','verts','vertes','green'],['bleu','bleue','bleus','bleues','blue'],['rouge','rouge','rouges','rouges','red'],['noir','noire','noirs','noires','black']
 ].map(r=>[...r.slice(0,4).map(x=>qgFrench(x)),r[4]]),'Most add -e and -s; adjectives ending in -e often have identical masculine/feminine forms. Orange and marron are normally invariable as colours. Beau → bel and nouveau → nouvel before a masculine noun starting with a vowel or mute h.'),
 qgTable('Placement & meaning',['Rule','Example'],[
 ['Most adjectives follow the noun',qgFrench('une voiture rouge','a red car')],['Many common short adjectives precede the noun',qgFrench('un petit livre','a small book')],['Some change meaning with placement',qgFrench('un ancien professeur','a former teacher')],['After noun: ancien = old/long-established',qgFrench('un bâtiment ancien','an old building')],['Comparison: plus / moins / aussi + adjective + que',qgFrench('Elle est plus grande que moi.','She is taller than me.')]])
 ],links:[['qglesson:a1-adjectives','Adjectives'],['qglesson:a0-colors','Colours'],['qglesson:a1-comparing-things','Comparisons'],['qgpractice:adjectives','Practise adjectives']]},
 {id:'sentence',label:'Sentence patterns',intro:'Recognize these structures when listening and use them to build everyday sentences.',tables:[
 qgTable('Core structures',['Pattern','Example'],[
 ['Subject + verb + object',qgFrench('Je mange une pomme.','I eat an apple.')],
 ['Subject + être + adjective',qgFrench('Je suis calme.','I am calm.')],
 ['Subject + avoir + noun',qgFrench("J’ai un fils.",'I have a son.')],
 ['Modal verb + infinitive',qgFrench('Je peux parler français.','I can speak French.')],
 ['Want / must + infinitive',qgFrench('Je veux apprendre.','I want to learn.')],
 ['Near future: aller + infinitive',qgFrench('Je vais travailler.','I am going to work.')],
 ['Recent past: venir de + infinitive',qgFrench('Je viens de manger.','I have just eaten.')],
 ['Current action: être en train de + infinitive',qgFrench('Je suis en train de lire.','I am reading right now.')]]),
 qgTable('Negation & object position',['Pattern','Example'],[
 ['ne…pas around the conjugated verb',qgFrench('Je ne parle pas français.','I do not speak French.')],
 ['ne…plus (no longer)',qgFrench('Je ne travaille plus ici.','I no longer work here.')],
 ['ne…jamais (never)',qgFrench('Je ne fume jamais.','I never smoke.')],
 ['ne…rien (nothing)',qgFrench('Je ne vois rien.','I see nothing.')],
 ['ne…personne (nobody)',qgFrench('Je ne connais personne.','I know nobody.')],
 ['Compound past: ne…pas around auxiliary',qgFrench("Je n’ai pas mangé.",'I did not eat.')],
 ['Object pronoun usually before conjugated verb',qgFrench('Je vous écoute.','I listen to you.')],
 ['Before the infinitive it belongs to',qgFrench('Je veux vous aider.','I want to help you.')]])
 ],links:[['qglesson:a2-word-order-workshop','Word order'],['qglesson:a1-negation','Negation'],['qglesson:a1-i-want-to-i-must','Modal verbs'],['qgpractice:sentences','Build sentences']]},
 {id:'connectors',label:'Adverbs & connectors',intro:'Add time, frequency, reasons and contrast to your replies.',tables:[
 qgTable('Time, frequency & degree',['French','English','Example'],[
 ['aujourd’hui','today','Je travaille aujourd’hui.','I work today.'],['hier','yesterday','Je suis arrivé hier.','I arrived yesterday.'],['demain','tomorrow','Je pars demain.','I am leaving tomorrow.'],['toujours','always','Je travaille toujours ici.','I always work here.'],['souvent','often','Je cuisine souvent.','I cook often.'],['parfois','sometimes','Je marche parfois.','I sometimes walk.'],['déjà','already','J’ai déjà mangé.','I have already eaten.'],['encore','still / again','Il travaille encore.','He is still working.'],['beaucoup','a lot','Je parle beaucoup.','I talk a lot.'],['très','very','Elle est très contente.','She is very happy.']
 ].map(([fr,en,ex,tr])=>[qgFrench(fr),en,qgFrench(ex,tr)])),
 qgTable('Connect your ideas',['French','English','Example'],[
 ['et','and','Je lis et je parle.','I read and I speak.'],['mais','but','Je comprends, mais je parle peu.','I understand, but I speak little.'],['ou','or','Du café ou du thé ?','Coffee or tea?'],['parce que','because','Je travaille parce que j’aime mon métier.','I work because I like my profession.'],['donc','so / therefore','Il pleut, donc je reste à la maison.','It is raining, so I stay home.'],['puis','then','Je mange, puis je pars.','I eat, then I leave.'],['pourtant','however / yet','Il fait froid, pourtant je marche.','It is cold, yet I walk.'],['si','if','Si vous voulez, je peux vous aider.','If you want, I can help you.']
 ].map(([fr,en,ex,tr])=>[qgFrench(fr),en,qgFrench(ex,tr)]))
 ],links:[['qglesson:a1-linking-words','Linking words'],['qglesson:a1-time-words','Time words'],['qgpractice:connectors','Practise connectors'],['qgpractice:adverbs','Practise adverbs']]}
];

export function renderQuickGuide(topic,esc){
 const current=QUICK_GUIDE.find(x=>x.id===topic)||QUICK_GUIDE[0];
 const audio=fr=>'<span class="qg-audio"><button type="button" class="audio-icon audio-play" data-a="noteaudio:'+esc(encodeURIComponent(fr))+'" aria-label="Listen to '+esc(fr)+'" title="Listen"></button></span>';
 const cell=value=>typeof value==='string'?esc(value):'<div class="qg-french"><span lang="fr-CA">'+esc(value.fr)+'</span>'+(value.audio?audio(value.fr):'')+'</div>'+(value.en?'<small class="mut">'+esc(value.en)+'</small>':'');
 const tableBody=t=>'<div class="qg-table-scroll'+(t.matrix?' qg-matrix-scroll':'')+'" role="region" tabindex="0" aria-label="'+esc(t.title)+'"><table class="qg-table"><thead><tr>'+t.headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr>'+r.map((v,i)=>i===0?'<th scope="row">'+cell(v)+'</th>':'<td>'+cell(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+(t.note?'<p class="qg-note mut">'+esc(t.note)+'</p>':'');
 const table=t=>'<section class="card qg-card'+(current.id==='preposition-choice'&&t===current.tables[1]?' qg-contraction-chart':'')+'"><h3>'+esc(t.title)+'</h3>'+tableBody(t)+'</section>';
 const matrix=t=>'<details class="qg-matrix" data-qg-matrix="'+esc(t.matrix)+'" data-ui-section="qg-matrix-'+esc(t.matrix)+'"'+(t.matrix==='parler'?' open':'')+'><summary>'+esc(t.title)+'</summary>'+tableBody(t)+'</details>';
 const body=current.tables.map((t,i)=>t.matrix?(i>0&&current.tables[i-1].matrix?'':'<section class="card qg-card qg-full-tenses"><h3>All pronouns · all six tenses</h3><p class="mut qg-note">Open a verb to compare every pronoun across the six tenses. On a small screen, swipe the table sideways; the pronoun stays visible.</p>'+current.tables.filter(x=>x.matrix).map(matrix).join('')+'</section>'):table(t)).join('');
 const links='<div class="qg-links" aria-label="Related learning">'+[['qglesson:','Lessons'],['qgpractice:','Practice']].map(([prefix,heading])=>'<div class="qg-link-group"><strong>'+heading+'</strong><div>'+current.links.filter(([route])=>route.startsWith(prefix)).map(([route,label])=>'<button type="button" data-a="'+esc(route)+'">'+esc(label)+'</button>').join('')+'</div></div>').join('')+'</div>';
 return '<section class="quick-guide"><h1>Quick Guide</h1><p class="mut qg-intro">French grammar at a glance · select a topic for rules, examples and audio.</p><div class="qg-topics" role="navigation" aria-label="Quick Guide topics">'+QUICK_GUIDE.map(t=>'<button type="button" data-a="qgtopic:'+t.id+'" '+(t.id===current.id?'class="active" aria-pressed="true"':'aria-pressed="false"')+'>'+esc(t.label)+'</button>').join('')+'</div><h2>'+esc(current.label)+'</h2><p class="mut">'+esc(current.intro)+'</p>'+links+body+'</section>';
}
