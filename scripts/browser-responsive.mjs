/** Actual Chromium smoke checks. Run after installing Playwright and Chromium.
 * Uses a fresh local browser context only; never requests a mic or Claude.
 */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import assert from 'node:assert/strict';
const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'test-results/responsive');
const guideLessons=JSON.parse(await readFile(resolve(root,'data/content.json'),'utf8')).lessons;
await mkdir(out, { recursive: true });
const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.webmanifest':'application/manifest+json', '.png':'image/png', '.svg':'image/svg+xml' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + sep)) throw Error('Invalid path');
    const data = await readFile(file);
    res.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream'}).end(data);
  } catch { res.writeHead(404).end(); }
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const url = 'http://127.0.0.1:' + server.address().port;
const sizes = [[320,568],[390,844],[430,932],[768,1024],[1024,768],[1440,900]];
const routes = { today:null, basic:'learn', learn:'learn', 'quick-guide':'learn', vocab:'learn', pronunciation:'learn', foundations:'practice', sentences:'practice', questions:'practice', reading:'practice', exam:null, workbook:'practice', chat:null, prog:null };
const failures = [], results = [];
let browser;
try {
  browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{})});
  for (const [width,height] of sizes) {
    const context = await browser.newContext({viewport:{width,height},hasTouch:width <= 900,serviceWorkers:'block'});
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    page.on('pageerror', e => failures.push(width + ' JS: ' + e.message));
    await page.goto(url);
    await page.locator('#app h1').first().waitFor();
    const navigate = async route => {
      const group=routes[route];
      const sel = '[data-a="tab:'+route+'"]';
      if (width<=900) {
        if (group) {
          await page.locator('#mobile-nav [data-category="'+group+'"]').click();
          await page.locator('#mobile-more '+sel).click();
        } else await page.locator('#mobile-nav '+sel).click();
      } else {
        const item = page.locator('#desktop-nav '+sel);
        if (!await item.isVisible()) await page.locator('#desktop-nav [data-shell-group="'+group+'"] > summary').click();
        await item.click();
      }
      await page.locator('#app h1').first().waitFor({state:'visible'});
    };
    const inspect = async (label, screenshot=false) => {
      const metrics=await page.evaluate(()=>({width:document.documentElement.clientWidth, scroll:document.documentElement.scrollWidth, title:document.querySelector('#app h1')?.textContent, mainWidth:document.querySelector('#app').getBoundingClientRect().width}));
      results.push({viewport:width+'x'+height,view:label,...metrics});
      if (metrics.scroll>metrics.width+2) failures.push(width+' '+label+': page horizontal overflow '+(metrics.scroll-metrics.width)+'px');
      if (screenshot) await page.screenshot({path:resolve(out,width+'-'+label+'.png'),animations:'disabled'});
    };
    for (const route of Object.keys(routes)) {
      try {
        await navigate(route);
        await inspect(route, [390,1440].includes(width));
        if(route==='quick-guide'){
          assert.equal(await page.locator('.qg-topics').evaluate(e=>getComputedStyle(e).position),'static');
          for(const topic of ['articles','preposition-choice','pronouns','prepositions','questions','adjectives','sentence','connectors','verbs']){
            await page.locator('[data-a="qgtopic:'+topic+'"]').click();
            assert.equal(await page.locator('.qg-topics button[aria-pressed="true"]').count(),1);
            await inspect('quick-guide-'+topic,[390,1440].includes(width));
            if(topic==='preposition-choice'){
              assert.equal(await page.locator('.qg-card .qg-table').count(),8);
              assert.ok(await page.locator('.qg-card').getByText('Je bois du café.',{exact:true}).isVisible());
              assert.ok(await page.locator('.qg-card').getByText('Je termine en dix minutes.',{exact:true}).isVisible());
              assert.ok(await page.locator('.qg-card').getByText('J’y vais.',{exact:true}).isVisible());
              const chart=page.locator('.qg-contraction-chart .qg-table-scroll');
              assert.equal(await chart.locator('tbody tr').count(),4);
              const metrics=await chart.evaluate(e=>{e.scrollLeft=e.scrollWidth;return {width:e.clientWidth,content:e.scrollWidth,left:e.scrollLeft,sticky:getComputedStyle(e.querySelector('tbody th')).position}});
              assert.equal(metrics.sticky,'sticky');
              if(metrics.width<560)assert.ok(metrics.content>metrics.width&&metrics.left>0);
              await chart.evaluate(e=>{e.scrollLeft=0});
            }
          }
          for(const verb of ['parler','finir','attendre']){
            const matrix=page.locator('[data-qg-matrix="'+verb+'"]');
            if(!await matrix.evaluate(e=>e.open))await matrix.locator('summary').click();
            assert.equal(await matrix.locator('tbody tr:visible').count(),9);
            assert.equal(await matrix.locator('tbody tr:first-child td').count(),6);
            assert.equal(await matrix.locator('tbody .audio-play:visible').count(),54);
            const scroll=matrix.locator('.qg-matrix-scroll');
            const scrollMetrics=await scroll.evaluate(e=>{e.scrollLeft=e.scrollWidth;return {viewport:e.clientWidth,content:e.scrollWidth,left:e.scrollLeft,sticky:getComputedStyle(e.querySelector('tbody th')).position}});
            assert.equal(scrollMetrics.sticky,'sticky');
            if(width<=768)assert.ok(scrollMetrics.content>scrollMetrics.viewport&&scrollMetrics.left>0);
            await scroll.evaluate(e=>{e.scrollLeft=0});
            await inspect('quick-guide-matrix-'+verb,[390,1440].includes(width));
            await matrix.locator('summary').click();
          }
          await page.locator('.qg-topics').scrollIntoViewIfNeeded();
          // Follow the rendered shortcuts in the same app instance, including after another module was visited.
          const topics=['verbs','articles','preposition-choice','pronouns','prepositions','questions','adjectives','sentence','connectors'];
          for(const topic of topics){
            await page.locator('[data-a="qgtopic:'+topic+'"]').click();
            const allLinks=await page.locator('.qg-links button').evaluateAll(buttons=>buttons.map(b=>b.dataset.a));
            const actions=[390,1440].includes(width)?allLinks:[allLinks.find(a=>a.startsWith('qglesson:')),...allLinks.filter(a=>a.startsWith('qgpractice:'))];
            for(const action of actions){
              const [kind,id]=action.split(':');
              await page.locator('.qg-links [data-a="'+action+'"]').click();
              if(kind==='qglesson'){
                const lesson=guideLessons.find(l=>l.id===id);
                assert.ok(lesson,action);
                assert.equal(await page.locator('#app .academy-unit-title h1').innerText(),lesson.title,action);
              }else if(id==='questions'){
                assert.equal(await page.locator('#app [data-qf="tab:practice"]').getAttribute('aria-pressed'),'true');
                assert.equal(await page.locator('#app .qf-practice').count(),1);
              }else if(id==='sentences'){
                assert.ok(await page.locator('#app [data-sl="mode:Build"]').first().evaluate(e=>e.classList.contains('on')));
                assert.ok(await page.locator('#app .sl-more').evaluate(e=>e.open));
              }else{
                const category=id==='question-words'?'questions':id;
                assert.equal(await page.locator('#app [data-fd="cat:'+category+'"]').getAttribute('aria-pressed'),'true');
                assert.equal(await page.locator('#app [data-fd="practice"]').first().getAttribute('aria-pressed'),'true');
                assert.equal(await page.locator('#app .fd-practice').count(),1);
              }
              await inspect('quick-guide-link-'+id);
              await navigate('quick-guide');
              assert.equal(await page.locator('[data-a="qgtopic:'+topic+'"]').getAttribute('aria-pressed'),'true');
            }
          }
        }
        if (route==='basic') {
          await page.locator('.basic-category-picker > summary').click();
          await page.locator('.basic-cats button').filter({hasText:'Simple conversations'}).click();
          await page.locator('[data-basic="dialogue"]').click();
          assert.equal(await page.locator('.basic-focus-content').getByText('Très bien, merci.',{exact:true}).count(),0);
          await inspect('basics-dialogue-hidden',[390,1440].includes(width));
          await page.locator('[data-basic="reveal"]').click();
          await page.locator('.basic-focus-content').getByText('Très bien, merci.',{exact:true}).waitFor();
          await page.locator('[data-basic="ready"]').click();
          await inspect('basics-dialogue-rated',[390,1440].includes(width));
          await page.locator('[data-basic="repeat"]').click();
          const picker=page.locator('.basic-category-picker');if(!await picker.evaluate(e=>e.open))await picker.locator('summary').click();
          await page.locator('.basic-cats button').filter({hasText:'Numbers, dates & time'}).click();
          await page.locator('#basic-topic').selectOption('0–100');
          await page.locator('#basic-size').selectOption('20');
          await page.locator('.basic-focus-top [data-basic="next-batch"]').click();
          assert.match(await page.locator('.basic-focus-top').innerText(),/item 21 of 101/);
          await inspect('basics-number-batch');
          await page.locator('#basic-topic').selectOption('Ordinal numbers');
          assert.match(await page.locator('.basic-focus-top').innerText(),/item 1 of 20/);
          await page.locator('.basic-focus-content').getByText('premier / première',{exact:true}).waitFor();
          await inspect('basics-ordinal-numbers',[390,1440].includes(width));
          if(!await picker.evaluate(e=>e.open))await picker.locator('summary').click();
          await page.locator('.basic-cats button').filter({hasText:'Everyday questions'}).click();
          const styles=page.locator('.basic-focus .basic-question-styles');
          await styles.locator('summary').click();
          assert.equal(await styles.locator('.basic-question-style:visible').count(),3);
          assert.equal(await styles.locator('button:visible').count(),6);
          await inspect('basics-question-styles',[390,1440].includes(width));
          await page.locator('[data-basic="recall"]').click();
          assert.equal(await page.locator('.basic-question-styles').count(),0);
          await page.locator('[data-basic="reveal"]').click();
          assert.equal(await styles.count(),1);
          await inspect('basics-question-styles-revealed');
          await page.locator('[data-basic="listen"]').click();
          assert.equal(await page.locator('.basic-question-styles').count(),0);
          await page.locator('[data-basic="repeat"]').click();
          if(!await picker.evaluate(e=>e.open))await picker.locator('summary').click();
          await page.locator('.basic-cats button').filter({hasText:'Common phrases'}).click();
          await page.locator('#basic-topic').selectOption('Everyday replies');
          assert.match(await page.locator('.basic-focus-top').innerText(),/item 1 of 77/);
          await page.locator('.basic-focus-content').getByText('Je vais bien.',{exact:true}).waitFor();
          await inspect('basics-everyday-replies',[390,1440].includes(width));
          await page.locator('#basic-search').fill('no question');
          await page.locator('[data-basic-search] button[type="submit"]').click();
          assert.match(await page.locator('.basic-focus-top').innerText(),/item 1 of 3/);
          await page.locator('[data-basic="recall"]').click();
          assert.equal(await page.locator('.basic-focus-content [lang="fr-CA"]').count(),0);
          await page.locator('[data-basic="reveal"]').click();
          await page.locator('.basic-focus-content').getByText("Je n'ai pas de questions.",{exact:true}).waitFor();
          await inspect('basics-everyday-replies-recall');
          await page.locator('[data-basic="expressions"]').click();
          assert.equal(await page.locator('#basic-expression-group option').count(),34);
          assert.equal(await page.locator('[data-ui-section="basic-expression-list"] .basic-word:visible').count(),6);
          assert.match(await page.locator('.basic-focus-top').innerText(),/item 1 of 6/);
          await inspect('basics-similar-expressions',[390,1440].includes(width));
          await page.locator('#basic-expression-group').selectOption('thanks');
          assert.equal(await page.locator('[data-ui-section="basic-expression-list"] .basic-word:visible').count(),4);
          await page.locator('[data-basic="recall"]').click();
          assert.equal(await page.locator('.basic-focus-content [lang="fr-CA"]').count(),0);
          assert.equal(await page.locator('[data-ui-section="basic-expression-list"]').count(),0);
          await page.locator('[data-basic="reveal"]').click();
          assert.equal(await page.locator('.basic-focus-content [lang="fr-CA"]').count(),1);
          await inspect('basics-similar-expressions-recall');

        }
        if (route==='chat') {
          await page.locator('.camille-modebar [data-a="camille:questions"]').click();
          assert.match(await page.locator('.camille-bank-setup').innerText(),/1500 question forms/);
          assert.equal(await page.locator('#vp-bank-topic option').count(),17);
          await page.locator('#vp-bank-topic').selectOption('Identity & greetings');
          await page.locator('#vp-bank-style').selectOption('standard');
          assert.match(await page.locator('.camille-bank-setup').innerText(),/14 question forms/);
          await page.locator('#vp-bank-direction').selectOption('ask');
          await inspect('camille-topic-questions',[390,1440].includes(width));
          // Stub the Claude host, never invoke a live model or microphone during browser CI.
          await page.evaluate(()=>{
            window.__camilleQuestionTestCount=0;
            window.claude={use:async name=>name==='sample'?async()=>{
              const n=++window.__camilleQuestionTestCount;
              return {text:JSON.stringify(n===2
                ?{reply:'Merci.',translation:'Thank you.',status:'correction',corrected:'Je viens du Canada.',explanation:'Use viens with je.'}
                :{reply:'Très bien !',translation:'Very good!',status:'correct',corrected:'',explanation:'Accepted.'})};
            }:null};
          });
          await page.locator('#vp-bank-direction').selectOption('answer');
          await page.locator('.vp-setup .vp-preferences > summary').click();
          assert.equal(await page.locator('#vp-auto-next').isChecked(),true);
          assert.equal(await page.locator('#vp-recognition-locale').inputValue(),'fr-CA');
          assert.deepEqual(await page.locator('#vp-recognition-locale option').evaluateAll(xs=>xs.map(x=>x.value)),['fr-CA','fr-FR']);
          assert.deepEqual(await page.locator('#vp-mic-mode option').evaluateAll(xs=>xs.map(x=>x.value)),['auto','browser']);
          await page.locator('#vp-handsfree').uncheck();
          // The app re-renders settings after a preference change; reopen only if needed.
          const prefs=page.locator('.vp-setup .vp-preferences');
          if(!await prefs.evaluate(e=>e.open))await prefs.locator('summary').first().click();
          await page.locator('#vp-auto-speak').uncheck();
          await page.locator('[data-vp="start"]').click();
          await page.locator('.camille-current-question').waitFor();
          await page.locator('#vp-draft').fill('Bonjour \u092e\u0948\u0902');
          await page.locator('[data-vp="send"]').click();
          await page.getByText('Speech was recognized in a non-French script.',{exact:false}).waitFor();
          assert.match(await page.locator('.camille-question-meta').innerText(),/1\/14/);
          assert.equal(await page.evaluate(()=>window.__camilleQuestionTestCount),0);
          await page.locator('#vp-draft').fill('Je m’appelle Alex.');
          await page.locator('[data-vp="send"]').click();
          await page.waitForFunction(()=>document.querySelector('.camille-question-meta')?.textContent.includes('2/14'));
          await page.locator('#vp-draft').fill('Je vas Canada.');
          await page.locator('[data-vp="send"]').click();
          await page.getByText('Suggested correction',{exact:true}).waitFor();
          assert.match(await page.locator('.camille-question-meta').innerText(),/2\/14/);
          await page.locator('#vp-draft').fill('Je viens du Canada.');
          await page.locator('[data-vp="send"]').click();
          await page.waitForFunction(()=>document.querySelector('.camille-question-meta')?.textContent.includes('3/14'));
          await inspect('camille-auto-next',[390,1440].includes(width));
          await page.locator('[data-vp="new"]').click();
          await page.locator('.camille-modebar [data-a="camille:pronunciation"]').click();
          await page.getByRole('heading',{name:'Pronunciation coaching'}).waitFor();
          await inspect('camille-pronunciation',[390,1440].includes(width));
          await page.locator('.camille-modebar [data-a="camille:conversation"]').click();
          await page.getByRole('heading',{name:'Choose a conversation'}).waitFor();
          await page.locator('.camille-modebar [data-a="camille:learn"]').click();
          await page.getByRole('heading',{name:'Learn with Camille'}).waitFor();
        }
        if (route==='workbook') {
          const wb=page.frameLocator('iframe.practice-frame');
          const first=wb.locator('[data-workbook-key="0-0"]');
          await first.locator('.workbook-reveal').waitFor();
          assert.equal(await first.locator('.workbook-solution').isVisible(),false);
          await first.locator('.workbook-check').click();
          assert.match(await first.locator('.feedback').innerText(),/Enter an answer/);
          await first.locator('.workbook-reveal').click();
          assert.match(await first.locator('.workbook-solution').innerText(),/Je m’appelle Anna/);
          assert.equal(await first.locator('.workbook-solution .audio-icon').count(),2);
          await first.getByRole('button',{name:'Retry',exact:true}).click();
          assert.equal(await first.locator('.workbook-solution').isVisible(),false);
          await wb.getByRole('button',{name:'Extra practice',exact:true}).click();
          await wb.getByRole('combobox',{name:'Extra practice section'}).selectOption('14');
          const model=wb.locator('[data-workbook-key="14-0"]');
          await model.getByRole('textbox').fill("J'ai mangé une pomme.");
          await model.locator('.workbook-check').click();
          assert.match(await model.locator('.feedback').innerText(),/Correct/);
          await wb.getByRole('combobox',{name:'Extra practice section'}).selectOption('26');
          const reading=wb.locator('[data-workbook-key="26-0"]');
          await reading.locator('.workbook-reveal').click();
          await reading.locator('.workbook-solution').waitFor();
          assert.match(await reading.locator('.workbook-answer').innerText(),/réunion/);
          await wb.getByRole('combobox',{name:'Extra practice section'}).selectOption('53');
          await wb.locator('[data-workbook-key="53-0"] .workbook-reveal').click();
          assert.match(await wb.locator('[data-workbook-key="53-0"] .workbook-solution').innerText(),/Sample response/);
          const iframeWidth=await wb.locator('body').evaluate(e=>({scroll:e.scrollWidth,width:e.clientWidth}));
          assert.ok(iframeWidth.scroll<=iframeWidth.width+2,'Workbook horizontal overflow');
          await inspect('workbook-solutions',[390,1440].includes(width));
        }
        if (route==='reading') {
          await page.locator('#reading-select').selectOption('curriculum-v177-new-student');
          assert.equal(await page.locator('.reading-title h2').innerText(),'Mon premier jour');
          await inspect('curriculum-reading',[390,1440].includes(width));
        }
        if (route==='pronunciation') {
          await page.locator('[data-sn="sec:vowels"]').click();
          await page.locator('.snd').filter({has:page.locator('b',{hasText:/^ou$/})}).click();
          assert.ok(await page.locator('[data-sn^="ex:"]').count()>=3);
          assert.equal(await page.locator('[data-sn^="exslow:"]').count(),await page.locator('[data-sn^="ex:"]').count());
          await inspect('pronunciation-contrast',[390,1440].includes(width));
        }
        if (route==='exam') {
          const examNav=page.locator(width<=900?'#mobile-nav [data-a="tab:exam"]':'#desktop-nav [data-a="tab:exam"]');
          assert.equal(await examNav.getAttribute('aria-current'),'page');
          assert.equal(await page.locator('.exam-workbench-nav [data-exam^="mode:"]').count(),3);
          assert.equal(await page.locator('.exam-progress-panel progress').getAttribute('max'),'42');
          assert.equal(await page.locator('#desktop-nav [data-shell-group="practice"] [data-a="tab:exam"]').count(),0);
          assert.match(await page.locator('.path-topbar').innerText(),/B1 · TCF Canada exam preparation/);
          assert.equal(await page.locator('.path-topbar [data-a^="pathlevel:"]').count(),0);
          assert.equal(await page.locator('[data-ui-section="exam-b1-source"]').count(),1);
          assert.equal(await page.locator('[data-exam-draft]').count(),6);
          assert.deepEqual(await page.locator('[data-exam-draft]').evaluateAll(els=>els.map(el=>el.dataset.examDraft)),['identity','family','french','leisure','work','plans']);
          assert.match(await page.locator('.exam-topics').innerText(),/date de naissance/);
          assert.equal(await page.locator('.exam-pron-full').count(),9);
          assert.equal(await page.locator('.exam-pron-template').count(),6);
          assert.equal(await page.locator('.exam-pron-model').count(),6);
          await page.locator('[data-exam="toggle-pron"]').click();
          assert.equal(await page.locator('.exam-pronunciation').count(),0);
          await page.locator('[data-exam="toggle-en"]').click();
          await page.locator('[data-exam="toggle-pron"]').click();
          assert.equal(await page.locator('.exam-pron-full').count(),9);
          assert.equal(await page.locator('.exam-script-en').count(),0);
          await page.locator('[data-exam="toggle-en"]').click();
          if([390,1440].includes(width)){
            await page.evaluate(()=>{
              const ss=window.speechSynthesis;
              window.__introAudio={original:{utterance:window.SpeechSynthesisUtterance,getVoices:ss.getVoices,speak:ss.speak,cancel:ss.cancel},calls:[]};
              window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};
              ss.getVoices=()=>[{lang:'fr-CA',name:'Mock Canadian French'},{lang:'fr-CA',name:'Mock CA Natural'},{lang:'fr-FR',name:'Mock FR Enhanced'}];
              ss.speak=u=>window.__introAudio.calls.push(u);
              ss.cancel=()=>{};
            });
            try{
              await page.locator('[data-exam="play-original"]').click();
              const first=await page.evaluate(()=>({text:window.__introAudio.calls[0].text,rate:window.__introAudio.calls[0].rate,lang:window.__introAudio.calls[0].lang,voice:window.__introAudio.calls[0].voice.name}));
              assert.match(first.text,/Bonjour, je m'appelle Arjun/);assert.equal(first.rate,.9);assert.equal(first.lang,'fr-CA');assert.equal(first.voice,'Mock CA Natural');
              assert.equal(await page.locator('.exam-intro-current').getAttribute('data-exam-intro-row'),'0');
              await page.evaluate(()=>window.__introAudio.calls[0].onend());
              await page.waitForFunction(()=>window.__introAudio.calls.length===2);
              await page.evaluate(()=>{window.__introAudio.calls[1].onend();document.querySelector('.exam-script-controls [data-exam="stop-audio"]').click()});
              await page.waitForTimeout(350);
              assert.equal(await page.evaluate(()=>window.__introAudio.calls.length),2);
              await page.locator('[data-exam="slow-original"]').click();
              assert.equal(await page.evaluate(()=>window.__introAudio.calls.at(-1).rate),.72);
              await page.locator('.exam-script-controls [data-exam="stop-audio"]').click();
            }finally{
              await page.evaluate(()=>{const ss=window.speechSynthesis,o=window.__introAudio.original;window.SpeechSynthesisUtterance=o.utterance;ss.getVoices=o.getVoices;ss.speak=o.speak;ss.cancel=o.cancel;delete window.__introAudio});
            }
          }
          await page.locator('[data-exam-draft="identity"]').fill('Je m’appelle Alex.');
          await page.locator('[data-exam="draft"]').click();
          assert.match(await page.locator('.exam-draft-preview').innerText(),/Je m’appelle Alex/);
          await inspect('exam-introduction',[390,1440].includes(width));
          const {EXAM_SPEAKING_TOPICS,EXAM_SPEAKING_QUESTIONS}=await import('../modules/exam-speaking-data.js');
          const fixture={schemaVersion:1,kind:'parlons-exam-speaking-profile',introduction:Object.fromEntries(EXAM_SPEAKING_TOPICS.map(t=>[t.id,{fr:'Je m’appelle Camélia.',en:'My name is Camélia.'}])),fullIntroduction:{fr:'Je m’appelle Camélia. Je travaille à Lyon.',en:'My name is Camélia. I work in Lyon.'},answers:Object.fromEntries(EXAM_SPEAKING_QUESTIONS.map((q,i)=>[q.id,{fr:'Une réponse personnelle '+(i+1)+'.',en:'A personal answer '+(i+1)+'.'}]))};
          await page.locator('[data-ui-section="exam-profile"] summary').click();
          await page.locator('#exam-profile-import').setInputFiles({name:'synthetic-profile.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture))});
          await page.locator('.exam-profile summary').getByText('Personal practice profile · My profile').waitFor();
          assert.match(await page.locator('.exam-topics').innerText(),/Camélia/);
          assert.equal(await page.locator('.exam-pron-full,.exam-pron-model').count(),0);
          assert.equal(await page.locator('.exam-pron-template').count(),6);
          await page.locator('[data-exam="mode:practice"]').click();
          assert.equal(await page.locator('.exam-question').getByText('My model answer').count(),0);
          await page.locator('[data-exam="reveal"]').click();
          assert.match(await page.locator('.exam-question').innerText(),/Une réponse personnelle 1/);
          if(!await page.locator('.exam-profile').evaluate(el=>el.open))await page.locator('.exam-profile summary').click();
          await page.locator('[data-exam="profile-remove"]').click();
          assert.equal(await page.evaluate(()=>localStorage.getItem('parlons-exam-profile-v1')),null);
          await page.locator('[data-exam="mode:intro"]').click();

          await page.locator('[data-exam="mode:practice"]').click();
          assert.equal(await page.locator('.exam-followup-card').count(),12);
          assert.equal(await page.locator('.exam-topic-choice').count(),8);
          assert.equal(await page.locator('[data-exam="topic:frequent"]').getAttribute('aria-pressed'),'true');
          await inspect('exam-most-frequent',[390,1440].includes(width));
          await page.locator('[data-exam="topic:all"]').click();
          assert.equal(await page.locator('.exam-followup-card').count(),42);
          assert.equal(await page.locator('#exam-topic,#exam-question').count(),0);
          assert.equal(await page.locator('.exam-card-toggle[aria-expanded="true"]').count(),1);
          assert.equal(await page.locator('.exam-question').getByText('Sample answer · adapt it to your life').count(),0);
          await page.locator('[data-exam="topic:family"]').click();
          assert.equal(await page.locator('.exam-followup-card').count(),7);
          const familyQuestion=page.locator('[data-exam="card:tcf1-family-02"]');
          await familyQuestion.click();
          assert.equal(await familyQuestion.getAttribute('aria-expanded'),'true');
          await familyQuestion.click();
          assert.equal(await page.locator('.exam-card-toggle[aria-expanded="true"]').count(),0);
          await familyQuestion.click();
          await page.locator('[data-exam="reveal"]').click();
          assert.equal(await page.locator('.exam-question').getByText('Sample answer · adapt it to your life').count(),1);
          await page.locator('[data-exam="rate:review"]').click();
          await inspect('exam-followups',[390,1440].includes(width));
          await page.locator('[data-exam="topic:frequent"]').click();
          assert.equal(await page.locator('[data-question-id="tcf1-family-02"] [data-rating="review"]').count(),1);
          assert.equal(await page.locator('.exam-topic-progress progress').getAttribute('value'),'1');
          await page.locator('[data-exam="mode:mock"]').click();
          await page.locator('[data-exam="mock-start"]').click();
          assert.match(await page.locator('#exam-clock').innerText(),/0[12]:[0-5][0-9]/);
          assert.equal(await page.locator('[data-exam="reveal"]').count(),0);
          assert.equal(await page.locator('[data-exam="feedback"]').count(),0);
          await inspect('exam-mock',[390,1440].includes(width));
          await page.locator('[data-exam="mock-next"]').click();
          assert.match(await page.locator('.exam-lab').innerText(),/Question 2 \/ 6/);
          await page.locator('[data-exam="mock-end"]').click();
          assert.match(await page.locator('.exam-lab').innerText(),/Interview complete/);
          await inspect('exam-summary',[390,1440].includes(width));
        }
        if (route==='questions') {
          await page.locator('[data-cq="mode:formation"]').click();
          // Quick Guide links intentionally open Formation Practice. Select Rules explicitly
          // before this independent reference scenario; don't assume the initial tab.
          await page.locator('[data-qf="tab:patterns"]').click();
          assert.equal(await page.locator('[data-qf="tab:patterns"]').getAttribute('aria-pressed'),'true');
          assert.match(await page.locator('.qf-lab').innerText(),/Où est la gare/);
          assert.match(await page.locator('.qf-lab').innerText(),/Combien de temps cela prend-il/);
          assert.equal(await page.locator('.qf-guide-style > small').first().innerText(),'Inversion / direct');
          const formationSectionHeadings=await page.locator('.qf-lab .card > h3').allTextContents();
          assert.deepEqual(formationSectionHeadings,['Core verb and question-word patterns','Everyday questions · location, time, duration and more']);

          await inspect('formation-patterns',[390,1440].includes(width));
          await page.locator('[data-qf="tab:builder"]').click();
          assert.equal(await page.locator('#qf-style').inputValue(),'inversion');
          assert.equal(await page.locator('.cq-top-controls #qf-style, .cq-top-controls #qf-compare-verb').count(),2);
          assert.equal(await page.locator('.cq-content .qf-fields').count(),0);
          assert.equal(await page.locator('.qf-matrix th').nth(1).innerText(),'Inversion');
          await inspect('formation-builder',[390,1440].includes(width));
          await page.locator('[data-cq="mode:conversation"]').click();
          assert.equal(await page.locator('.cq-record [data-cq="record"]').count(),1);
          assert.equal(await page.locator('.cq-record [data-cq="mic"]').count(),0);
          await inspect('conversation-one-mic',[390,1440].includes(width));
          await page.locator('[data-cq="mode:continuous"]').click();
          assert.equal(await page.locator('.cq-top-controls #qa-topic').count(),1);
          assert.equal(await page.locator('.cq-content #qa-topic, .cq-content #qa-repeat, .cq-content [data-cq="qa-play"]').count(),0);
          assert.match(await page.locator('.qa-player').innerText(),/507 pairs · 500 question intents/);
          assert.equal(await page.locator('#qa-repeat').inputValue(),'2');
          // Shared question/answer role styles must remain distinct in light and dark themes.
          const question=page.locator('.qa-exchange .qa-role-question'),reply=page.locator('.qa-exchange .qa-role-answer');
          assert.equal(await question.locator('.qa-role-label').innerText(),'Question');
          assert.equal(await reply.locator('.qa-role-label').innerText(),'Answer');
          for(const theme of ['light','dark']){
            await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
            const qStyle=await question.evaluate(el=>({bg:getComputedStyle(el).backgroundColor,border:getComputedStyle(el).borderInlineStartColor}));
            const aStyle=await reply.evaluate(el=>({bg:getComputedStyle(el).backgroundColor,border:getComputedStyle(el).borderInlineStartColor}));
            assert.notEqual(qStyle.bg,aStyle.bg);assert.notEqual(qStyle.border,aStyle.border);
          }
          await page.evaluate(()=>delete document.documentElement.dataset.theme);
          const qBox=await question.boundingBox(),aBox=await reply.boundingBox();
          if(width<=700)assert.ok(aBox.y>=qBox.y+qBox.height-1,'mobile reply should follow question');

          assert.equal(await page.locator('.cq-top-controls .cq-player').evaluate(el=>el.open),false);
          await page.locator('.cq-top-controls .cq-player summary').click();
          await page.locator('#qa-repeat').selectOption('3');
          assert.equal(await page.locator('.cq-top-controls .cq-player').evaluate(el=>el.open),true,'Playback disclosure must stay open after changing repetitions');
          await page.locator('#qa-style').selectOption('inversion');
          assert.equal(await page.locator('.cq-top-controls .cq-player').evaluate(el=>el.open),true);
          await page.locator('[data-cq="qa-english"]').click();
          assert.equal(await page.locator('.qa-exchange').getByText('My name is Alex.',{exact:true}).count(),0);
          // Device voices/utterances are mocked to verify wiring without depending
          // on the CI machine's installed speech packs or an audible output device.
          await page.evaluate(()=>{
            const ss=window.speechSynthesis;
            window.__qaAudioOriginal={utterance:window.SpeechSynthesisUtterance,getVoices:ss.getVoices,speak:ss.speak,cancel:ss.cancel};
            window.__qaAudioCalls=[];
            window.SpeechSynthesisUtterance=class {constructor(text){this.text=text}};
            ss.getVoices=()=>[{name:'Nicolas',voiceURI:'test-q',lang:'fr-CA'},{name:'Antoine (Natural)',voiceURI:'test-a',lang:'fr-CA'},{name:'English',voiceURI:'test-en',lang:'en-CA'}];
            ss.speak=u=>window.__qaAudioCalls.push(u);ss.cancel=()=>{};
            ss.dispatchEvent(new Event('voiceschanged'));
          });
          assert.match(await page.locator('.qa-speakers').innerText(),/Natural-quality male answer voice selected/);
          assert.equal(await page.locator('.qa-speaker-grid select, [data-cq="qa-swap"]').count(),0);
          await page.locator('[data-cq="qa-preview:question"]').click();
          await page.locator('[data-cq="qa-preview:answer"]').click();
          assert.deepEqual(await page.evaluate(()=>window.__qaAudioCalls.map(u=>[u.voice.voiceURI,u.lang])),[['test-q','fr-CA'],['test-a','fr-CA']]);
          assert.equal(await page.locator('#qa-background').isChecked(),true);
          await page.locator('#qa-keep-awake').check();
          assert.equal(await page.locator('#qa-keep-awake').isChecked(),true);
          await inspect('questions-continuous-qa',[390,1440].includes(width));
          await page.locator('#qa-keep-awake').uncheck();
          // Independent audio preference: English first, same French voice,
          // ordinary English visibility does not change the speech setting.
          assert.equal(await page.locator('#cq-english-audio').isChecked(),false);
          await page.locator('#cq-english-audio').check();
          await page.locator('[data-cq="qa-play"]').click();
          assert.deepEqual(await page.evaluate(()=>[window.__qaAudioCalls.at(-1).voice.voiceURI,window.__qaAudioCalls.at(-1).lang]),['test-en','en-CA']);
          await page.evaluate(()=>window.__qaAudioCalls.at(-1).onend());
          assert.deepEqual(await page.evaluate(()=>[window.__qaAudioCalls.at(-1).voice.voiceURI,window.__qaAudioCalls.at(-1).lang]),['test-q','fr-CA']);
          await page.locator('[data-cq="qa-pause"]').click();
          await inspect('questions-english-first',[390,1440].includes(width));
          await page.locator('#cq-english-audio').uncheck();

          // Reference player: retain normal role audio and exact next-line cursor.
          await page.locator('[data-cq="mode:bank"]').click();
          await page.locator('[data-cq="display:answers"]').click();
          await page.locator('#cq-topic').selectOption('Places & directions');
          assert.equal(await page.locator('.cq-top-controls #cq-search, .cq-top-controls #cq-topic, .cq-top-controls #cq-player-repeat').count(),3);
          assert.equal(await page.locator('.cq-content #cq-search, .cq-content .cq-display, .cq-content .cq-player').count(),0);
          if(!await page.locator('.cq-player').evaluate(el=>el.open))await page.locator('.cq-player summary').click();
          assert.equal(await page.locator('#cq-player-auto-next').isChecked(),true);
          await page.locator('[data-cq="all"]').click();
          assert.equal(await page.locator('[data-cq="bank-pause"]').isEnabled(),true);
          await page.evaluate(()=>window.__qaAudioCalls.at(-1).onend());
          await page.locator('[data-cq="bank-pause"]').click();
          assert.match(await page.locator('.cq-bank-player-status').innerText(),/Paused.*Answer/s);
          await page.locator('[data-cq="bank-resume"]').click();
          assert.equal(await page.evaluate(()=>window.__qaAudioCalls.at(-1).voice.voiceURI),'test-a');
          await page.locator('[data-cq="stop"]').click();
          assert.match(await page.locator('.cq-bank-player-status').innerText(),/Stopped/);
          await inspect('question-bank-resume',[390,1440].includes(width));
          await page.locator('#cq-topic').selectOption('All');
          await page.evaluate(()=>{

            const ss=window.speechSynthesis,o=window.__qaAudioOriginal;
            window.SpeechSynthesisUtterance=o.utterance;ss.getVoices=o.getVoices;ss.speak=o.speak;ss.cancel=o.cancel;
            delete window.__qaAudioOriginal;delete window.__qaAudioCalls;ss.dispatchEvent(new Event('voiceschanged'));
          });

          await page.locator('[data-cq="mode:bank"]').click();
          await page.locator('[data-cq="display:answers"]').click();
          const turns=page.locator('.cq-dialogue-turn');
          assert.equal(await turns.count(),20);
          assert.equal(await turns.nth(0).getAttribute('data-cq-turn'),'name');
          assert.equal(await turns.nth(1).getAttribute('data-cq-turn'),'origin');
          assert.equal(await turns.nth(2).getAttribute('data-cq-turn'),'canada-since');
          assert.equal(await turns.first().locator('.cq-dialogue-questions .cq-style-cell').count(),3);
          assert.equal(await turns.first().locator('.cq-dialogue-questions button:visible').count(),6);
          assert.equal(await turns.first().locator('.cq-current-reply').count(),1);
          assert.equal(await turns.first().locator('.cq-dialogue-questions.qa-role-question').count(),1);
          assert.equal(await turns.first().locator('.cq-dialogue-reply.qa-role-answer').count(),1);
          await inspect('question-dialogues',[390,1440].includes(width));
          await page.locator('[data-cq="english"]').click();
          assert.equal(await turns.first().locator('.cq-turn-meaning').count(),0);
          await inspect('question-dialogues-french-only');
          await page.locator('[data-cq="english"]').click();
          await page.locator('[data-cq="practice-reply:name"]').click();
          assert.equal(await page.locator('.cq-reveal').count(),0);
          await inspect('question-dialogue-reply-hidden');
          await page.locator('[data-cq="reveal"]').click();
          await page.locator('.cq-reveal').waitFor();
          await inspect('question-dialogue-reply-revealed');
        }
        if (route==='vocab') {
          assert.equal(await page.locator('#app [data-a^="pathlevel:"]').count(),0);
          await page.locator('[data-master="vm:Important"]').click();
          assert.match(await page.locator('#app').innerText(),/224 important entries/);
          assert.equal(await page.locator('[data-important-id]').count(),24);
          await inspect('vocab-important',[390,1440].includes(width));
          await page.locator('[data-master="important-type:N"]').click();
          assert.match(await page.locator('#app').innerText(),/50 important entries/);
          assert.equal(await page.locator('[data-important-type="N"]').count(),24);
          const importantSearch=page.locator('[data-mf="importantSearch"]');
          await importantSearch.fill('computer');await importantSearch.dispatchEvent('change');
          assert.match(await page.locator('#app').innerText(),/1 important entries/);
          assert.match(await page.locator('#app').innerText(),/ordinateur/);
          assert.equal(await page.locator('.important-actions .audio-play:visible').count(),1);
          assert.equal(await page.locator('.important-actions .audio-slow:visible').count(),1);
          await inspect('vocab-important-search');
          await page.locator('[data-master="vm:Explore"]').click();
          await page.locator('[data-mf="level"]').selectOption('A0');
          for (const kind of ['True friends','False friends']) {
            await page.locator('#app [data-master="cognate:'+kind+'"]').click();
            await page.locator('#app .vm-pron-hint').first().waitFor({state:'visible'});
            await inspect(kind==='True friends'?'vocab-true-friends':'vocab-false-friends',[390,1440].includes(width));
          }
          await page.locator('#app [data-master="cognate:All"]').click();
          const replies=page.locator('#app [data-master="replytopic"]');
          await replies.click();
          assert.match(await page.locator('#app').innerText(),/35 matching entries/);
          assert.match(await page.locator('#app').innerText(),/Je vais bien/);
          assert.equal(await page.locator('#app .vm-word-audio button.audio-play:visible').count(),12);
          assert.equal(await page.locator('#app .vm-word-audio button.audio-slow:visible').count(),12);
          await inspect('vocab-everyday-replies',[390,1440].includes(width));
          const replySearch=page.locator('#app input[data-mf="query"]');
          await replySearch.fill('no question');
          await replySearch.dispatchEvent('change');
          assert.match(await page.locator('#app').innerText(),/2 matching entries/);
          assert.match(await page.locator('#app').innerText(),/Je n'ai pas de questions/);
          await inspect('vocab-reply-search');
          await replies.click();
          await page.locator('#app [data-master="homophones"]').click();
          assert.match(await page.locator('#app').innerText(),/12 matching groups/);
          const soundGroup=page.locator('[data-homophone-group="ou"]');
          assert.equal(await soundGroup.locator('.vm-homophone-row').count(),2);
          assert.equal(await soundGroup.locator('.audio-play:visible').count(),4);
          assert.equal(await soundGroup.locator('.audio-slow:visible').count(),4);
          await inspect('vocab-homophones',[390,1440].includes(width));
          await replySearch.fill('où');
          await replySearch.dispatchEvent('change');
          assert.match(await page.locator('#app').innerText(),/1 matching groups · 2 forms/);
          await inspect('vocab-homophone-search');
          await replySearch.fill('market');
          await replySearch.dispatchEvent('change');
          await page.locator('[data-master="homophone-practice:marche"]').click();
          assert.match(await page.locator('#app').innerText(),/Je vais au ____/);
          assert.equal(await page.locator('[data-master="homophone-listen"]').count(),1);
          assert.equal(await page.locator('[data-master="homophone-listen-slow"]').count(),1);
          await inspect('vocab-homophone-dictation',[390,1440].includes(width));
          await page.locator('#vm-answer').fill('marché');
          await page.locator('[data-master="check"]').click();
          assert.match(await page.locator('#app').innerText(),/Correct!/);
          await page.locator('[data-master="vm:Explore"]').click();
          await page.locator('[data-master="similar-sounds"]').click();
          assert.match(await page.locator('#app').innerText(),/17 matching groups/);
          const similarGroup=page.locator('[data-similar-sound-group="mari"]');
          assert.equal(await similarGroup.locator('.vm-homophone-row').count(),3);
          assert.equal(await similarGroup.locator('.audio-play:visible').count(),6);
          assert.equal(await similarGroup.locator('.audio-slow:visible').count(),6);
          await inspect('vocab-similar-sounds',[390,1440].includes(width));
          await replySearch.fill('marié');
          await replySearch.dispatchEvent('change');
          assert.match(await page.locator('#app').innerText(),/1 matching groups · 3 forms/);
          await inspect('vocab-similar-search');
          await page.locator('[data-master="homophone-practice:mari"]').click();
          assert.match(await page.locator('#app').innerText(),/Mon ____ travaille/);
          await page.locator('#vm-answer').fill('mari');
          await page.locator('[data-master="check"]').click();
          assert.match(await page.locator('#app').innerText(),/Correct!/);
          await inspect('vocab-similar-dictation',[390,1440].includes(width));
          await page.locator('[data-master="vm:Explore"]').click();
          await page.locator('[data-master="similar-expressions"]').click();
          assert.match(await page.locator('#app').innerText(),/22 matching groups/);
          const farewell=page.locator('[data-expression-group="farewell"]');
          assert.equal(await farewell.locator('.vm-homophone-row').count(),6);
          assert.equal(await farewell.locator('.audio-play:visible').count(),6);
          assert.equal(await farewell.locator('.audio-slow:visible').count(),6);
          await inspect('vocab-expressions',[390,1440].includes(width));
          await replySearch.fill('see you soon');
          await replySearch.dispatchEvent('change');
          assert.match(await page.locator('#app').innerText(),/1 matching groups · 6 expressions/);
          await page.locator('[data-master="homophone-practice:farewell"]').click();
          assert.doesNotMatch(await page.locator('#app').innerText(),/À bientôt !/);
          await page.locator('#vm-answer').fill('À tout à l’heure');
          await page.locator('[data-master="check"]').click();
          assert.match(await page.locator('#app').innerText(),/Correct!/);
          await inspect('vocab-expression-recall',[390,1440].includes(width));
          await page.locator('[data-master="vm:Explore"]').click();
          await page.locator('[data-master="cognate:All"]').click();
          await page.locator('[data-mf="level"]').selectOption('All');
          await page.locator('[data-master="vm:Daily"]').click();
          await page.locator('[data-vlab-field="fresh"]').selectOption('5');
          await page.locator('[data-vlab="start"]').click();
          await inspect('vocab-daily-batch',[390,1440].includes(width));
          await page.locator('[data-vlab="ready"]').click();
          assert.equal(await page.locator('[data-vlab="check"]').isDisabled(),true);
          await inspect('vocab-listening-recall');
          await page.locator('[data-master="vm:Mind maps"]').click();
          await inspect('vocab-connections',[390,1440].includes(width));
          await page.locator('[data-master="vm:Revision"]').click();
          await inspect('vocab-smart-revision',[390,1440].includes(width));
          await page.locator('[data-master="vm:Explore"]').click();
        }
        if (route==='foundations') {
          const compare=page.locator('#app [data-fd="learn"]');
          if (await compare.count()) { await compare.click(); await inspect('foundations-compare', [390,1440].includes(width)); }
        }
        if (route==='learn') {
          assert.equal(await page.locator('#app [data-a^="pathlevel:"]').count(),0);
          assert.equal(await page.locator('#app .academy-catalog [data-a^="open:"]').count(),78);
          assert.equal(await page.locator('#app [data-academy-level]').count(),4);
          const firstLevel=page.locator('#app [data-academy-level="A0"]');
          if(!await firstLevel.evaluate(e=>e.open))await firstLevel.locator(':scope > summary').click();
          const lesson=page.locator('#app button[data-a^="open:"]').first();
          if (await lesson.isVisible()) { await lesson.click(); await inspect('lesson', [390,1440].includes(width)); }
          const openColors=page.locator('.academy-roadmap button[data-a^="open:"]').filter({hasText:'Colors'});
          const colorsRoadmap=page.locator('details.academy-roadmap');
          if(!await colorsRoadmap.evaluate(e=>e.open))await colorsRoadmap.locator(':scope > summary').click();
          const colorGroup=colorsRoadmap.locator("details.academy-group").filter({hasText:"Everyday building blocks"});
          if(!await colorGroup.evaluate(e=>e.open))await colorGroup.locator(":scope > summary").click();
          await openColors.click();
          const colours=page.getByRole('region',{name:'Colour comparison · masculine and feminine'});
          await colours.waitFor();
          assert.equal(await colours.locator('tbody tr').count(),15);
          assert.equal(await colours.locator('.academy-article-example').count(),30);
          assert.equal(await colours.locator('button.audio-play:visible').count(),60);
          assert.equal(await colours.locator('button.audio-slow:visible').count(),60);
          assert.equal(await colours.locator('.academy-article-label:visible').count(),width<=760?30:0);
          await colours.scrollIntoViewIfNeeded();
          await inspect('colour-comparison',[390,1440].includes(width));
          await page.locator('#app [data-a="back"]').click();
          const a1=page.locator('#app [data-academy-level="A1"]');
          if(!await a1.evaluate(e=>e.open))await a1.locator(':scope > summary').click();
          await inspect('full-curriculum-expanded',[390,1440].includes(width));
          await a1.locator('[data-a="open:10"]').click();
          assert.equal(await page.locator('#app [data-a^="pathlevel:"]').count(),0);
          assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('parlons-level-path-v1')).selected),'A0');
          const articles=page.locator('.academy-article-table');
          await articles.waitFor();
          assert.equal(await articles.locator('.academy-article-example').count(),30);
          assert.equal(await articles.locator('.academy-article-example button.audio-play:visible').count(),30);
          assert.equal(await articles.locator('.academy-article-example button.audio-slow:visible').count(),30);
          assert.equal(await articles.locator('tbody tr').count(),7);
          assert.equal(await articles.locator('.academy-article-label:visible').count(),width<=760?28:0);
          await articles.scrollIntoViewIfNeeded();
          await inspect('article-comparison',[390,1440].includes(width));
          await page.locator('#app [data-a="back"]').click();

        }
        if (route==='prog') {
          for (const sub of ['adaptive','weak','readiness']) {
            await page.locator('.progress-nav [data-a="tab:'+sub+'"]').click();
            await inspect(sub);
          }
        }
        if (route==='chat') {
          await page.locator('.camille-modebar [data-a="camille:conversation"]').click();
          await inspect('partner', [390,1440].includes(width));
        }
      } catch (error) { failures.push(width+' '+route+': '+error.message.split('\n').slice(0,8).join('\n')+'\n'+(error.stack?.split('\n').find(line=>line.includes('browser-responsive.mjs:'))||'')); }
    }
    try {
      await navigate('today');
      await page.locator('#shell-settings-toggle').click();
      await page.locator('#shell-theme').click();
      await page.locator('#settings-close').click();
      await inspect('today-theme-alternate', [390,1440].includes(width));
      await page.locator('#shell-coach').click();
      await page.locator('#coach-close').click();
      assert.equal(await page.locator('#coach').isVisible(),false);
      await page.reload();
      await page.locator('#app h1').first().waitFor();
      await inspect('reload');
    } catch (error) { failures.push(width+' settings/theme: '+error.message.split('\n')[0]); }
    await context.close();
  }
} finally {
  await browser?.close();
  await new Promise(ok=>server.close(ok));
  await writeFile(resolve(out,'results.json'),JSON.stringify({results,failures},null,2));
}
console.log(JSON.stringify({viewChecks:results.length, failures},null,2));
assert.deepEqual(failures, [], 'Responsive/browser smoke checks failed; see test-results/responsive');
