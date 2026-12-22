// Curated compatible question complements. Conjugation comes from Foundations.
import {FOUNDATION_VERBS} from './foundations-data.js';
import {FD_SUBJECTS,FD_TENSES,fdConjugate} from './foundations.js';
export const QF_LEVELS=['A0','A1','A2','B1'];
export const QF_TENSES=FD_TENSES;
export const QF_SUBJECTS=FD_SUBJECTS;
export const QF_ACTIONS=[
 ['parler','français','speak French','A0',['yes','where','why','how','towhom','withwhom'],{towhom:['','speak'],withwhom:['français','speak French']}],
 ['habiter','au Canada','live in Canada','A0',['yes','where','why'],{where:['','live']}],
 ['travailler','ici','work here','A0',['yes','where','when','why','withwhom'],{where:['','work'],withwhom:['','work']}],
 ['avoir','le temps','have time','A0',['yes','when'],{}],
 ['être','ici','be here','A0',['yes','when','why'],{}],
 ['manger','du pain','eat bread','A0',['yes','what','where','when','withwhom'],{what:['','eat'],withwhom:['','eat']}],
 ['boire','du café','drink coffee','A0',['yes','what','when','withwhom'],{what:['','drink']}],
 ['faire','les courses','do the shopping','A0',['yes','what','where','when','why','how','withwhom'],{what:['','do']}],
 ['aimer','le café','like coffee','A0',['yes','what','why'],{what:['','like']}],
 ['comprendre','la question','understand the question','A0',['yes','what','why'],{what:['','understand']}],
 ['pouvoir','parler français','be able to speak French','A0',['yes','where','when'],{}],
 ['vouloir','manger','want to eat','A0',['yes','what','where','when'],{what:['manger','want to eat']}],
 ['voir','mon collègue','see my colleague','A1',['yes','who','when','where'],{who:['','see']}],
 ['prendre','l’autobus','take the bus','A1',['yes','what','where','when','why'],{what:['','take']}],
 ['aller','au marché','go to the market','A1',['yes','where','when','why','how','withwhom'],{where:['','go']}],
 ['acheter','des billets','buy tickets','A1',['yes','what','where','when','howmany'],{what:['','buy'],howmany:['','buy']}],
 ['lire','un livre','read a book','A1',['yes','what','which','when','where'],{what:['','read'],which:['','read']}],
 ['étudier','le français','study French','A1',['yes','what','where','how','why','withwhom'],{what:['','study']}],
 ['attendre','le médecin','wait for the doctor','A1',['yes','who','where','why'],{who:['','wait for']}],
 ['devoir','travailler','have to work','A1',['yes','where','when','why'],{}],
 ['savoir','cuisiner','know how to cook','A1',['yes'],{}],
 ['partir','','leave','A1',['yes','when','why','how','withwhom'],{}],
 ['arriver','','arrive','A1',['yes','when','how','where','withwhom'],{}],
 ['écouter','la radio','listen to the radio','A2',['yes','what','where','when'],{what:['','listen to']}],
 ['chercher','un emploi','look for a job','A2',['yes','what','where','why'],{what:['','look for']}],
 ['apprendre','le français','learn French','A2',['yes','what','where','how','why','withwhom'],{what:['','learn']}],
 ['payer','par carte','pay by card','A2',['yes','how','when','howmuch'],{how:['','pay'],howmuch:['','pay']}],
 ['venir','au bureau','come to the office','A2',['yes','when','where','why','how','withwhom'],{where:['','come']}],
 ['visiter','le musée','visit the museum','A1',['yes','what','when','why','withwhom'],{what:['','visit']}],
 ['choisir','une chambre','choose a room','A1',['yes','what','why','when'],{what:['','choose']}],
 ['ouvrir','la fenêtre','open the window','A1',['yes','what','why','when'],{what:['','open']}],
 ['commencer','le cours','start the class','A1',['yes','what','when','where'],{what:['','start']}],
 ['finir','le repas','finish the meal','A1',['yes','what','when'],{what:['','finish']}],

].map(([id,fr,en,min,patterns,variants])=>({id,fr,en,min,patterns,variants}));
// Optional objects/actions/destinations are curated, not freely concatenated.
export const QF_COMPLEMENTS={
 parler:[['anglais','speak English'],['espagnol','speak Spanish']],
 habiter:[['à Montréal','live in Montréal'],['à Toronto','live in Toronto']],
 travailler:[['au bureau','work at the office'],['à la maison','work at home']],
 avoir:[['une voiture','have a car',['yes']],['un rendez-vous','have an appointment']],
 manger:[['du riz','eat rice'],['une pomme','eat an apple']],
 boire:[['de l’eau','drink water'],['du thé','drink tea']],
 faire:[['du sport','exercise'],['mes devoirs','do my homework']],
 aimer:[['le chocolat','like chocolate'],['la musique','like music']],
 comprendre:[['le français','understand French']],
 pouvoir:[['venir ici','be able to come here',['yes']],['m’aider','be able to help me',['yes']]],
 vouloir:[['boire du café','want to drink coffee',['yes']],['aller au marché','want to go to the market',['yes','when']]],
 voir:[['le médecin','see the doctor']],
 prendre:[['le train','take the train'],['le métro','take the subway']],
 aller:[['à l’école','go to school'],['au travail','go to work']],
 lire:[['le journal','read the newspaper']],
 étudier:[['les mathématiques','study mathematics']],
 devoir:[['partir','have to leave']],
 écouter:[['de la musique','listen to music']],
 payer:[['en espèces','pay in cash']],
 venir:[['à la maison','come to the house']]
};
export function qfComplements(action,pattern){
 const a=QF_ACTIONS.find(x=>x.id===action);if(!a)return [];
 return [[a.fr,a.en],...(a.variants[pattern]?[]:(QF_COMPLEMENTS[action]||[]).filter(x=>!x[2]||x[2].includes(pattern)))];
}
export const QF_PATTERNS=[
 ['yes','Yes / no','', '','A0'],['what','What','que','what','A0'],['where','Where','où','where','A0'],
 ['when','When','quand','when','A0'],['why','Why','pourquoi','why','A1'],['how','How','comment','how','A1'],
 ['who','Who (object)','qui','who','A1'],['which','Which book','quel livre','which book','A1'],
 ['howmany','How many tickets','combien de billets','how many tickets','A1'],['howmuch','How much','combien','how much','A2'],
 ['towhom','Who … to?','à qui','who','A1','to'],['withwhom','Who … with?','avec qui','who','A1','with']
];
export const QF_STYLES=[['spoken','Everyday speech','A0'],['standard','Est-ce que','A0'],['inversion','Inversion','A1']];
export const QF_GUIDE=[
 ['A0','Do you…?','Vous parlez français ?','Est-ce que vous parlez français ?','Place est-ce que before a normal statement, or use rising intonation.'],
 ['A0','Are you…?','Vous êtes ici ?','Est-ce que vous êtes ici ?','Être means to be. No extra French word for do.'],
 ['A0','Do you have…?','Vous avez le temps ?','Est-ce que vous avez le temps ?','Avoir means to have; use the present when asking about possession.'],
 ['A0','Can you…?','Vous pouvez m’aider ?','Est-ce que vous pouvez m’aider ?','Pouvoir + infinitive; conjugate only pouvoir.'],
 ['A0','Do you want…?','Vous voulez manger ?','Est-ce que vous voulez manger ?','Vouloir + infinitive. Tu is familiar; vous is polite or plural.'],
 ['A0','Do you like…?','Vous aimez le café ?','Est-ce que vous aimez le café ?','Aimer + noun or infinitive.'],
 ['A0','What do you…?','Vous faites quoi ?','Qu’est-ce que vous faites ?','Quoi normally follows the verb in conversational questions; qu’est-ce que goes first.'],
 ['A0','Where do you…?','Vous habitez où ?','Où est-ce que vous habitez ?','Où asks for a place; use the accent.'],
 ['A0','When do you…?','Vous partez quand ?','Quand est-ce que vous partez ?','Quand asks when.'],
 ['A1','Have you…?','Vous avez déjà mangé ?','Est-ce que vous avez déjà mangé ?','A completed action uses auxiliary + participle, not just avoir as possession.'],
 ['A1','Did you…?','Vous avez fait les courses ?','Est-ce que vous avez fait les courses ?','Passé composé can mean did or have done in English.'],
 ['A1','Are you going to…?','Vous allez travailler ?','Est-ce que vous allez travailler ?','Aller in the present + infinitive expresses near future.'],
 ['A1','Why…?','Pourquoi vous apprenez le français ?','Pourquoi est-ce que vous apprenez le français ?','Pourquoi stays at the front.'],
 ['A1','How…?','Vous allez au travail comment ?','Comment est-ce que vous allez au travail ?','Comment asks about method or condition.'],
 ['A1','Who…? (object)','Vous attendez qui ?','Qui est-ce que vous attendez ?','This asks about the person receiving the action; qui is the object.'],
 ['A1','Who…? (subject)','Qui vient demain ?','Qui est-ce qui vient demain ?','Qui is the subject, so use qui or qui est-ce qui.'],
 ['A1','Which…?','Vous lisez quel livre ?','Quel livre est-ce que vous lisez ?','Quel agrees with the noun: quel, quelle, quels, quelles.'],
 ['A1','How many…?','Vous achetez combien de billets ?','Combien de billets est-ce que vous achetez ?','Combien de + plural countable noun.'],
 ['A1','Do you need…?','Vous avez besoin d’aide ?','Est-ce que vous avez besoin d’aide ?','Avoir besoin de means to need. De becomes d’ before a vowel.'],
 ['A1','Do you have to…?','Vous devez partir ?','Est-ce que vous devez partir ?','Devoir + infinitive expresses obligation.'],
 ['A1','Do you know how to…?','Vous savez cuisiner ?','Est-ce que vous savez cuisiner ?','Savoir + infinitive means know how to.'],
 ['A2','How much…?','Ça coûte combien ?','Combien est-ce que ça coûte ?','Combien asks price or amount.'],
 ['A2','Where were you…?','Vous habitiez où ?','Où est-ce que vous habitiez ?','Imparfait describes past background or habits.'],
 ['A2','Will you…?','Vous viendrez demain ?','Est-ce que vous viendrez demain ?','Futur simple expresses a future event.'],
 ['A2','Since when…?','Vous travaillez ici depuis quand ?','Depuis quand est-ce que vous travaillez ici ?','Use present for a continuing situation.'],
 ['A2','How long…?','Ça prend combien de temps ?','Combien de temps est-ce que ça prend ?','Combien de temps asks duration.'],
 ['B1','Could you…?','Vous pourriez répéter ?','Pourriez-vous répéter ?','Conditional pouvoir is polite.'],
 ['B1','Would you like…?','Vous voudriez manger ?','Voudriez-vous manger ?','Conditional vouloir makes an offer or request softer.'],
 ['B1','Could you tell me where…?','Vous pourriez me dire où est la gare ?','Pourriez-vous me dire où est la gare ?','Indirect questions do not add est-ce que after the question word.'],
 ['B1','Do you know if…?','Vous savez si le magasin est ouvert ?','Est-ce que vous savez si le magasin est ouvert ?','Si introduces an embedded yes/no question.'],
];
export const QF_GUIDE_EN=["Do you speak French?", "Are you here?", "Do you have time?", "Can you help me?", "Do you want to eat?", "Do you like coffee?", "What are you doing?", "Where do you live?", "When are you leaving?", "Have you eaten already?", "Did you do the shopping?", "Are you going to work?", "Why are you learning French?", "How do you get to work?", "Who are you waiting for?", "Who is coming tomorrow?", "Which book are you reading?", "How many tickets are you buying?", "Do you need help?", "Do you have to leave?", "Do you know how to cook?", "How much does it cost?", "Where did you use to live?", "Will you come tomorrow?", "How long have you been working here?", "How long does it take?", "Could you repeat that?", "Would you like to eat?", "Could you tell me where the station is?", "Do you know if the store is open?"];
const qfRank=l=>QF_LEVELS.indexOf(l);
export function qfAllowed(level){return {actions:QF_ACTIONS.filter(x=>qfRank(x.min)<=qfRank(level)),patterns:QF_PATTERNS.filter(x=>qfRank(x[4])<=qfRank(level)),styles:QF_STYLES.filter(x=>qfRank(x[2])<=qfRank(level)),tenses:QF_TENSES.filter(x=>({A0:['present'],A1:['present','past','near'],A2:['present','past','imperfect','near','future'],B1:QF_TENSES.map(t=>t[0])}[level]||['present']).includes(x[0]))}}
const qfUpper=s=>s.charAt(0).toUpperCase()+s.slice(1);
const qfVowel=s=>/^[aeiouyàâäéèêëîïôöùûüœh]/i.test(s);
export function qfGenerate({action='parler',pattern='yes',subject='vous',tense='present',style='standard',gender='m',plural=false,complement=0}={}){
 const a=QF_ACTIONS.find(a=>a.id===action),v=FOUNDATION_VERBS.find(v=>v.fr===action),p=QF_PATTERNS.find(p=>p[0]===pattern);
 if(!a||!v||!p||!a.patterns.includes(pattern)||!QF_SUBJECTS.some(s=>s[0]===subject)||!QF_TENSES.some(t=>t[0]===tense)||!QF_STYLES.some(s=>s[0]===style))return null;
 if(subject==='je'&&style==='inversion')return null;
 const choices=qfComplements(action,pattern),chosen=choices[Number(complement)]||choices[0];
 const [tail,enbase]=a.variants[pattern]||chosen;
 const clause=fdConjugate(v,subject,tense,gender,plural);
 // Non-reflexive verbs only. Separate finite verb from subject and remainder.
 const after=clause.replace(/^(?:j[’']|\S+\s+)/,'');
 const finite=after.split(' ')[0];let rest=after.slice(finite.length).trim();
 // Fronted masculine plural direct object: combien de billets ... achetés.
 if(pattern==='howmany'&&tense==='past'&&style!=='spoken')rest+='s';
 const extra=[rest,tail].filter(Boolean).join(' '),join=(...xs)=>xs.filter(Boolean).join(' ');
 let fr;
 if(style==='spoken'){
  const stmt=join(clause,tail);
  fr=pattern==='yes'?stmt:pattern==='why'?join('pourquoi',stmt):join(stmt,pattern==='what'?'quoi':p[2]);
 }else if(style==='standard'){
  const eq=subject==='je'?'est-ce que '+clause:join(qfVowel(subject)?'est-ce qu’'+clause:'est-ce que '+clause);
  // Use agreed participle from rest rather than the original untranslated clause.
  const base=pattern==='howmany'&&tense==='past'?eq+'s':eq;
  const prefix=pattern==='what'?'qu’'+base:join(p[2],base);
  fr=join(prefix,tail);
 }else{
  const link=['il','elle','on'].includes(subject)&&/[ae]$/i.test(finite)?'-t-':'-';
  const inverted=finite+link+subject;
  const prefix=pattern==='what'?(qfVowel(inverted)?'qu’'+inverted:'que '+inverted):join(p[2],inverted);
  fr=join(prefix,extra);
 }
 const eSub={je:'I',tu:'you',il:'he',elle:'she',on:'we',nous:'we',vous:'you',ils:'they',elles:'they'}[subject],third=['il','elle'].includes(subject),be=eSub==='I'?'am':third?'is':'are',was=eSub==='I'||third?'was':'were';
 let en;
 if(tense==='present'){
  if(action==='pouvoir')en=join('can',eSub,enbase.replace(/^be able to /,''));
  else if(enbase.startsWith('be '))en=join(be,eSub,enbase.slice(3));
  else en=join(third?'does':'do',eSub,enbase);
 }else if(tense==='past')en=enbase.startsWith('be ')?join(was,eSub,enbase.slice(3)):join('did',eSub,enbase);
 else if(tense==='imperfect')en=enbase.startsWith('be ')?join(was,eSub,enbase.slice(3)):join('did',eSub,'use to',enbase);
 else if(tense==='near')en=join(be,eSub,'going to',enbase);
 else if(tense==='future')en=join('will',eSub,enbase);
 else en=action==='pouvoir'?join('could',eSub,enbase.replace(/^be able to /,'')):action==='vouloir'?join('would',eSub,enbase.replace(/^want to /,'like to ')):join('would',eSub,enbase);
 return {fr:qfUpper(fr)+' ?',en:qfUpper(join(p[3],en,p[5]))+'?',statement:qfUpper(join(clause,chosen[0]))+'.',verb:v.fr,finite,pattern:p[1],tense,subject,style};
}
export const qfNormalized=s=>String(s??'').normalize('NFC').toLowerCase().replace(/[’‘ʼ]/g,"'").replace(/[‐‑–]/g,'-').trim().replace(/[?!.,;:]+$/,'').trim().replace(/\s+/g,' ').trim();
export function qfAlternatives(state){return QF_STYLES.map(([style])=>qfGenerate({...state,style})).filter(Boolean)}

// Reference only: all supported verbs, independently of the active practice level.
// Each row fixes subject, tense, agreement and complement; only the question style changes.
export const QF_COMPARISON_TYPES=[
 ['who','Who · qui / à qui / avec qui'],['what','What · que / quoi'],
 ['why','Why · pourquoi'],['where','Where · où'],['when','When · quand'],
 ['how','How · comment'],['yes','Yes / no'],['which','Which · quel'],
 ['howmany','How many · combien de'],['howmuch','How much · combien']
];
const qfComparisonType=p=>['towhom','withwhom'].includes(p)?'who':p;
const qfCompareFirst={who:'voir',what:'faire',why:'travailler',where:'habiter',when:'partir',how:'payer',yes:'parler',which:'lire',howmany:'acheter',howmuch:'payer'};
export function qfComparisonRows(state,{verb='all',type='all'}={}){
 const actions=QF_ACTIONS.filter(v=>verb==='all'||v.id===(verb==='selected'?state.action:verb));
 const groups=QF_COMPARISON_TYPES.filter(([k])=>type==='all'||type===k).map(([k])=>{
  const sorted=[...actions].sort((a,b)=>Number(b.id===qfCompareFirst[k])-Number(a.id===qfCompareFirst[k]));
  return sorted.flatMap(action=>action.patterns.filter(p=>qfComparisonType(p)===k).map(pattern=>{
   const complement=action.id===state.action&&qfComplements(action.id,pattern)[state.complement]?state.complement:0;
   const params={...state,action:action.id,pattern,complement};
   const styles=qfAlternatives(params);
   if(!styles.length)return null;
   return {action:action.id,type:k,pattern,word:QF_PATTERNS.find(p=>p[0]===pattern)[2],en:styles[0].en,styles,params};
  })).filter(Boolean);
 });
 // Interleave question families so all core WH words appear on the first page.
 return Array.from({length:Math.max(0,...groups.map(g=>g.length))},(_,i)=>groups.map(g=>g[i]).filter(Boolean)).flat();
}
