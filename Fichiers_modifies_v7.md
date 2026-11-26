# Mes entraînements — essai Design Pro v7

## index.html

```html
<!doctype html>
<html lang="fr">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#253f69">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="apple-touch-icon" href="./icon-192.png">
<title>Mes entraînements</title>
<style>

:root{color-scheme:light dark;--bg:#f1f5fa;--card:#fff;--ink:#233451;--muted:#526480;--accent:#253f69;--edge:#cbd5e2;--wash:#e7edf5;--mint:#e2f2eb;--green:#116454;--warm:#fff0d5;--warmInk:#67420e}
@media(prefers-color-scheme:dark){:root{--bg:#121d2b;--card:#1d2b3e;--ink:#edf2fa;--muted:#b4c2d7;--accent:#365e91;--edge:#50627c;--wash:#283950;--mint:#173d36;--green:#b5ebd9;--warm:#443520;--warmInk:#ffe3ad}}
*{box-sizing:border-box}
[hidden]{display:none!important}
body{margin:0;background:var(--bg);color:var(--ink);font:1rem/1.5 "Trebuchet MS",system-ui,sans-serif}
main{max-width:1000px;margin:auto;padding:28px 24px max(32px,env(safe-area-inset-bottom))}
h1,h2,p{margin:0 0 12px}
h1{font-size:clamp(1.9rem,5vw,2.8rem);line-height:1.1;letter-spacing:-.045em}
h2{font-size:1.5rem;line-height:1.2;letter-spacing:-.025em}
h3{font-size:1rem}
button,input,select{font:inherit}
button,select{min-height:48px;border:1px solid var(--edge);border-radius:9px;background:var(--card);color:var(--ink);padding:10px 14px;cursor:pointer;max-width:100%}
button{font-weight:600;touch-action:manipulation}
button:disabled{opacity:.5;cursor:default}
button:active:not(:disabled){transform:translateY(1px)}
button:focus-visible,select:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #c1751a;outline-offset:3px}
.primary{background:var(--accent);color:#fff;border-color:var(--accent)}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
label{display:flex;align-items:center;gap:10px;min-height:48px}
select{min-width:0}
input:not([type=checkbox]){min-width:0;max-width:100%;min-height:48px;background:var(--card);color:var(--ink);border:1px solid var(--edge);border-radius:8px;padding:8px 10px}
input[type=checkbox]{width:22px;height:22px;flex:none;accent-color:var(--accent)}
#nav{display:flex;gap:8px;margin-bottom:30px}
#nav button{border:0;background:transparent;color:var(--muted)}
#nav button[aria-pressed=true]{background:var(--ink);color:var(--card)}
#home{padding:0;background:transparent}
.homeHead{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 0 24px}
.homeHead h1{margin:0}
.homeHead label{font-size:.9rem;color:var(--muted)}
#profiles{font-weight:700;color:var(--ink)}
.activities{display:grid;grid-template-columns:1.1fr 1fr;gap:20px;margin-bottom:20px}
.activity{min-width:0;padding:24px;background:var(--card);border-radius:20px}
.activity h2{font-size:1.8rem;margin-bottom:8px}
.activity:first-child{border-top:5px solid var(--accent)}
.activity:last-child{background:var(--mint);border-top:5px solid var(--green);display:flex;flex-direction:column;align-items:flex-start}
.activity:last-child p{max-width:28ch}
#mentalStart{background:var(--green);color:var(--card);border-color:var(--green);margin-top:auto}
.activity .row{margin-bottom:0}
.activity .row button{flex:1}
#pack{width:100%}
.activity label{flex-direction:column;align-items:flex-start;margin:18px 0}
#personal{color:var(--muted);font-size:.9rem}
#lastScore{margin-top:22px;font-size:1.1rem}
#lastScore:empty{display:none}
#lastResult{margin-bottom:12px}
section:not(#home){background:var(--card);padding:26px;border-radius:20px}
fieldset{min-inline-size:0;border:1px solid var(--edge);border-radius:12px;margin:14px 0;padding:14px}
legend{padding:0 7px;font-weight:700}
#customPanel{background:var(--card);margin-top:20px}
#customPanel form>label{color:var(--muted);font-size:.9rem}
#customPanel .row{align-items:center}
#customNumber{width:130px}
#customChoices label,#options label{padding:6px 10px;border:1px solid var(--edge);border-radius:8px}
#customStatus:empty,#settingsStatus:empty{display:none}
#customChoices p{color:var(--muted)}
#practiceCustom{margin-top:4px}
#profileForm{margin-bottom:20px}
#notice{padding:12px;background:var(--warm);color:var(--warmInk);border-radius:8px}
#play{max-width:560px;margin:auto;padding:22px}
.playHead{justify-content:space-between;align-items:center}
.playHead p{margin:0;font-weight:700;font-variant-numeric:tabular-nums}
#streak{font-size:.9rem;color:var(--muted);margin-bottom:16px}
.questionZone{background:var(--mint);color:var(--green);border-radius:14px;padding:24px 16px;max-height:30dvh;overflow:auto;overflow-wrap:anywhere;scrollbar-gutter:stable}
#prompt{font-size:clamp(1.3rem,5vw,2.2rem);font-weight:700;line-height:1.3;text-align:center;margin:0}
#hint{font-size:1rem;line-height:1.4;margin:12px 0 0;text-align:center}
#hint:empty{display:none}
#answer{display:block;min-height:64px;margin:14px 0;font-size:2rem;font-weight:700;text-align:center;border-bottom:2px solid var(--edge);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
#keys{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
#keys button{min-height:58px;font-size:1.3rem;background:var(--wash);border:0;border-bottom:3px solid var(--edge);font-variant-numeric:tabular-nums}
#keys button.primary{background:var(--accent);color:#fff;border-color:var(--accent);font-size:1rem}
#keys button:nth-child(10){font-size:1rem}
#skip{width:100%;margin-top:12px}
#anchor{display:block;margin:18px auto}
#resultActivity{color:var(--muted)}
#note{display:block;font-size:clamp(2rem,5vw,3rem);line-height:1.2;font-weight:700;letter-spacing:-.04em;color:var(--green);padding:20px;background:var(--mint);border-radius:12px;margin:18px 0}
#summary p{margin:0 0 12px}
#summary ul{padding-left:22px}
#summary li{padding:8px 0}
#historyList{display:grid;gap:10px}
#historyList button{text-align:left;padding:16px;border-radius:10px;border-left:4px solid var(--accent)}
#historyList small{display:block;font-weight:400;color:var(--muted);margin-top:5px}
#progressViews button[aria-pressed=true],#tabs button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}
#historyView>label{margin:18px 0}
#historyPack{flex:1}
#trend,#detail{color:var(--muted)}
#board{overflow:auto;max-width:100%;padding-bottom:8px}
table{border-spacing:4px;text-align:center;font-size:.85rem}
th{padding:3px}
td button{width:44px;min-height:44px;padding:0;border:0;border-radius:6px;color:#17251e;font-size:.85rem}
.legend span{display:inline-block;padding:4px 7px;border-radius:5px;margin:2px;color:#17251e;font-size:.85rem}
[data-box="0"]{background:#e1e5ec}[data-box="1"]{background:#f5b6b0}[data-box="2"]{background:#ffd09a}[data-box="3"]{background:#f6e789}[data-box="4"]{background:#badfba}[data-box="5"]{background:#246344}
td button[data-box="5"],.legend span[data-box="5"]{color:#fff}
#mastery{font-weight:700}
#settings>label{margin:8px 0}
#settings>.row{margin-top:20px}
#reset{color:#ab3429}
#verify{background:var(--warm);color:var(--warmInk);padding:16px;border-radius:10px}
.fraction{display:inline-flex;vertical-align:middle;flex-direction:column;text-align:center;line-height:1.15;margin-inline:.2em}
.fraction span:first-child{border-bottom:2px solid currentColor;padding:0 .2em .12em}
.fraction span:last-child{padding-top:.12em}
pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;user-select:text}
@media(max-width:620px){
 main{padding:22px 14px calc(102px + env(safe-area-inset-bottom))}
 .homeHead{align-items:flex-start;flex-direction:column;gap:14px;margin-bottom:20px}
 .homeHead label{width:100%;justify-content:space-between}
 .homeHead select{min-width:150px}
 .activities{grid-template-columns:1fr;gap:14px}
 .activity{padding:20px;border-radius:16px}
 .activity:last-child{display:block}
 .activity h2{font-size:1.5rem}
 .activity label{margin:12px 0}
 #mentalStart{width:100%;margin-top:8px}
 #nav{position:fixed;bottom:0;left:0;right:0;z-index:10;padding:10px 10px calc(10px + env(safe-area-inset-bottom));margin:0;background:var(--card);border-top:1px solid var(--edge);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
 #nav button{font-size:.85rem;padding:10px 2px;min-height:48px;border-radius:8px}
 section:not(#home){padding:18px;border-radius:16px}
 #play{padding:0;background:transparent;max-width:480px}
 #play .questionZone{padding:18px 12px}
 #customNumber{width:100px}
 #customForm button{flex:1}
 #customPanel{padding:12px}
 #historyView>label{flex-direction:column;align-items:stretch}
 #keys{gap:8px}
 #keys button{min-height:54px}
}
@media(max-height:650px) and (max-width:620px){
 main:has(#play:not([hidden])){padding-top:10px;padding-bottom:12px}
 #play .questionZone{max-height:24dvh;padding:12px}
 #streak{margin-bottom:8px}
 #answer{min-height:44px;font-size:1.6rem;margin:8px 0}
 #keys button{min-height:44px;padding:6px}
 .playHead{margin-bottom:6px}
 #skip{margin-top:8px}
}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}button:active:not(:disabled){transform:none}}
</style>
<main>
<nav id="nav" aria-label="Navigation">
<button data-page="home">Menu principal</button>
<button data-page="progress">Progression</button>
<button data-page="settings">Réglages</button>
</nav>
<p id="notice" role="status" hidden></p>
<section id="home">
<div class="homeHead"><h1>Mes entraînements</h1>
<label>Profil <select id="profiles"></select></label></div>
<form id="profileForm" hidden>
<label for="profileName">Prénom du nouveau profil</label>
<div class="row"><input id="profileName" autocomplete="off" maxlength="30" required><button>Créer</button></div>
<p id="profileStatus" role="status"></p>
</form>
<div class="activities">
<div class="activity">
<h2>Tables & équations</h2>
<label>Paquet <select id="pack"><option value="base">Tables de base</option><option value="extra">Tables remarquables</option><option value="mix">Mélange</option><option value="custom">Mes tables</option></select></label>
<p id="personal"></p>
<div class="row">
<button class="primary" id="count">20 questions</button>
<button class="primary" id="timed">5 minutes</button>
</div>
</div>
<div class="activity">
<h2>Défi mental</h2>
<p>Deux minutes pour calculer, trouver une astuce et résoudre des problèmes du quotidien.</p>
<button class="primary" id="mentalStart">Lancer le défi</button>
</div>
</div>
<p id="lastScore"></p>
<button id="lastResult" hidden>Revoir mon dernier bilan</button>
<div id="customHome">
<fieldset id="customPanel">
<legend>Mes tables personnalisées</legend>
<form id="customForm">
<label for="customNumber">Numéro de table (1 à 9 999)</label>
<div class="row"><input id="customNumber" type="number" min="1" max="9999" inputmode="numeric" placeholder="16 ou 17" required><button>Ajouter la table</button></div>
</form>
<label>Multiplier par <select id="customMax"><option value="10">1 à 10</option><option value="12">1 à 12</option></select></label>
<div id="customChoices" class="row"></div>
<p id="customStatus" role="status"></p>
<button type="button" id="practiceCustom" hidden>Aller aux séances de mes tables</button>
</fieldset>
</div>
</section>
<section id="play" hidden>
<div class="row playHead"><p id="meter"></p><button id="stop">Terminer</button></div>
<p id="streak"></p>
<div class="questionZone"><p id="prompt" aria-live="polite"></p>
<p id="hint" aria-live="polite"></p></div>
<output id="answer" aria-label="Réponse"></output>
<button id="anchor" class="primary" hidden>J’ai lu, commencer</button>
<div id="keys" aria-label="Clavier numérique"></div>
<button id="skip" hidden>Passer cette question</button>
</section>
<section id="results" hidden>
<h2>Bilan de la séance</h2>
<p id="resultActivity"></p>
<strong id="note"></strong>
<div id="summary"></div>
<div class="row"><button class="primary" id="backHome">Menu principal</button><button id="seeHistory">Tous mes résultats</button></div>
<button id="share" class="primary">Envoyer mon bilan</button>
<p id="shareStatus" role="status"></p>
<pre id="shareText" hidden></pre>
</section>
<section id="progress" hidden>
<h2 id="progressTitle">Progression</h2>
<div class="row" id="progressViews">
<button data-view="history" aria-pressed="true">Historique</button>
<button data-view="grid" aria-pressed="false">Grille des tables</button>
</div>
<div id="historyView">
<label>Exercice <select id="historyPack"><option value="all">Tous les exercices</option><option value="base">Tables de base</option><option value="extra">Tables remarquables</option><option value="mix">Mélange</option><option value="custom">Mes tables</option><option value="mental">Défi mental</option></select></label>
<p id="trend"></p>
<div id="historyList"></div>
</div>
<div id="gridView" hidden>
<div class="row" id="tabs">
<button data-pack="base" aria-pressed="true">Tables de base</button>
<button data-pack="extra" aria-pressed="false">Remarquables</button>
<button data-pack="custom" aria-pressed="false">Mes tables</button>
</div>
<p class="legend"><span data-box="0">Jamais vu</span><span data-box="1">1</span><span data-box="2">2</span><span data-box="3">3</span><span data-box="4">4</span><span data-box="5">5</span></p>
<p id="mastery"></p>
<p id="detail" role="status">Touche une case pour voir son détail.</p>
<div id="board" tabindex="0" aria-label="Grille défilante des produits"></div>
</div>
</section>
<section id="settings" hidden>
<h2 id="settingsTitle">Réglages</h2>
<div id="customSettings"></div>
<label>Tables de base jusqu’à <select id="max"><option>10</option><option>12</option></select></label>
<label><input id="clock" type="checkbox"> Afficher le chrono</label>
<label><input id="sound" type="checkbox"> Activer les sons</label>
<fieldset><legend>Tables remarquables actives</legend><div class="row" id="options"></div></fieldset>
<p id="settingsStatus" role="status"></p>
<div class="row">
<button id="export">Exporter la progression</button>
<button id="import">Importer la progression</button>
<input id="file" type="file" accept=".json,application/json" hidden>
<button id="reset">Réinitialiser</button>
</div>
<div id="verify" hidden>
<p>Effacer la progression du profil actif et rétablir ses réglages par défaut ?</p>
<button id="erase">Tout effacer</button> <button id="cancel">Annuler</button>
</div>
</section>
</main>
<script src="./tables.js"></script>
<script src="./mental.js"></script>
<script>
'use strict';
const $ = id => document.getElementById(id);
const names = {base:'Tables de base',extra:'Tables remarquables',mix:'Mélange',custom:'Mes tables',mental:'Défi mental'};
const types = ['précipitation','connaissance','fragile'];
const fresh = () => ({
  version:1,max:10,clock:true,sound:false,enabled:[11,12,25],history:[],
  base:{sessions:0,record:0,items:{}},
  extra:{sessions:0,record:0,items:{}},mix:{sessions:0,record:0},
  custom:{sessions:0,record:0,items:{},max:10,tables:[],selected:[]}
});
const integer = (n,min,max) => Number.isSafeInteger(n) && n>=min && n<=max;
function parse(raw){
  const data=JSON.parse(raw), clean=fresh();
  if(data?.version!==1 || ![10,12].includes(data.max) ||
     typeof data.clock!=='boolean' || typeof data.sound!=='boolean' ||
     !Array.isArray(data.enabled) || !data.enabled.every(n=>tables.includes(n))) throw Error();
  Object.assign(clean,{max:data.max,clock:data.clock,sound:data.sound,enabled:[...new Set(data.enabled)]});
  if(data.custom){
    const custom=data.custom;
    if(![10,12].includes(custom.max) || !Array.isArray(custom.tables) ||
       !custom.tables.every(n=>integer(n,1,9999)) || !Array.isArray(custom.selected)) throw Error();
    const list=[...new Set(custom.tables)];
    Object.assign(clean.custom,{max:custom.max,tables:list,
      selected:[...new Set(custom.selected.filter(n=>list.includes(n)))]});
  }
  for(const p of ['base','extra',...(data.custom?['custom']:[])]){
    const source=data[p], target=clean[p];
    if(!source || !integer(source.sessions,0,1e9) || !integer(source.record,0,1e9) ||
       !source.items || typeof source.items!=='object' || Array.isArray(source.items)) throw Error();
    Object.assign(target,{sessions:source.sessions,record:source.record});
    for(const f of p==='custom'?customFacts(clean.custom.tables,12):facts[p]){
      if(!Object.hasOwn(source.items,f.id)) continue;
      const item=source.items[f.id];
      if(!item || !integer(item.box,1,5) || !Array.isArray(item.errors) ||
         !item.errors.every(e=>types.includes(e))) throw Error();
      target.items[f.id]={box:item.box,errors:item.errors.slice(-8)};
    }
  }
  if(data.mix && integer(data.mix.sessions,0,1e9) && integer(data.mix.record,0,1e9)){
    clean.mix={sessions:data.mix.sessions,record:data.mix.record};
  }
  if(Array.isArray(data.history)){
    clean.history=data.history.filter(validSession).slice(0,150);
  }
  return clean;
}
function customFacts(list,max){
  const unique=new Map();
  for(const a of list){
    for(const b of range(1,max)){
      const f=fact('custom',a,b);
      if(!unique.has(f.id)) unique.set(f.id,f);
    }
  }
  return [...unique.values()];
}
function validSession(entry){
  if(entry && (entry.pack==='mental')!==(entry.mode==='challenge')) return false;
  if(entry?.pack==='mental' && (!integer(entry.elapsed,0,120000) ||
    !integer(entry.skipped,0,entry.total-entry.score) ||
    !integer(entry.problems,0,entry.score) || !integer(entry.level,0,2))) return false;
  return entry && Object.hasOwn(names,entry.pack) && ['count','time','challenge'].includes(entry.mode) &&
    integer(entry.date,1,8640000000000000) && integer(entry.total,1,1e9) &&
    integer(entry.score,0,entry.total) && integer(entry.average,0,1e12) &&
    Array.isArray(entry.details) && entry.details.length<=12 &&
    entry.details.every(line=>typeof line==='string' && line.length<=5000) &&
    Array.isArray(entry.missed) && entry.missed.length<=127*6 &&
    entry.missed.every(line=>typeof line==='string' && line.length<=450) &&
    typeof entry.report==='string' && entry.report.length<=60000;
}
const storageKey='tables_v1';
function notice(message){
  $('notice').textContent=message;
  $('notice').hidden=false;
}
const profileKey='tables_profiles_v1';
const initialProfiles=[{id:'enya',name:'Enya'},{id:'camilo',name:'Camilo'},{id:'orouf',name:'Orouf'}];
let profiles=initialProfiles.slice(), activeProfile=profiles[0], data=fresh(), run, audio;
const profileStorage=profile=>profile.id==='enya'?storageKey:storageKey+'_'+profile.id;
function loadProfile(){
  try{
    const raw=localStorage.getItem(profileStorage(activeProfile));
    return raw===null?fresh():parse(raw);
  }catch{notice('La progression enregistrée est illisible ou inaccessible.');return fresh();}
}
try{
  const saved=JSON.parse(localStorage.getItem(profileKey));
  if(saved && Array.isArray(saved.profiles)){
    const added=saved.profiles.filter(p=>p && /^p-[a-z0-9-]+$/.test(p.id) &&
      typeof p.name==='string' && p.name.trim() && p.name.length<=30);
    profiles=[...initialProfiles,...new Map(added.map(p=>[p.id,p])).values()];
    activeProfile=profiles.find(p=>p.id===saved.active)||profiles[0];
  }
}catch{notice('Les profils enregistrés sont illisibles ou inaccessibles.');}
data=loadProfile();
function historyKey(entry){
  return entry.id||JSON.stringify([entry.pack,entry.mode,entry.date,entry.score,entry.total,entry.report]);
}
function collectHistory(entries){
  const unique=new Map(), counts=new Map();
  for(const entry of entries){
    if(validSession(entry) && !unique.has(historyKey(entry))) unique.set(historyKey(entry),entry);
  }
  return [...unique.values()].sort((a,b)=>b.date-a.date).filter(entry=>{
    const count=(counts.get(entry.pack)||0)+1;
    counts.set(entry.pack,count);
    return count<=30;
  });
}
function save(replaceHistory=false){
  try{
    if(!replaceHistory){
      const raw=localStorage.getItem(profileStorage(activeProfile));
      const stored=raw?parse(raw).history:[];
      data.history=collectHistory([...data.history,...stored]);
    }
    localStorage.setItem(profileStorage(activeProfile),JSON.stringify(data));
    return true;
  }
  catch{notice('La progression ne peut pas être enregistrée sur ce téléphone.');return false;}
}
const item = f => data[f.pack].items[f.id];
const eligible = p => p==='custom'?customFacts(data.custom.selected,data.custom.max):facts[p].filter(f=>p==='base' ? f.b<=data.max :
  data.enabled.includes(f.a) || (f.a===11 && f.b===12 && data.enabled.includes(12)));
const shuffle = list => {
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
};
function ordered(p,session){
  const all=shuffle(eligible(p));
  const due=all.filter(f=>item(f) && session%2**(item(f).box-1)===0)
    .sort((a,b)=>item(a).box-item(b).box);
  return [...due,...all.filter(f=>!item(f))];
}
function page(id){
  for(const section of document.querySelectorAll('main > section')) section.hidden=section.id!==id;
  $('nav').hidden=id==='play';
  for(const button of $('nav').querySelectorAll('button')){
    button.setAttribute('aria-pressed',String(button.dataset.page===id));
  }
  if(id==='home'){
    placeCustomPanel('customHome');
    home();
  }
  if(id==='play') $('skip').hidden=run?.p!=='mental';
  if(id==='progress'){
    $('progressTitle').textContent='Progression · '+activeProfile.name;
    renderProgress();
  }
  if(id==='settings'){
    $('settingsTitle').textContent='Réglages · '+activeProfile.name;
    placeCustomPanel('customSettings');
    settings();
  }
}
function placeCustomPanel(destination){
  $(destination).append($('customPanel'));
  $('practiceCustom').hidden=destination!=='customSettings';
}
function home(){
  renderCustom();
  updateTableStart();
}
function updateTableStart(){
  const p=$('pack').value;
  $('personal').textContent=`Record de série : ${data[p].record}`+
    (p==='mix' && !eligible('extra').length?' · Active une table remarquable dans les réglages.':'');
  const last=data.history[0];
  $('lastResult').hidden=!last;
  $('lastResult').onclick=()=>openResult(last);
  $('lastScore').textContent=last?`Dernier résultat · ${names[last.pack]} : ${last.pack==='mental'?last.score+' réussites sur '+last.total:grade(last)}`:'';
  $('count').disabled=$('timed').disabled=p==='custom'?!data.custom.selected.length:p!=='base' && !eligible('extra').length;
}
function beep(good){
  if(!data.sound) return;
  try{
    const Audio=window.AudioContext || window.webkitAudioContext;
    audio ||= new Audio();
    audio.resume().catch(()=>{});
    const oscillator=audio.createOscillator(), gain=audio.createGain();
    oscillator.frequency.value=good?660:320;
    const now=audio.currentTime;
    gain.gain.setValueAtTime(.07,now);
    gain.gain.exponentialRampToValueAtTime(.001,now+.10);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now+.11);
  }catch{}
}
function anchor(){
  const examples={25:'4 × 25 = 100',75:'4 × 75 = 300',50:'2 × 50 = 100'};
  const options=[...new Set(data.enabled.map(n=>examples[n] ||
    'Pour multiplier un nombre entier par 10, écris un zéro à sa droite.'))];
  return shuffle(options)[0];
}
const duration=ms=>`${Math.floor(ms/60000)} min ${String(Math.floor(ms/1000)%60).padStart(2,'0')} s`;
function tick(){
  if(!run || run.started===null) return;
  const elapsed=performance.now()-run.started;
  const limit=run.p==='mental'?mentalExercise.duration:run.mode==='time'?300000:Infinity;
  if(elapsed>=limit){finish();return;}
  if(run.p==='mental'){
    $('meter').textContent=duration(Math.ceil((limit-elapsed)/1000)*1000)+' restantes';
    return;
  }
  const counter=run.mode==='count'
    ? `Question ${run.rows.length+1} / 20`
    : `Question ${run.rows.length+1}`;
  $('meter').textContent=counter+(data.clock
    ? ' · '+duration(run.mode==='time'?Math.ceil((300000-elapsed)/1000)*1000:elapsed):'');
}
function show(phase,prompt,hint=''){
  run.phase=phase;
  run.since=performance.now();
  run.entry='';
  $('answer').textContent=run.exercise?.type==='missing' && phase!=='hint'?'X = —':
    '—'+(run.exercise?.unit?' '+run.exercise.unit:'');
  const display=$('prompt');
  display.parentElement.scrollTop=0;
  display.textContent=prompt;
  const fraction=run.exercise?.fraction;
  if(fraction && (phase==='first' || phase==='again')){
    const [numerator,denominator,result]=fraction;
    const stack=document.createElement('span');
    stack.className='fraction';
    stack.setAttribute('aria-hidden','true');
    for(const value of [numerator,denominator]){
      const line=document.createElement('span');
      line.textContent=value;
      stack.append(line);
    }
    display.textContent='';
    display.setAttribute('aria-label',prompt);
    display.append(stack,' = '+result);
  }else display.removeAttribute('aria-label');
  $('hint').textContent=hint;
}
for(const key of ['1','2','3','4','5','6','7','8','9','Effacer','0','Valider']){
  const button=document.createElement('button');
  button.textContent=key;
  if(key==='Valider') button.className='primary';
  button.onclick=()=>{
    if(!run || run.started===null) return;
    tick();
    if(!run) return;
    if(key==='Valider'){
      if(run.entry) run.p==='mental'?answerMental(Number(run.entry)):submit();
    }else{
      if(key==='Effacer') run.entry=run.entry.slice(0,-1);
      else if(run.entry.length<6) run.entry=run.entry==='0'?key:run.entry+key;
      $('answer').textContent=(run.exercise.type==='missing' && run.phase!=='hint'?'X = ':'')+(run.entry||'—')+(run.exercise.unit?' '+run.exercise.unit:'');
    }
  };
  $('keys').append(button);
}
function paragraph(parent,message){
  const p=document.createElement('p');
  p.textContent=message;
  parent.append(p);
}
let report='';
function finish(){
  if(!run) return;
  if(run.p==='mental'){finishMental();return;}
  if(run.started===null){run=null;page('home');return;}
  clearInterval(run.timer);
  const elapsed=Math.min(performance.now()-run.started,run.mode==='time'?300000:Infinity);
  if(run.f && run.errorsHere?.length && !run.pendingResolved){
    run.rows.push({f:run.f,first:false,outcome:'unfinished',exercise:run.exercise,
      ms:run.firstMs,assistance:run.assistance.full});
  }
  const score=run.rows.filter(row=>row.first).length;
  const missed=[...new Map(run.rows.filter(row=>!row.first).map(row=>
    [row.f.pack+row.exercise.prompt,row])).values()];
  const details=[];
  const add=message=>details.push(message);
  const entry={pack:run.p,mode:run.mode,date:Date.now(),score,total:run.rows.length,average:0,details};
  const overview=`${names[run.p]} · ${score}/${run.rows.length} justes du premier coup · ${duration(elapsed)} · Meilleure série : ${run.best}`;
  add(overview);
  const assisted=run.rows.filter(row=>row.outcome==='helped').length;
  const corrected=run.rows.filter(row=>row.outcome==='failed').length;
  const unfinished=run.rows.filter(row=>row.outcome==='unfinished').length;
  if(run.rows.length){
    add(`Avec aide : ${assisted} · Correction recopiée : ${corrected}`+
      (unfinished?` · En cours d’aide à la fin : ${unfinished}`:''));
    const total=run.rows.reduce((sum,row)=>sum+row.ms,0);
    entry.average=Math.round(total/run.rows.length);
    add(`Temps moyen avant la première réponse : ${seconds(entry.average)} s.`);
  }
  if(!run.rows.length) add('Aucun calcul terminé. Les boîtes en avance seront revues à leur prochaine échéance.');
  const guidance={
    précipitation:'Prends une seconde pour vérifier.',
    connaissance:'Reprends les décompositions ci-dessous.',
    fragile:'Refais ces calculs pour gagner en aisance.'
  };
  for(const t of types){
    const n=run.errors[t];
    add(t==='fragile'
      ? `${n} réponse${n===1?'':'s'} fragile${n===1?'':'s'}.`+(n?' '+guidance[t]:'')
      : `${n} erreur${n===1?'':'s'} de ${t}.`+(n?' '+guidance[t]:''));
  }
  const weak=[...run.used].map(p=>`${names[p]} : ${weakest(p)}`);
  if(weak.length) add('Tables à retravailler · '+weak.join(' / '));
  entry.missed=missed.slice(0,300).map(row=>row.exercise.prompt+' · '+
    (row.exercise.type==='product'?'':row.exercise.solution+' · ')+row.assistance);
  entry.report=[`${activeProfile.name} — ${dateLabel(entry)}`,entry.total?'Note : '+grade(entry):'Séance sans note',overview,
    'Faits ratés : '+(missed.slice(0,15).map(r=>r.exercise.prompt).join(', ')||'aucun')+
      (missed.length>15?` (+ ${missed.length-15})`:''),
    ...(weak.length?['Tables à retravailler : '+weak.join(' / ')]:[])].join('\n');
  if(entry.total){
    saveSession(entry);
  }
  run=null;
  openResult(entry);
}
const seconds=ms=>(ms/1000).toLocaleString('fr-FR',{maximumFractionDigits:1});
const dateLabel=entry=>new Date(entry.date).toLocaleDateString('fr-FR');
const dateTimeLabel=entry=>new Date(entry.date).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
const grade=entry=>(20*entry.score/entry.total).toLocaleString('fr-FR',{maximumFractionDigits:1})+' / 20';
function openResult(entry){
  $('resultActivity').textContent=activeProfile.name+' · '+names[entry.pack]+' · '+dateTimeLabel(entry);
  $('note').textContent=entry.pack==='mental'?`${entry.score} bonne${entry.score===1?'':'s'} réponse${entry.score===1?'':'s'}`:entry.total?'Note : '+grade(entry):'Séance sans note';
  const summary=$('summary');
  summary.replaceChildren();
  for(const line of entry.details) paragraph(summary,line);
  if(entry.missed.length){
    const list=document.createElement('ul');
    for(const line of entry.missed){
      const li=document.createElement('li');
      li.textContent=line;
      list.append(li);
    }
    summary.append(list);
  }
  report=entry.report;
  $('seeHistory').onclick=()=>{
    $('historyPack').value='all';
    progressView='history';
    page('progress');
  };
  $('shareText').hidden=true;
  $('shareStatus').textContent='';
  page('results');
}
let progressView='history';
function renderProgress(){
  for(const button of $('progressViews').querySelectorAll('button')){
    button.setAttribute('aria-pressed',String(button.dataset.view===progressView));
  }
  $('gridView').hidden=progressView!=='grid';
  $('historyView').hidden=progressView!=='history';
  if(progressView==='grid'){board();return;}
  const filter=$('historyPack').value||'all';
  const entries=data.history.filter(entry=>filter==='all'||entry.pack===filter);
  const [latest]=entries;
  const trend=$('trend');
  const list=$('historyList');
  list.replaceChildren();
  if(!latest){
    trend.textContent='Les prochains bilans apparaîtront ici après la première séance notée.';
    return;
  }
  if(filter==='all'){
    trend.textContent=`${entries.length} séance(s) enregistrée(s) pour ${activeProfile.name}. Touche un résultat pour revoir son bilan.`;
    for(const entry of entries){
      const button=document.createElement('button'), meta=document.createElement('small');
      button.textContent=dateTimeLabel(entry)+' · '+names[entry.pack];
      meta.textContent=entry.pack==='mental'
        ? `${entry.score}/${entry.total} réussies · ${entry.elapsed===mentalExercise.duration?'Défi complet':'Séance écourtée'} · ${duration(entry.elapsed)}`
        : `Note : ${grade(entry)} · ${entry.score}/${entry.total} sans aide`;
      button.append(meta);
      button.onclick=()=>openResult(entry);
      list.append(button);
    }
    return;
  }
  if(latest.pack==='mental'){
    const [first,second]=entries.filter(entry=>entry.elapsed===mentalExercise.duration);
    trend.textContent=second
      ? `Deux derniers défis complets : ${second.score} → ${first.score} bonnes réponses · ${second.problems} → ${first.problems} problèmes réussis.`
      : 'Termine deux défis de deux minutes pour comparer tes résultats.';
    for(const entry of entries){
      const button=document.createElement('button');
      button.textContent=`${dateLabel(entry)} · ${entry.score} réussies sur ${entry.total} · ${entry.elapsed===mentalExercise.duration?'Défi complet':'Séance écourtée'} · ${duration(entry.elapsed)}`;
      button.onclick=()=>openResult(entry);
      list.append(button);
    }
    return;
  }
  const previous=entries.slice(1).find(entry=>entry.mode===latest.mode &&
    (entry.mode==='time'||entry.total===latest.total));
  trend.textContent=previous
    ? `Deux dernières séances comparables : ${grade(previous)} → ${grade(latest)}. Temps moyen : ${seconds(previous.average)} s → ${seconds(latest.average)} s.`
    : 'Il faut deux séances comparables pour afficher l’évolution.';
  for(const entry of entries){
    const button=document.createElement('button'), meta=document.createElement('small');
    button.textContent=`${dateLabel(entry)} · ${grade(entry)}`;
    meta.textContent=`${entry.mode==='time'?'Mode 5 minutes':'Mode 20 questions'} · ${entry.score}/${entry.total} sans aide · ${seconds(entry.average)} s en moyenne`;
    button.append(meta);
    button.onclick=()=>openResult(entry);
    list.append(button);
  }
}
$('historyPack').value='all';
$('historyPack').onchange=renderProgress;
$('progressViews').onclick=event=>{
  if(!event.target.dataset.view) return;
  progressView=event.target.dataset.view;
  renderProgress();
};
$('share').onclick=async()=>{
  try{
    if(navigator.share){await navigator.share({text:report});return;}
  }catch(error){if(error.name==='AbortError') return;}
  $('shareText').textContent=report;
  $('shareText').hidden=false;
  try{
    await navigator.clipboard.writeText(report);
    $('shareStatus').textContent='Bilan copié.';
  }catch{$('shareStatus').textContent='Tu peux sélectionner et copier le bilan ci-dessous.';}
};
let tab='base';
function board(){
  $('detail').textContent='Touche une case pour voir son détail.';
  const active=tab==='custom'?customFacts(data.custom.tables,data.custom.max):eligible(tab);
  const counts=Array(6).fill(0);
  for(const f of active) counts[item(f)?.box||0]++;
  $('mastery').textContent=`${active.length-counts[0]}/${active.length} calculs travaillés · ${counts[4]+counts[5]} aux niveaux 4 ou 5.`;
  const rows=tab==='custom'?data.custom.tables:tab==='base'?range(2,data.max):tables;
  const columns=tab==='custom'?range(1,data.custom.max):range(2,tab==='base'?data.max:12);
  if(!rows.length){$('board').textContent='Ajoute une table depuis l’accueil pour voir sa progression.';return;}
  const table=document.createElement('table');
  function head(text,scope){
    const cell=document.createElement('th');
    cell.scope=scope;
    cell.textContent=text;
    return cell;
  }
  const header=table.createTHead().insertRow();
  header.append(head('×','col'),...columns.map(x=>head(x,'col')));
  const body=table.createTBody();
  for(const a of rows){
    const row=body.insertRow();
    row.append(head(a,'row'));
    for(const b of columns){
      const cell=row.insertCell();
      const f=tab!=='extra'?fact(tab,a,b):facts.extra.find(f=>f.a===a && f.b===b ||
        a===12 && b===11 && f.a===11 && f.b===12);
      if(!f) continue;
      const button=document.createElement('button'), saved=item(f);
      button.dataset.box=saved?.box || 0;
      button.textContent=f.value;
      const label=`${a} × ${b} = ${f.value} · ${saved?'Boîte '+saved.box:'Jamais vu'}`;
      button.setAttribute('aria-label',label);
      button.onclick=()=>{$('detail').textContent=label+
        (saved?.errors.length?' · Dernières difficultés : '+saved.errors.join(', '):'');};
      cell.append(button);
    }
  }
  $('board').replaceChildren(table);
}
$('tabs').onclick=event=>{
  const p=event.target.dataset.pack;
  if(!p) return;
  tab=p;
  for(const button of $('tabs').querySelectorAll('button')){
    button.setAttribute('aria-pressed',String(button.dataset.pack===tab));
  }
  board();
};
function settings(){
  renderCustom();
  $('max').value=data.max;
  $('clock').checked=data.clock;
  $('sound').checked=data.sound;
  $('verify').hidden=true;
  $('options').replaceChildren();
  for(const n of tables){
    const label=document.createElement('label'), input=document.createElement('input');
    input.type='checkbox';
    input.checked=data.enabled.includes(n);
    input.onchange=()=>{
      data.enabled=data.enabled.filter(table=>table!==n);
      if(input.checked) data.enabled.push(n);
      save();
    };
    label.append(input,'×'+n);
    $('options').append(label);
  }
}
for(const id of ['max','clock','sound']){
  $(id).onchange=()=>{
    data[id]=id==='max'?+$(id).value:$(id).checked;
    save();
  };
}
$('export').onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='progression-'+activeProfile.name.replace(/[^\p{L}\d-]/gu,'-')+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
};
$('import').onclick=()=>$('file').click();
$('file').onchange=async()=>{
  const destination=activeProfile;
  const file=$('file').files[0];
  $('file').value='';
  if(!file) return;
  try{
    if(file.size>16000000) throw Error();
    const imported=parse(await file.text());
    if(run || $('settings').hidden || destination!==activeProfile) return;
    data=imported;
    $('settingsStatus').textContent=save(true)?'Progression importée.':'Progression importée pour cette ouverture.';
    settings();
  }catch{$('settingsStatus').textContent='Ce fichier ne contient pas une progression valide.';}
};
$('reset').onclick=()=>{$('verify').hidden=false;$('cancel').focus();};
$('cancel').onclick=()=>{$('verify').hidden=true;$('reset').focus();};
$('erase').onclick=()=>{
  data=fresh();
  $('settingsStatus').textContent=save(true)?'Progression réinitialisée.':'Progression réinitialisée pour cette ouverture.';
  settings();
  $('reset').focus();
};
$('backHome').onclick=()=>page('home');
$('nav').onclick=event=>{
  const target=event.target.dataset.page;
  if(!target) return;
  if(target==='progress'){
    progressView='history';
    $('historyPack').value='all';
  }
  page(target);
};
$('pack').onchange=home;
$('count').onclick=()=>start('count');
$('timed').onclick=()=>start('time');
$('stop').onclick=finish;
$('anchor').onclick=begin;
function saveSession(entry){
  entry.id='s-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  data.history=collectHistory([entry,...data.history]);
  save();
}
function renderProfiles(){
  const select=$('profiles');
  select.replaceChildren();
  for(const profile of [...profiles,{id:'new',name:'Ajouter un profil…'}]){
    const option=document.createElement('option');
    option.value=profile.id;
    option.textContent=profile.name;
    select.append(option);
  }
  select.value=activeProfile.id;
}
function selectProfile(profile){
  if(run) return;
  activeProfile=profile;
  data=loadProfile();
  try{
    localStorage.setItem(profileKey,JSON.stringify({profiles,active:profile.id}));
  }catch{notice('Le choix du profil n’a pas pu être enregistré sur cet appareil.');}
  $('profileForm').hidden=true;
  $('customStatus').textContent='';
  $('settingsStatus').textContent='';
  $('pack').value='base';
  $('historyPack').value='all';
  renderProfiles();
  home();
}
function initProfiles(){
  renderProfiles();
  $('profiles').onchange=()=>{
    const id=$('profiles').value;
    if(id==='new'){
      $('profileForm').hidden=false;
      $('profileName').focus();
      return;
    }
    const profile=profiles.find(candidate=>candidate.id===id);
    if(profile) selectProfile(profile);
  };
  $('profileForm').onsubmit=event=>{
    event.preventDefault();
    const name=$('profileName').value.trim();
    if(!name || name.length>30) return;
    if(profiles.some(profile=>profile.name.toLocaleLowerCase('fr')===name.toLocaleLowerCase('fr'))){
      $('profileStatus').textContent='Ce prénom figure déjà dans la liste.';
      return;
    }
    const profile={id:'p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),name};
    profiles.push(profile);
    $('profileName').value='';
    $('profileStatus').textContent='';
    selectProfile(profile);
  };
}
function renderCustom(){
  $('customMax').value=data.custom.max;
  $('practiceCustom').disabled=!data.custom.selected.length;
  const choices=$('customChoices');
  choices.replaceChildren();
  if(!data.custom.tables.length){
    paragraph(choices,'Saisis une table, par exemple 16 ou 17. Tu peux en sélectionner plusieurs.');
    return;
  }
  for(const n of data.custom.tables){
    const label=document.createElement('label'), checkbox=document.createElement('input');
    checkbox.type='checkbox';
    checkbox.checked=data.custom.selected.includes(n);
    checkbox.onchange=()=>{
      if(checkbox.checked && !data.custom.selected.includes(n)) data.custom.selected.push(n);
      else data.custom.selected=data.custom.selected.filter(number=>number!==n);
      $('pack').value='custom';
      $('practiceCustom').disabled=!data.custom.selected.length;
      save();
      updateTableStart();
    };
    label.append(checkbox,'× '+n);
    choices.append(label);
  }
}
$('customForm').onsubmit=event=>{
  event.preventDefault();
  const number=Number($('customNumber').value);
  if(!integer(number,1,9999)) return;
  const collection=data.custom;
  if(!collection.tables.includes(number)) collection.tables.push(number);
  collection.tables.sort((a,b)=>a-b);
  if(!collection.selected.includes(number)) collection.selected.push(number);
  $('pack').value='custom';
  $('customNumber').value='';
  $('customStatus').textContent='Table de '+number+' sélectionnée.';
  save();
  home();
};
$('practiceCustom').onclick=()=>{
  $('pack').value='custom';
  page('home');
  $('count').focus();
};
$('customMax').onchange=()=>{
  data.custom.max=+$('customMax').value;
  save();
};
$('mentalStart').onclick=startMental;
$('skip').onclick=()=>answerMental(null);

initProfiles();
page('home');
if('serviceWorker' in navigator && location.protocol!=='file:'){
  navigator.serviceWorker.register('./sw.js').catch(()=>{
    notice('Le mode hors connexion n’a pas pu être préparé.');
  });
}
</script>
</html>
```

## sw.js

```javascript
const CACHE_VERSION = 7;
const PREFIX = 'tables-enya:' + self.registration.scope + ':';
const CACHE = PREFIX + CACHE_VERSION;
const FILES = ['./index.html', './tables.js', './mental.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(path => new Request(new URL(path, self.registration.scope), {
      cache: 'reload'
    })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const path = new URL(request.url).pathname;
  const root = new URL(self.registration.scope).pathname;
  if (request.mode === 'navigate' && (path === root || path === root + 'index.html')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(new URL('./index.html', self.registration.scope))) || fetch(request);
    })());
  } else if (FILES.some(file => new URL(file, self.registration.scope).href === request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
```
