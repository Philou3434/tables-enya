'use strict';

// Chaque générateur reçoit le niveau de soutien et renvoie un énoncé,
// une réponse entière, une unité éventuelle et une correction autonome.
const mentalExercise=(()=>{
  const random=(min,max)=>min+Math.floor(Math.random()*(max-min+1));
  const pick=values=>values[random(0,values.length-1)];
  const question=(prompt,answer,explanation,unit='')=>({prompt,answer,explanation,unit});
  const levels=[
    [
      easy=>{
        const a=random(12,easy?30:75), b=random(8,easy?19:48);
        return question(`${a} + ${b}`,a+b,`Ajoute ${b-b%10}, puis ${b%10} à ${a} : ${a+b}.`);
      },
      easy=>{
        const b=random(11,easy?29:49), gap=random(7,easy?22:54), a=b+gap;
        return question(`${a} − ${b}`,gap,`${b} + ${gap} = ${a}.`);
      },
      easy=>{
        const a=random(2,easy?5:9), b=random(3,12);
        return question(`${a*b} ÷ ${a}`,b,`${a} × ${b} = ${a*b}.`);
      }
    ],
    [
      easy=>{
        const a=random(3,easy?10:24);
        return question(`La moitié de ${a*2}`,a,`${a} + ${a} = ${a*2}.`);
      },
      easy=>{
        const a=random(2,easy?5:12);
        return question(`25 × ${a*4}`,a*100,`Chaque groupe de quatre vaut 100. ${a} × 100 = ${a*100}.`);
      },
      easy=>{
        const a=random(2,12), percent=easy?10:pick([10,15,20,25]);
        return question(`${percent} % de ${a*20} €`,a*percent/5,
          `5 % de ${a*20} €, c’est ${a} €. Multiplie par ${percent/5} : ${a*percent/5} €.`,'€');
      }
    ],
    [
      easy=>{
        const count=random(2,5), price=random(2,8), wanted=easy?1:count+random(1,4);
        return question(`${count} pommes coûtent ${count*price} €. Combien coûtent ${wanted===1?'une pomme':wanted+' pommes'} au même prix à l’unité ?`,
          wanted*price,`Une pomme coûte ${count*price} ÷ ${count} = ${price} €. ${wanted} × ${price} = ${wanted*price} €.`,'€');
      },
      easy=>{
        const count=random(3,easy?4:8), price=random(3,9), saving=random(2,price);
        return question(`À l’unité, un cahier coûte ${price} €. Le lot de ${count} coûte ${count*price-saving} €. Quelle économie fais-tu sur le lot ?`,
          saving,`${count} × ${price} = ${count*price} € à l’unité. ${count*price} − ${count*price-saving} = ${saving} € d’économie.`,'€');
      },
      easy=>{
        const h=random(8,18), start=pick([10,20,35,45,50]), end=pick(easy?[5,10,15]:[15,20,35]);
        const first=`${h} h ${start}`, last=`${h+1} h ${String(end).padStart(2,'0')}`;
        return question(`Le bus part à ${first} et arrive à ${last}. Combien de minutes dure le trajet ?`,
          60-start+end,`Il reste ${60-start} min jusqu’à ${h+1} h, puis ${end} min. Total : ${60-start+end} min.`,'min');
      },
      easy=>{
        const boxes=random(2,easy?4:7), group=random(3,9), used=random(2,group);
        return question(`Tu as ${boxes} boîtes de ${group} œufs. Tu utilises ${used} œufs pour une recette. Combien en reste-t-il ?`,
          boxes*group-used,`Au départ : ${boxes} × ${group} = ${boxes*group}. Il reste ${boxes*group} − ${used} = ${boxes*group-used} œufs.`,'œufs');
      }
    ]
  ];
  const labels=['Calculs courts','Astuces de calcul','Situations concrètes'];
  function create(){
    return {level:0,highest:0,series:0,easy:false,previous:null,rows:[],correct:0,problems:0,skipped:0};
  }
  function next(state){
    const bank=levels[state.level];
    const generator=pick(bank.filter(candidate=>candidate!==state.previous));
    state.previous=generator;
    state.highest=Math.max(state.highest,state.level);
    return generator(state.easy);
  }
  function answer(state,q,value){
    const right=value===q.answer, skipped=value===null;
    state.rows.push({...q,value,right});
    if(skipped) state.skipped++;
    if(right){
      state.correct++;
      if(state.level===2) state.problems++;
      if(++state.series===2){
        state.level=Math.min(2,state.level+1);
        state.series=0;
      }
    }else state.series=0;
    state.easy=!right;
    return right;
  }
  return {id:'mental',duration:120000,labels,create,next,answer};
})();

function startMental(){
  if(run) return;
  run={p:'mental',started:performance.now(),mental:mentalExercise.create()};
  $('keys').hidden=false;
  $('anchor').hidden=true;
  page('play');
  run.timer=setInterval(tick,200);
  nextMental();
}
function nextMental(feedback=''){
  const state=run.mental;
  run.exercise=mentalExercise.next(state);
  $('streak').textContent=mentalExercise.labels[state.level]+' · Question '+(state.rows.length+1);
  show('first',run.exercise.prompt,feedback);
  tick();
}
function answerMental(value){
  if(run?.p!=='mental') return;
  const elapsed=performance.now()-run.started;
  if(elapsed>=mentalExercise.duration){finishMental();return;}
  const right=mentalExercise.answer(run.mental,run.exercise,value);
  beep(right);
  nextMental(right?'Juste !':value===null?'Question passée.':'Correction dans le bilan.');
}
function finishMental(){
  clearInterval(run.timer);
  const state=run.mental, total=state.rows.length;
  const elapsed=Math.floor(Math.min(mentalExercise.duration,performance.now()-run.started));
  const status=elapsed===mentalExercise.duration?'Défi complet':'Séance écourtée';
  const details=[
    status+' · '+duration(elapsed),
    `${state.correct} sur ${total} réussies · ${total-state.correct-state.skipped} erreurs · ${state.skipped} passées`,
    `Palier atteint : ${mentalExercise.labels[state.highest]} · ${state.problems} problèmes réussis`
  ];
  if(!total) details.push('Aucune réponse validée et aucune question passée.');
  const previous=data.history.find(entry=>entry.pack==='mental' && entry.elapsed===mentalExercise.duration);
  if(previous && elapsed===mentalExercise.duration && state.problems>previous.problems){
    details.push(`Problèmes réussis : ${previous.problems} la dernière fois, ${state.problems} aujourd’hui.`);
  }
  const missed=state.rows.filter(row=>!row.right).slice(0,60).map(row=>
    `${row.prompt} — ${row.value===null?'Passée':'Ta réponse : '+row.value}. ${row.explanation}`);
  const entry={pack:'mental',mode:'challenge',date:Date.now(),elapsed,total,score:state.correct,
    average:0,skipped:state.skipped,problems:state.problems,level:state.highest,details,missed,
    report:[activeProfile.name+' — Défi mental',...details].join('\n')};
  if(total) saveSession(entry);
  run=null;
  openResult(entry);
}
