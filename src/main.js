import './style.css';
import { rnd, pick } from './question-helpers.js';
import { questions1 } from './questions/first-order.js';
import { questions2 } from './questions/models.js';
import { questions3 } from './questions/second-order.js';
import { questions4 } from './questions/advanced-ode.js';
import { questions5 } from './questions/laplace.js';
import { questions6 } from './questions/pdes.js';
const $=id=>document.getElementById(id);
const GEN=[...questions1,...questions2,...questions3,...questions4,...questions5,...questions6];
const ZN=['','Verdant Reach · First-order ODEs','Tideglass Marsh · Engineering models','Emberdeep · Second-order ODEs','Clockwork Wilds · Advanced ODEs','Moonwell Coast · Laplace transforms','Stormglass Highlands · PDEs'];
const ZE=[[],['🐌','🦋','🐗'],['🦇','🕷️','🐲'],['👻','🧙‍♂️','🗿'],['🦅','🐉','🐺']];
const WALL=['','🌲','🪨','🧊','⛰️'];
const M=["##############","#.5....#..6..#","#....5.G.6...#","#..D5..#.D.6.#","###G##########","#.4....#..3..#","#....4.G.3...#","#..D4..#.D.3.#","##########G###","#..1...#.2...#","#.S..1.G...2.#","#.1D...#.D..2#","##############"];
ZE.length=0;ZE.push([],['🐌','🦋','🐗'],['🐸','🦆','🐊'],['🦇','🕷️','🐲'],['🤖','🐻','🦂'],['👻','🧙‍♂️','🗿'],['🦅','🐉','🐺']);
WALL.length=0;WALL.push('','🌲','🌾','🪨','🔩','🧊','⛰️');
const GZ={'10,7':1,'8,10':2,'6,7':3,'4,3':4,'2,7':5};
const zoneOf=(r,c)=>r<=4?(c<7?5:6):r<=8?(c<7?4:3):(c<7?1:2);
const DUNGEONS=[
  {id:1,zone:1,at:'11,3',name:'The Verdant Archive',key:'Key of First Light',intro:'You are Nia, apprentice cartographer. The Atlas of Axiom Reach is coming apart. The Null has stolen six keystones that hold the world together. The Archive guards the first law: every change begins somewhere.',reveal:'The keystone shows a shadow moving along the edge of the map.'},
  {id:2,zone:2,at:'11,9',name:'The Tideglass Grotto',key:'Tideglass Key',intro:'The marsh remembers every changing thing. Its keeper asks you to restore the rules that describe growth, cooling, and flow.',reveal:'The shadow is the Null, a presence formed when the Atlas lost its laws.'},
  {id:3,zone:3,at:'7,9',name:'The Emberdeep Vault',key:'Ember Key',intro:'Below the old city, two initial conditions are missing from the world’s great engine. The vault yields them only to a careful solver.',reveal:'The Null speaks: “I wanted a world without uncertainty, so I erased every changing thing.”'},
  {id:4,zone:4,at:'7,3',name:'The Clockwork Wilds',key:'Clockwork Key',intro:'Gears turn without a maker. Restore the deeper methods that let the world respond to any force.',reveal:'You learn the Null began as a correction the Atlas could not resolve.'},
  {id:5,zone:5,at:'3,3',name:'The Moonwell Library',key:'Moonwell Key',intro:'The library’s lamps are going dark. Its records of transforms can carry a signal through time.',reveal:'The Null is not a monster after all; it is the Atlas’s fear of being imperfect.'},
  {id:6,zone:6,at:'3,9',name:'The Stormglass Spire',key:'Stormglass Key',intro:'At the edge of the clouds, heat, waves, and potential all meet. The final keystone waits above the storm.',reveal:'Nia restores the final law. The Null becomes the Atlas’s guide, and the world keeps its beautiful unknowns.'}
];
const DROOM=['#########','#.......#','#.#...#.#','#.......#','#.#...#.#','#.......#','####D####'];
const DROOM_ENEMIES=['1,1','1,7','3,1','3,7'];
let P,mon,B,cur,stats={},study=null,dungeonRun=null;
const SAVE='diffeq-quest-math2z03-v1';
function init(){const fresh={r:10,c:2,hp:80,xp:0,st:0,cl:[0,0,0,0,0,0,0],keys:[],cleared:[]};try{const saved=JSON.parse(localStorage.getItem(SAVE)||'null');P={...fresh,...(saved?.P||{})};stats=saved?.stats||{};}catch{P=fresh;stats={};}P.keys||=[];P.cleared||=[];spawn();}
function save(){try{localStorage.setItem(SAVE,JSON.stringify({P,stats}));}catch{msg('Progress could not be saved in this browser.');}}
function spawn(){mon={};M.forEach((row,r)=>[...row].forEach((ch,c)=>{if('123456'.includes(ch)){const z=+ch;mon[r+','+c]={z,e:pick(ZE[z]),alive:true,t:0};}}));}
const lvl=()=>Math.floor((1+Math.sqrt(1+P.xp/6.25))/2),maxhp=()=>70+lvl()*10,PERKS=[[2,'Hints'],[3,'50/50 eliminator'],[4,'Bigger victory heal'],[5,'Shield: first mistake each battle is free'],[6,'Overcharge: double streak bonus']];
const gOpen=k=>P.keys.includes(GZ[k]);
const acc=g=>{const s=stats[g.id]||[];return s.length?s.filter(Boolean).length/s.length:0;};

function draw(){
  if(dungeonRun)drawDungeon();else drawOverworld();
  const L=lvl(),lo=25*L*(L-1),hi=25*L*(L+1),nx=PERKS.find(q=>q[0]>L);
  $('lv').textContent=L;$('xp').textContent=P.xp;$('st').textContent=P.st;
  $('xpb').style.width=(P.xp-lo)/(hi-lo)*100+'%';$('xpl').textContent=`${P.xp-lo} / ${hi-lo} XP to level ${L+1}`;
  $('perks').textContent='Perks: '+(PERKS.filter(q=>q[0]<=L).map(q=>q[1]).join(' · ')||'none yet')+(nx?`. Next at level ${nx[0]}: ${nx[1]}`:'');
  $('php').style.width=Math.max(0,P.hp/maxhp()*100)+'%';
  const zz=B?B.z:zoneOf(P.r,P.c);$('mt').textContent='Topic mastery · '+ZN[zz].split(' · ')[0];
  $('mast').innerHTML=GEN.filter(g=>g.z===zz).map(g=>{const a=Math.round(acc(g)*100);return `<div class="m"><span>${g.name}</span><div class="bar"><i style="width:${a}%"></i></div><span>${a}%</span></div>`}).join('');
}
function drawOverworld(){
  let h='';const currentZone=zoneOf(P.r,P.c),visibleGates=new Set(),visibleCells=[];
  M.forEach((row,r)=>[...row].forEach((ch,c)=>{if(ch==='G'&&[[-1,0],[1,0],[0,-1],[0,1]].some(([dr,dc])=>zoneOf(r+dr,c+dc)===currentZone))visibleGates.add(`${r},${c}`);}));
  M.forEach((row,r)=>[...row].forEach((ch,c)=>{if(zoneOf(r,c)===currentZone||visibleGates.has(`${r},${c}`))visibleCells.push([r,c]);}));
  const r0=Math.min(...visibleCells.map(x=>x[0])),r1=Math.max(...visibleCells.map(x=>x[0])),c0=Math.min(...visibleCells.map(x=>x[1])),c1=Math.max(...visibleCells.map(x=>x[1]));
  $('grid').style.gridTemplateColumns=`repeat(${c1-c0+1},minmax(0,1fr))`;$('grid').style.gridTemplateRows=`repeat(${r1-r0+1},minmax(0,1fr))`;
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){
    const ch=M[r][c],k=r+','+c,z=zoneOf(r,c),visible=z===currentZone||visibleGates.has(k);let s='',kind='floor';
    if(!visible){h+=`<div class="t fog" aria-hidden="true"></div>`;continue;}
    if(P.r===r&&P.c===c){s='🧙';kind='hero';}
    else if(ch==='#'){s='🧱';kind='wall';}
    else if(ch==='G'){s=gOpen(k)?'🚪':'🔒';kind='gate';}
    else if(ch==='D'){s='🚪';kind='door';}
    else if(mon[k]&&mon[k].alive){s=mon[k].e;kind='monster';}
    h+=`<div class="t z${z} ${kind}" aria-hidden="true">${s}</div>`;
  }
  $('grid').className='overworld-grid';$('grid').innerHTML=h;$('worldMode').textContent='OVERWORLD';
  const z=zoneOf(P.r,P.c);$('zone').textContent='Axiom Reach · '+ZN[z];
  $('grid').setAttribute('aria-label','Overworld map of Axiom Reach');
  $('dprogress').textContent=`${P.keys.length} of 6 keystones recovered`;
}
function drawDungeon(){
  const d=DUNGEONS[dungeonRun.id-1];let h='';
  for(let r=0;r<DROOM.length;r++)for(let c=0;c<DROOM[r].length;c++){
    const k=`${r},${c}`,wall=DROOM[r][c]==='#';let s='',kind='floor';
    if(dungeonRun.player.r===r&&dungeonRun.player.c===c){s='🧙';kind='hero';}
    else if(wall){s='🧱';kind='wall';}
    else if(k==='6,4'){s=dungeonRun.keyTaken?'🚪':'🔒';kind='gate';}
    else if(k==='3,4'&&dungeonRun.keyDropped&&!dungeonRun.keyTaken){s='🗝️';kind='key-drop';}
    else if(dungeonRun.enemies[k]?.alive){s=dungeonRun.enemies[k].e;kind='monster';}
    h+=`<div class="t ${kind}" aria-hidden="true">${s}</div>`;
  }
  $('grid').style.gridTemplateColumns='';$('grid').style.gridTemplateRows='';$('grid').className='dungeon-grid';$('grid').innerHTML=h;$('worldMode').textContent='DUNGEON';
  $('zone').textContent=d.name;$('grid').setAttribute('aria-label',`Dungeon room: ${d.name}`);
  const left=Object.values(dungeonRun.enemies).filter(e=>e.alive).length;
  $('dprogress').textContent=left?`${left} enemies remain`:dungeonRun.keyTaken?'Key claimed · exit open':'Key fell from the ceiling!';
}
function populateStudy(){ $('study-topic').innerHTML=GEN.map(g=>`<option value="${g.id}">${g.name}</option>`).join(''); }
function startStudy(){const g=GEN.find(x=>x.id===$('study-topic').value);if(!g)return;study={id:g.id,done:0,total:10,correct:0};B={z:g.z,hp:1,max:1,f:0,sh:0,study:true};$('study-select').hidden=true;document.querySelectorAll('.game-only').forEach(el=>el.hidden=true);$('world').hidden=true;$('battle').hidden=false;$('run').textContent='End session';$('foe').textContent='📘';$('mname').textContent=`Study session · ${g.name}`;newQ();}
function msg(t){$('msg').textContent=t;}
function enterDungeon(id){
  const d=DUNGEONS[id-1],cleared=P.cleared.includes(id),enemies={};
  DROOM_ENEMIES.forEach(k=>enemies[k]={alive:!cleared,e:pick(ZE[d.zone])});
  dungeonRun={id,player:{r:5,c:4},returnPosition:{r:P.r,c:P.c},enemies,keyDropped:false,keyTaken:cleared};
  msg(cleared?`${d.name} is quiet. Its keystone is already yours.`:`${d.intro} Defeat every guardian. A key will fall from the ceiling, then unlock the exit.`);
  draw();
}
function exitDungeon(){
  const d=DUNGEONS[dungeonRun.id-1];P.r=dungeonRun.returnPosition.r;P.c=dungeonRun.returnPosition.c;dungeonRun=null;
  draw();msg(`You leave ${d.name}. ${P.keys.length===6?'All six keystones are united. The Null fades, and the Atlas is whole again.':'The restored road leads onward.'}`);save();
}
function moveDungeon(dr,dc){
  const r=dungeonRun.player.r+dr,c=dungeonRun.player.c+dc,ch=(DROOM[r]||'')[c];
  if(!ch||ch==='#')return;
  const k=`${r},${c}`,d=DUNGEONS[dungeonRun.id-1];
  if(k==='6,4'){
    if(!dungeonRun.keyTaken){msg('The dungeon door is locked. Clear the room and claim the key first.');return;}
    exitDungeon();return;
  }
  dungeonRun.player={r,c};
  const enemy=dungeonRun.enemies[k];
  if(enemy?.alive){draw();startBattle(k);return;}
  if(k==='3,4'&&dungeonRun.keyDropped&&!dungeonRun.keyTaken){
    dungeonRun.keyTaken=true;if(!P.keys.includes(d.id))P.keys.push(d.id);if(!P.cleared.includes(d.id))P.cleared.push(d.id);
    draw();msg(`${d.key} recovered! The exit door opens, and the overworld gate stirs to life. ${d.reveal}`);save();return;
  }
  draw();
}
function mv(dr,dc){
  if(B)return;if(dungeonRun){moveDungeon(dr,dc);return;}const r=P.r+dr,c=P.c+dc,ch=(M[r]||'')[c];
  if(!ch||ch==='#')return;
  const k=r+','+c;
  if(ch==='G'&&!gOpen(k)){msg(`A rune door bars the road. The key from dungeon ${GZ[k]} will open it.`);return;}
  P.r=r;P.c=c;msg('');Object.values(mon).forEach(m=>{if(!m.alive&&--m.t<=0)m.alive=true;});draw();
  if(ch==='D'){const d=DUNGEONS.find(x=>x.at===k);if(d){enterDungeon(d.id);return;}}
  if(mon[k]&&mon[k].alive)startBattle(k);
}
document.addEventListener('keydown',e=>{
  if(B||e.target.tagName==='INPUT')return;
  const m={ArrowUp:[-1,0],w:[-1,0],ArrowDown:[1,0],s:[1,0],ArrowLeft:[0,-1],a:[0,-1],ArrowRight:[0,1],d:[0,1]}[e.key];
  if(m){e.preventDefault();mv(...m);}
});
document.querySelectorAll('.pad button').forEach(b=>b.onclick=()=>mv(...b.dataset.d.split(',').map(Number)));

function startBattle(k){
  const inDungeon=!!dungeonRun,d=inDungeon?DUNGEONS[dungeonRun.id-1]:null,enemy=inDungeon?dungeonRun.enemies[k]:mon[k];
  const z=inDungeon?d.zone:enemy.z,hp=inDungeon?24+7*z:25+12*z;B={k,z,hp,max:hp,f:0,sh:0,dungeon:inDungeon};
  $('world').hidden=true;$('battle').hidden=false;$('foe').textContent=enemy.e;
  $('mname').textContent=inDungeon?`${d.name} guardian`:'Wild monster · '+ZN[z].split(' · ')[0];newQ();
}
function newQ(){
  const pool=B.study?GEN.filter(g=>g.id===study.id):GEN.filter(g=>g.z===B.z),g=B.study?pool[0]:(Math.random()<.6?pick(pool):pool.sort((a,b)=>acc(a)-acc(b))[0]);
  cur={g,done:false,...g.f()};
  $('topic').textContent=B.study?`${g.name} · Question ${study.done+1} of ${study.total}`:g.name;$('q').textContent=cur.q;$('fb').textContent='';$('fb').className='';
  $('answerMode').textContent=cur.opts?'Choose one answer':'Enter a number or fraction';
  $('next').hidden=true;$('ans').value='';$('hintb').hidden=lvl()<2;$('fifty').hidden=lvl()<3||!cur.opts||!!B.f;
  $('ehp').style.width=B.hp/B.max*100+'%';draw();
  if(cur.opts){$('numrow').hidden=true;$('opts').innerHTML='';
    cur.opts.forEach(o=>{const b=document.createElement('button');b.className='opt ghost';b.textContent=o;b.onclick=()=>answer(o,b);$('opts').appendChild(b);});}
  else{$('opts').innerHTML='';$('numrow').hidden=false;$('ans').focus();}
}
function num(s){s=s.trim().replace(/−/g,'-');const f=s.match(/^(-?\d*\.?\d+)\s*\/\s*(-?\d*\.?\d+)$/);return f?+f[1]/+f[2]:(s===''?NaN:Number(s));}
function answer(v,btn){
  if(cur.done)return;cur.done=true;
  const good=cur.opts?v===cur.ans:Math.abs(num(v)-cur.num)<=.01;
  (stats[cur.g.id]=stats[cur.g.id]||[]).push(good);if(stats[cur.g.id].length>8)stats[cur.g.id].shift();
  if(B.study){study.done++;if(good)study.correct++;P.xp+=good?2:0;}
  const fb=$('fb'),ans=cur.opts?cur.ans:cur.num;
  if(cur.opts)[...$('opts').children].forEach(b=>{if(b.textContent===cur.ans)b.classList.add('ok');else if(b===btn)b.classList.add('no');});
  let win=false,faint=false;
  if(B.study){
    P.st=good?P.st+1:0;fb.className=good?'ok-t':'no-t';fb.textContent=(good?'Correct. ':'Not quite. ')+`Answer: ${ans}\nWorked check: ${cur.hint}`;
  }else if(good){
    P.st++;const dmg=10+3*lvl()+Math.min(P.st,4)*(lvl()>=6?8:4),l0=lvl();B.hp-=dmg;P.xp+=8+2*B.z;
    fb.className='ok-t';fb.textContent=`Direct hit for ${dmg}.`;
    $('foe').classList.remove('hit');void $('foe').offsetWidth;$('foe').classList.add('hit');
    
    if(B.hp<=0){win=true;if(B.dungeon){dungeonRun.enemies[B.k].alive=false;if(Object.values(dungeonRun.enemies).every(e=>!e.alive))dungeonRun.keyDropped=true;}else{mon[B.k].alive=false;mon[B.k].t=40;P.cl[B.z]++;}P.xp+=20;P.hp=Math.min(maxhp(),P.hp+(lvl()>=4?30:15));fb.textContent+=' Monster defeated!';}
    if(lvl()>l0){P.hp=maxhp();const pk=PERKS.find(q=>q[0]===lvl());fb.textContent+=` Level up! You are level ${lvl()}${pk?', unlocked: '+pk[1]:''}.`;}
  }else{
    P.st=0;const sh=lvl()>=5&&!B.sh;if(sh)B.sh=1;else P.hp-=8+3*B.z;fb.className='no-t';
    fb.textContent=`Not quite. Answer: ${ans}\nHint: ${cur.hint}`;
    if(sh)fb.textContent+='\nShield absorbed the damage.';if(P.hp<=0){faint=true;fb.textContent+='\nYou fainted and wake up at camp.';}
  }
  $('ehp').style.width=Math.max(0,B.hp/B.max*100)+'%';draw();save();
  const n=$('next');n.hidden=false;n.textContent=B.study?(study.done>=study.total?'See session summary':'Next question'):win?(B.dungeon?'Back to dungeon':'Back to overworld'):faint?'Wake up at camp':'Next question';
  n.onclick=()=>{ if(B.study){if(study.done>=study.total){const summary=`Session complete: ${study.correct}/${study.total} correct. Progress saved.`;leave(false,false);msg(summary);}else newQ();}else if(win||faint)leave(win,faint);else newQ(); };
  n.focus();
}
$('ans').addEventListener('keydown',e=>{if(e.key==='Enter')answer($('ans').value);});
$('cast').onclick=()=>answer($('ans').value);
$('run').onclick=()=>{if(B?.study){const summary=`Session ended: ${study.correct}/${study.done} correct.`;study=null;leave(false,false);msg(summary);}else leave(false,false);};
function leave(win,faint){
  const z=B.z,wasDungeon=B.dungeon,wasStudy=B.study;B=null;$('battle').hidden=true;$('world').hidden=false;
  if(wasStudy){document.querySelectorAll('.game-only').forEach(el=>el.hidden=false);$('study-select').hidden=true;}
  if(faint){P.hp=maxhp();P.st=0;if(wasDungeon){dungeonRun.player={r:5,c:4};msg('You regroup at the dungeon entrance. Its guardian is still there.');}else{P.r=10;P.c=2;msg('You rest at camp and recover. The monster is still waiting.');}}
  else if(wasDungeon&&win){
    const d=DUNGEONS[dungeonRun.id-1];msg(dungeonRun.keyDropped?`The final guardian falls. ${d.key} drops from the ceiling! Find it to unlock the exit.`:'A guardian falls. The dungeon is not clear yet.');
  }
  else if(wasDungeon){msg('You back away from the guardian. It is still waiting in the room.');}
  else if(win)msg(`Monster defeated in ${ZN[z]}. Seek the marked dungeon door to recover its keystone.`);
  draw();
  save();
}
$('hintb').onclick=()=>{if(cur&&!cur.done){$('fb').className='';$('fb').textContent='Hint: '+cur.hint;}};
$('report').onclick=async()=>{if(!cur)return;const report=`DiffEq Quest question report\nTopic: ${cur.g.name}\nQuestion: ${cur.q}\n${cur.done?`Answer shown: ${cur.opts?cur.ans:cur.num}\n`:''}Hint: ${cur.hint}`;try{await navigator.clipboard.writeText(report);$('fb').textContent='Question details copied. Share them with the game maintainer for review.';}catch{$('fb').textContent=report;}};
$('fifty').onclick=()=>{if(!cur||cur.done||B.f||!cur.opts)return;B.f=1;$('fifty').hidden=true;[...$('opts').children].filter(b=>b.textContent!==cur.ans).slice(0,2).forEach(b=>b.hidden=true);};
populateStudy();init();draw();msg('Story: You are Nia, apprentice cartographer. The Null is erasing Axiom Reach from the Atlas. Explore the open map, clear six dungeons, and restore the keystones before the world disappears.');$('study-start').onclick=startStudy;
$('study-open').onclick=()=>{document.querySelectorAll('.game-only').forEach(el=>el.hidden=true);$('study-select').hidden=false;};
$('study-back').onclick=()=>{$('study-select').hidden=true;document.querySelectorAll('.game-only').forEach(el=>el.hidden=false);};
$('reset').onclick=()=>{if(confirm('Reset all saved MATH 2Z03 progress on this browser?')){localStorage.removeItem(SAVE);stats={};study=null;dungeonRun=null;B=null;$('battle').hidden=true;$('world').hidden=false;init();draw();msg('Progress reset.');}};
