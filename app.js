import {categories, defaults, empty, zones, bonuses, score, note, valid, ages, endings, endingLabel, changeMode, restore} from './scoring.js';
import {icons, laurel, medal} from './icons.js';
import {makePNG} from './picture.js';

const $ = s=>document.querySelector(s);
const all = s=>[...document.querySelectorAll(s)];
const key = 'duel:score:v1';
const pencil = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16 12-12 4 4-12 12-5 1zM14 6l4 4"/></svg>';
const chevron = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg>';
let game = empty();
try {
  const prior = JSON.parse(localStorage.getItem(key));
  game=restore(prior);
} catch { $('#storage').hidden=false; }
function save(){
  try { localStorage.setItem(key,JSON.stringify(game)); $('#storage').hidden=true; }
  catch { $('#storage').hidden=false; }
}
function paint(){
  const r=score(game);
  all('.total output').forEach((el,i)=>{
    el.textContent=r.totals[i];
    el.classList.toggle('best',i===r.winner);
    el.setAttribute('aria-label',game.names[i]+' total');
  });
  const hint=r.blank&&!game.final;
  $('#winner').classList.toggle('hint',hint);
  $('#winner').innerHTML=hint ? '<span></span>' : laurel+'<span></span>'+laurel;
  $('#winner span').textContent=r.result;
  if(!game.final){
    all('.coin-note').forEach((el,i)=>{
      const n=r.points[i][6];
      el.textContent=n+(n===1?' point':' points');
    });
    all('.milval').forEach((el,i)=>{
      el.innerHTML=r.points[i][7]+chevron;
      el.nextElementSibling.textContent=note(game,7,i) || (!game.zone?'Center':'');
    });
  }
  save();
}
function makeRow(row){
  const editable=!game.final;
  const military=editable && row===7;
  const line=document.createElement(military?'button':'div');
  line.className='line'+(row>=6?' detail':'');
  const title=row===6 && editable ? 'Coins left' : categories[row];
  line.innerHTML='<div class="label">'+icons[row]+title+'</div>';
  if(military){
    line.setAttribute('aria-label','Choose final military position');
    line.onclick=choosePosition;
  }
  const {points}=score(game);
  game.names.forEach((name,i)=>{
    const cell=document.createElement('div');
    cell.className='cell';
    if(military){
      cell.innerHTML='<div class="milval"></div><small></small>';
    } else if(editable){
      const field=document.createElement('input');
      field.type='text';
      field.inputMode='numeric';
      field.enterKeyHint=i===1 && row===6?'done':'next';
      field.setAttribute('aria-label',name+' · '+title);
      field.autocomplete='off';
      field.placeholder='0';
      field.value=game.values[i][row]||'';
      field.addEventListener('focus',()=>requestAnimationFrame(()=>field.select()));
      field.addEventListener('click',()=>field.select());
      field.addEventListener('input',()=>{
        const digits=field.value.replace(/[^0-9]/g,'').slice(0,3);
        field.value=digits;
        game.values[i][row]=Number(digits);
        paint();
      });
      field.onblur=()=>field.value=game.values[i][row]||'';
      field.onkeydown=e=>{
        if(e.key==='Enter'){
          e.preventDefault();
          const next=all('#rows input')[row*2+i+1];
          if(next) next.focus(); else field.blur();
        }
      };
      cell.append(field);
      if(row===6) cell.insertAdjacentHTML('beforeend','<small class="coin-note"></small>');
    } else {
      cell.textContent=points[i][row];
      if(row>=6){
        const detail=document.createElement('small');
        detail.textContent=note(game,row,i);
        cell.append(detail);
      }
    }
    line.append(cell);
  });
  return line;
}
function renderInstant(){
  const info=endings[game.mode];
  $('#medal').innerHTML=medal(game.mode);
  $('#victoryTitle').textContent=info.label+' victory';
  $('#condition').textContent=info.reason;
  $('#choices').hidden=game.final;
  $('#champion').hidden=!game.final;
  all('[name="age"]').forEach(el=>el.checked=Number(el.value)===game.age);
  all('[name="victor"]').forEach((el,i)=>{
    el.checked=game.victor===i;
    el.nextElementSibling.textContent=game.names[i];
  });
  if(game.final){
    $('#championName').innerHTML=laurel+'<span></span>'+laurel;
    $('#championName span').textContent=game.names[game.victor]+' wins';
    $('#opponent').textContent='Against '+game.names[1-game.victor];
  }
  save();
}
function render(){
  const instant=game.mode!=='points';
  $('main').classList.toggle('final',game.final);
  $('main').classList.toggle('instant',instant);
  $('h1').textContent=game.final?(instant?'Final result':'Final score'):'Scorecard';
  $('#ending').value=game.mode;
  $('#endingLabel').textContent=endingLabel(game);
  const military=game.mode==='military';
  $('#ending').setAttribute('aria-label',military?'Victory type, '+ages[game.age-1]:'Victory type');
  $('#agePicker').hidden=$('#agePicker').disabled=!military;
  $('#sheet').hidden=$('#winner').hidden=instant;
  $('#instant').hidden=!instant;
  $('#finish').hidden=game.final;
  $('#finish span').textContent=instant?'Final result':'Final score';
  $('#finish').disabled=instant && game.victor===null;
  $('#edit').hidden=$('#share').hidden=!game.final;
  if(instant){
    $('#rows').replaceChildren();
    renderInstant();
    return;
  }
  all('.player').forEach((el,i)=>{
    el.innerHTML='<span></span>'+pencil;
    el.firstChild.textContent=game.names[i];
    el.disabled=game.final;
    el.classList.toggle('long',game.names[i].length>9);
    el.setAttribute('aria-label',(game.final?'':'Edit name for ')+game.names[i]);
  });
  $('#rows').replaceChildren(...categories.map((c,row)=>makeRow(row)));
  paint();
}
$('#ending').onchange=e=>{
  game=changeMode(game,e.target.value);
  render();
};
all('[name="age"],[name="victor"]').forEach(el=>el.onchange=()=>{
  game[el.name]=Number(el.value);
  render();
});
function choosePosition(){
  const grid=$('#positions');
  grid.innerHTML='<span></span><span class="armyname"></span><span class="armyname"></span>';
  all('.armyname').forEach((el,i)=>el.textContent=game.names[i]);
  function option(zone){
    const b=document.createElement('button');
    b.textContent=zone?'+'+bonuses[Math.abs(zone)]:'Center · 0 each';
    if(!zone)b.className='center';
    b.setAttribute('aria-pressed',game.zone===zone);
    if(zone)b.setAttribute('aria-label',game.names[zone<0?0:1]+', '+zones[Math.abs(zone)]+', '+b.textContent+' points');
    b.onclick=()=>{game.zone=zone; $('#army').close(); paint();};
    grid.append(b);
  }
  for(let z=1;z<4;z++){
    const label=document.createElement('span');
    label.textContent=zones[z];
    grid.append(label);
    option(-z); option(z);
  }
  option(0);
  $('#army').showModal();
}
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('#help').onclick=()=>{
  // Safari otherwise focuses the first link near the bottom of the guide.
  const guide=$('#guide');
  guide.showModal();
  $('#guideTitle').focus({preventScroll:true});
  guide.scrollTop=0;
  requestAnimationFrame(()=>{if(guide.open)guide.scrollTop=0;});
};
const fields=[$('#first'),$('#second')];
function editNames(i){
  fields.forEach((f,j)=>f.value=game.names[j]===defaults[j]?'':game.names[j]);
  $('#names').showModal();
  fields[i].focus(); fields[i].select();
}
all('.player').forEach((b,i)=>b.onclick=()=>editNames(i));
$('#rename').onclick=()=>editNames(0);
$('#nameForm').onsubmit=e=>{
  e.preventDefault();
  game.names=fields.map((f,i)=>f.value.trim().replace(/[\u0000-\u001f\u007f]/g,'')||defaults[i]);
  $('#names').close();render();
};
$('#finish').onclick=()=>{game.final=true;render();};
$('#edit').onclick=()=>{game.final=false;render();};
$('#new').onclick=()=>$('#reset').showModal();
$('#clear').onclick=()=>{game=empty(game.names);$('#reset').close();render();window.scrollTo(0,0);};
let file, imageURL;
$('#share').onclick=async()=>{
  const btn=$('#share');
  if(btn.disabled)return;
  btn.disabled=true;
  $('#shareMessage').hidden=true;
  $('#download').hidden=$('#send').hidden=$('#preview').hidden=true;
  try {
    const snapshot={...game};
    const blob=await makePNG(snapshot);
    if(imageURL)URL.revokeObjectURL(imageURL);
    imageURL=URL.createObjectURL(blob);
    $('#preview').src=imageURL;
    $('#preview').alt=score(snapshot).result;
    $('#download').href=imageURL;
    $('#download').hidden=$('#preview').hidden=false;
    file=new File([blob],'Duel-score.png',{type:'image/png'});
    $('#send').hidden=!navigator.canShare?.({files:[file]});
  }catch{
    $('#shareMessage').textContent='Could not create an image. Try reloading the app.';
    $('#shareMessage').hidden=false;
  }finally{btn.disabled=false;$('#picture').showModal();}
};
$('#send').onclick=async()=>{
  try {await navigator.share({files:[file]});}
  catch(e){if(e.name!=='AbortError'){
    $('#shareMessage').textContent='Choose Save PNG to share the image from your files.';
    $('#shareMessage').hidden=false;
  }}
};
$('#picture').onclose=()=>{if(imageURL){URL.revokeObjectURL(imageURL);imageURL=null;}};

// Optional local score import. Fragments are never sent to the web host.
function openScore(){
  if(!location.hash.startsWith('#score='))return;
  const raw=location.hash.slice(7);
  history.replaceState(null,'',location.pathname+location.search);
  if(raw.length>1000)return;
  try {
    const parsed=JSON.parse(decodeURIComponent(raw));
    if(!Array.isArray(parsed)||parsed.length!==3)return;
    const [names,values,zone]=parsed;
    const incoming={...empty(),names,values,zone,final:true};
    if(!valid(incoming))return;
    const accept=()=>{game=incoming;render();};
    if(score(game).blank || JSON.stringify(game)===JSON.stringify(incoming)){accept();return;}
    $('#openMessage').textContent='This replaces the current scores with '+names.join(' vs. ')+'.';
    $('#replace').onclick=()=>{$('#import').close();accept();};
    $('#import').showModal();
  } catch { /* Leave the current game untouched if the fragment is invalid. */ }
}
render();
openScore();
window.addEventListener('hashchange',openScore);
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
