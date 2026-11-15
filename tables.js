'use strict';

const range = (a,b) => Array.from({length:b-a+1},(_,i)=>a+i);
const limits = {11:12,12:12,15:10,20:9,25:9,50:9,75:8};
const tables = Object.keys(limits).map(Number);
const fact = (pack,a,b) => ({pack,a,b,id:[a,b].sort((x,y)=>x-y).join('-'),value:a*b});
const facts = {
  base:range(2,12).flatMap(a=>range(a,12).map(b=>fact('base',a,b))),
  extra:Object.entries(limits).flatMap(([a,b])=>range(2,b).map(n=>fact('extra',+a,n)))
    .filter(f=>f.a!==12 || f.b!==11)
};

const step = (prompt,value,after) => ({prompt,value,after});
function strategy(f){
  if(f.pack==='custom'){
    const {a,b,value}=f;
    const half=Math.floor(b/2), first=a*half, rest=b-half;
    return {
      steps:[step(b===1?`Combien vaut ${a} pris une fois ?`:`Combien font ${a} × ${half} ?`,
        b===1?value:first,b===1?'Multiplier par 1 conserve le nombre.':`Ajoute ${a} × ${rest} à ${first}.`)],
      full:b===1?`${a} × 1 = ${a}`:`${a} × ${b} = ${first} + ${a*rest} = ${value}`
    };
  }
  let a=f.b, m=f.a;
  if(f.pack==='extra' && m===11 && a===12 && !data.enabled.includes(11) && data.enabled.includes(12)){
    [a,m]=[m,a];
  }
  if(f.pack==='base'){
    const order=[2,5,9,3,4,6,8,7,10,11,12];
    m=order.find(n=>n===f.a || n===f.b);
    a=m===f.a?f.b:f.a;
  }
  const n=f.value, x=a*10, y=a*2, z=a*5, h=a*100;
  const ask=(k,message)=>step(`Combien font ${a} × ${k} ?`,a*k,message);
  const add=(k,amount)=>ask(k,`Ajoute ${amount} à ${a*k}.`);
  const make=(steps,expression)=>({steps,full:`${a} × ${m} = ${expression} = ${n}`});
  switch(m){
    case 2:return make([step(`Combien font ${a} + ${a} ?`,y,'Reprends ce résultat.')],`${a} + ${a}`);
    case 3:return make([add(2,a)],`${y} + ${a}`);
    case 4:return make([ask(2,`Double ${y}.`)],`${y} × 2`);
    case 5:return make([ask(10,`Prends la moitié de ${x}.`)],`${x} ÷ 2`);
    case 6:return make([add(5,a)],`${z} + ${a}`);
    case 7:return make([ask(5,''),ask(2,`Additionne ${z} et ${y}.`)],`${z} + ${y}`);
    case 8:return make([ask(4,`Double ${a*4}.`)],`${a*4} × 2`);
    case 9:return make([ask(10,`Enlève ${a} à ${x}.`)],`${x} − ${a}`);
    case 10:return make([step(`Quel nombre obtiens-tu en écrivant un zéro après ${a} ?`,x,'Reprends ce résultat.')],`${a} × (5 + 5)`);
    case 11:return make([add(10,a)],`${x} + ${a}`);
    case 12:return make([ask(10,''),ask(2,`Additionne ${x} et ${y}.`)],`${x} + ${y}`);
    case 15:return make([ask(10,''),step(`Combien vaut la moitié de ${x} ?`,z,`Additionne ${x} et ${z}.`)],`${x} + ${z}`);
    case 20:return make([ask(2,`Multiplie ${y} par 10.`)],`${y} × 10`);
    case 25:return make([ask(100,''),step(`Combien vaut la moitié de ${h} ?`,h/2,`Divise encore ${h/2} par 2.`)],`${h} ÷ 2 ÷ 2`);
    case 50:return make([ask(100,`Prends la moitié de ${h}.`)],`${h} ÷ 2`);
    case 75:{
      const quarter=step(`Combien font ${a} × 25 ?`,a*25,`Triple ${a*25}.`);
      const support=item(fact('extra',25,a))?.box || 1;
      const steps=support<3
        ? [ask(100,''),{...quarter,prompt:`Divise ${h} par 2, puis encore par 2. Combien obtiens-tu ?`}]
        : [quarter];
      return make(steps,`${a} × 25 × 3 = ${a*25} × 3`);
    }
  }
}

const exerciseTypes=['product','missing','division'];
function exercise(f,type,reverse){
  const [a,b]=reverse?[f.b,f.a]:[f.a,f.b];
  const product=f.value;
  const relation=`${a} × ${b} = ${product}`;
  if(type==='missing'){
    if(Math.random()<1/3){
      return {type,prompt:`X ÷ ${a} = ${b}`,fraction:['X',a,b],answer:product,
        relation,bridge:`X = ${a} × ${b}`,solution:`X = ${product}`};
    }
    const left=Math.random()<.5;
    return {type,prompt:left?`X × ${a} = ${product}`:`${a} × X = ${product}`,
      answer:b,relation,bridge:`X = ${product} ÷ ${a}`,solution:`X = ${b}`};
  }
  if(type==='division'){
    return {type,prompt:`${product} ÷ ${a} = ?`,answer:b,relation,bridge:`${a} × X = ${product}`,fraction:Math.random()<.5?[product,a,"?"]:null,
      solution:`${product} ÷ ${a} = ${b}`};
  }
  return {type,prompt:`${a} × ${b} = ?`,answer:product,relation,
    solution:relation,inverse:a===b?null:`${b} × ${a} = ?`};
}

function start(mode){
  if(run) return;
  const p=$('pack').value, sequence={};
  const pools=p==='mix'?['base','extra']:[p];
  for(const pool of pools) sequence[pool]=ordered(pool,data[pool].sessions+1);
  if(p==='custom' && !sequence.custom.length) sequence.custom=shuffle(eligible('custom'));
  if(p==='custom' && !sequence.custom.length) return;
  run={p,mode,sequence,positions:{base:0,extra:0,custom:0},retries:[],used:new Set(),
    counts:{base:0,extra:0,custom:0},series:{base:0,extra:0,custom:0},rows:[],
    errors:Object.fromEntries(types.map(t=>[t,0])),streak:0,best:0,started:null};
  page('play');
  $('streak').textContent=`Série : 0 · Record : ${data[p].record}`;
  $('hint').textContent='';
  $('answer').textContent='';
  if(sequence.extra?.length){
    $('meter').textContent='Point d’appui';
    $('prompt').textContent=anchor();
    $('anchor').hidden=false;
    $('keys').hidden=true;
  }else begin();
}
function begin(){
  $('anchor').hidden=true;
  $('keys').hidden=false;
  run.started=performance.now();
  // Un compteur avance quand le paquet entre effectivement dans la séance.
  if(run.p==='mix') data.mix.sessions++;
  for(const p of Object.keys(run.sequence)){
    if(run.sequence[p].length || run.p===p) data[p].sessions++;
  }
  save();
  run.timer=setInterval(tick,200);
  next();
}

function pick(){
  const i=run.retries.findIndex(retry=>retry.at<=run.rows.length);
  if(i>=0) return run.retries.splice(i,1)[0];
  const preferred=run.p==='mix'
    ? (run.counts.extra<Math.round((run.rows.length+1)*.3)?'extra':'base')
    : run.p;
  const other=preferred==='base'?'extra':'base';
  for(const p of [preferred,other]){
    const list=run.sequence[p];
    if(!list?.length) continue;
    // Un fait en attente de reprise reste hors de la rotation ordinaire.
    for(let n=0;n<list.length;n++){
      const f=list[run.positions[p]++%list.length];
      if(!run.retries.some(retry=>retry.f===f)) return {f};
    }
  }
}
function next(){
  if(!run || (run.mode==='count' && run.rows.length===20)){finish();return;}
  const selection=pick();
  if(!selection){ finish(); return; }
  const {f}=selection;
  run.f=f;
  if(!run.exerciseTypes?.length) run.exerciseTypes=shuffle([...exerciseTypes]);
  run.exercise=selection.exercise || exercise(f,run.exerciseTypes.pop(),Math.random()<.5);
  run.firstMs=null;
  run.used.add(f.pack);
  run.counts[f.pack]++;
  run.assistance=strategy(f);
  run.errorsHere=[];
  run.recordedErrors=0;
  run.pendingResolved=false;
  run.index=0;
  show('first',run.exercise.prompt,run.rows.at(-1)?.feedback || '');
  tick();
}

function error(type){
  run.errors[type]++;
  run.errorsHere.push(type);
}
function mistake(ms){
  const type=ms<1500?'précipitation':'connaissance';
  error(type);
  const old=item(run.f);
  data[run.f.pack].items[run.f.id]={box:1,errors:[...(old?.errors || []),type].slice(-8)};
  run.recordedErrors++;
  save();
  beep(false);
  run.streak=0;
  run.series[run.f.pack]=0;
  $('streak').textContent=`Série : 0 · Record : ${data[run.p].record}`;
}
function hintStep(){
  show('hint',run.assistance.steps[run.index].prompt,'On décompose le calcul.');
}
function correction(){
  const q=run.exercise;
  const solution=q.type==='product'?run.assistance.full:
    q.solution+' · '+(q.type==='division'?q.relation:run.assistance.full);
  show('copy',solution,'Retape '+q.answer+' pour continuer.');
}
function submit(){
  if(run.phase==='first'){
    const ms=performance.now()-run.since;
    run.firstMs=ms;
    const box=item(run.f)?.box || 1;
    if(+run.entry===run.exercise.answer){
      if(ms>(run.f.pack==='base'?6000:10000)) error('fragile');
      resolve(run.errorsHere.length?'slow':'fast');
      return;
    }
    mistake(ms);
    // Les deux orientations utilisent le même fait et la même boîte.
    if(box>=3 && run.exercise.inverse) show('inverse',run.exercise.inverse,'Essaie dans cet ordre.');
    else hintStep();
    return;
  }
  if(run.phase==='copy'){
    if(+run.entry===run.exercise.answer) resolve('failed');
    else{mistake(performance.now()-run.since);correction();}
    return;
  }
  if(run.phase==='hint'){
    const step=run.assistance.steps[run.index];
    if(+run.entry!==step.value){
      mistake(performance.now()-run.since);
      correction();
    }else if(++run.index<run.assistance.steps.length) hintStep();
    else show('again',run.exercise.prompt,run.exercise.type==='product'?step.after:
      step.after+' Puis utilise : '+run.exercise.bridge);
    return;
  }
  if(+run.entry===run.exercise.answer){resolve('helped');return;}
  mistake(performance.now()-run.since);
  if(run.phase==='inverse') hintStep();
  else correction();
}
function resolve(outcome){
  const f=run.f, p=f.pack, old=item(f), first=outcome==='fast'||outcome==='slow';
  const box=first?Math.min(5,(old?.box || 1)+(outcome==='fast'?1:0)):1;
  data[p].items[f.id]={box,errors:[...(old?.errors || []),...run.errorsHere.slice(run.recordedErrors)].slice(-8)};
  if(first){
    run.best=Math.max(run.best,++run.streak);
    data[p].record=Math.max(data[p].record,++run.series[p]);
    if(run.p==='mix') data.mix.record=Math.max(data.mix.record,run.streak);
  }
  if(outcome==='failed'){
    const at=run.rows.length+4+Math.floor(Math.random()*3);
    run.retries.push({f,at,exercise:run.exercise});
  }
  const feedback={fast:'Bien joué.',slow:'C’est juste. Ce calcul reste à consolider.',
    helped:'Tu as retrouvé le résultat.',failed:'On reprendra ce calcul.'};
  run.pendingResolved=true;
  run.rows.push({f,first,outcome,exercise:run.exercise,ms:run.firstMs,
    assistance:run.assistance.full,feedback:feedback[outcome]});
  beep(outcome!=='failed');
  save();
  $('streak').textContent=`Série : ${run.streak} · Record : ${data[run.p].record}`;
  next();
}

function weakest(p){
  const scores=new Map();
  for(const row of run.rows.filter(r=>r.f.pack===p)){
    const {a,b}=row.f;
    const grouped=p==='custom'?[a]:p==='base'?[...new Set([a,b])]:[a===11 && b===12 && !data.enabled.includes(11)?12:a];
    for(const n of grouped){
      const score=scores.get(n)||{n,miss:0,total:0};
      score.total++;
      if(!row.first) score.miss++;
      scores.set(n,score);
    }
  }
  return [...scores.values()].filter(s=>s.miss)
    .sort((a,b)=>b.miss/b.total-a.miss/a.total || b.miss-a.miss || a.n-b.n)
    .slice(0,3).map(s=>'×'+s.n).join(', ') || 'aucune erreur';
}
