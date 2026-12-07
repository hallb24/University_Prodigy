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
const STORY_NPCS=[
  {id:'ada',at:'9,1',zone:1,icon:'🧑‍🎓',name:'Ada, apprentice archivist',lines:['The Null began as a keeper of possibilities, made to repair a damaged Atlas.','Its makers mistook uncertainty for damage. The Null learned to erase anything it could not predict.']},
  {id:'lio',at:'9,12',zone:2,icon:'🧜',name:'Lio, tidekeeper',lines:['The first thing the Null crossed out was a tide that rose differently than expected.','It thought a world without change would be a world without mistakes.']},
  {id:'rook',at:'5,12',zone:3,icon:'🧑‍🔧',name:'Rook, furnace keeper',lines:['The Ember engine needs two starting conditions. The Null erased one, hoping to make every outcome certain.','But a single beginning cannot describe a world full of possibilities.']},
  {id:'tamsin',at:'5,1',zone:4,icon:'🧑‍🔬',name:'Tamsin, clockmaker',lines:['The Null was built from clockwork routines meant to reconcile contradictions in the Atlas.','It could find a mismatch, but no one taught it that two different answers might both be true.']},
  {id:'ilya',at:'1,1',zone:5,icon:'🧝',name:'Ilya, moon archivist',lines:['The keystones are not weapons. They let the Atlas hold many solutions side by side.','The Null locked them away so every story would have only one ending.']},
  {id:'orin',at:'1,12',zone:6,icon:'🧙‍♂️',name:'Orin, stormguide',lines:['The Null waits beyond the storm, still afraid an uncertain world will break apart.','Restore all six keystones, then show it that an open future is something to protect.']}
];
const DUNGEONS=[
  {id:1,zone:1,at:'11,3',name:'The Verdant Archive',tool:'Living Compass',stone:'Keystone of First Light',intro:'You are Nia, apprentice cartographer. The Atlas of Axiom Reach is coming apart. The Null has stolen six keystones that hold the world together. The Archive guards the first law: every change begins somewhere.',reveal:'The keystone shows a shadow moving along the edge of the map.'},
  {id:2,zone:2,at:'11,9',name:'The Tideglass Grotto',tool:'Tideglass Lens',stone:'Tideglass Keystone',intro:'The marsh remembers every changing thing. Its keeper asks you to restore the rules that describe growth, cooling, and flow.',reveal:'The shadow is the Null, a presence formed when the Atlas lost its laws.'},
  {id:3,zone:3,at:'7,9',name:'The Emberdeep Vault',tool:'Ember Sigil',stone:'Ember Keystone',intro:'Below the old city, two initial conditions are missing from the world’s great engine. The vault yields them only to a careful solver.',reveal:'The Null speaks: “I wanted a world without uncertainty, so I erased every changing thing.”'},
  {id:4,zone:4,at:'7,3',name:'The Clockwork Wilds',tool:'Clockwork Gauntlet',stone:'Clockwork Keystone',intro:'Gears turn without a maker. Restore the deeper methods that let the world respond to any force.',reveal:'You learn the Null began as a correction the Atlas could not resolve.'},
  {id:5,zone:5,at:'3,3',name:'The Moonwell Library',tool:'Moonwell Prism',stone:'Moonwell Keystone',intro:'The library’s lamps are going dark. Its records of transforms can carry a signal through time.',reveal:'The Null is not a monster after all; it is the Atlas’s fear of being imperfect.'},
  {id:6,zone:6,at:'3,9',name:'The Stormglass Spire',tool:'Stormglass Key',stone:'Stormglass Keystone',intro:'At the edge of the clouds, heat, waves, and potential all meet. The final keystone waits above the storm.',reveal:'Nia restores the final law. The Null becomes the Atlas’s guide, and the world keeps its beautiful unknowns.'}
];
const DROOM=['#########','#.......#','#.#...#.#','#.......#','#.#...#.#','#.......#','####D####'];
const DROOM_ENEMIES=['1,1','1,7','3,1','3,7'];
let P,mon,B,cur,stats={},study=null,finalRun=null,dungeonRun=null;
const SAVE='diffeq-quest-math2z03-v1';
function init(){const fresh={r:10,c:2,hp:80,xp:0,st:0,cl:[0,0,0,0,0,0,0],keys:[],cleared:[],tools:[],stones:[],equippedTool:null,roomKeys:{},rooms:{},story:{}};try{const saved=JSON.parse(localStorage.getItem(SAVE)||'null');P={...fresh,...(saved?.P||{})};stats=saved?.stats||{};}catch{P=fresh;stats={};}P.keys||=[];P.cleared||=[];P.tools||=[];P.stones||=[];P.roomKeys||={};P.rooms||={};P.story||={};if(P.cleared.length){P.cleared.forEach(id=>{if(!P.tools.includes(id))P.tools.push(id);if(!P.stones.includes(id))P.stones.push(id);P.rooms[id]=[1,2,3,4];P.roomKeys[id]=[1,2,3];});if(!P.equippedTool)P.equippedTool=P.tools[0]||null;}spawn();}
function save(){try{localStorage.setItem(SAVE,JSON.stringify({P,stats}));}catch{msg('Progress could not be saved in this browser.');}}
function spawn(){mon={};M.forEach((row,r)=>[...row].forEach((ch,c)=>{if('123456'.includes(ch)){const z=+ch;mon[r+','+c]={z,e:pick(ZE[z]),alive:true,t:0};}}));}
const lvl=()=>Math.floor((1+Math.sqrt(1+P.xp/6.25))/2),maxhp=()=>70+lvl()*10,PERKS=[[2,'Hints'],[3,'50/50 eliminator'],[4,'Bigger victory heal'],[5,'Shield: first mistake each battle is free'],[6,'Overcharge: double streak bonus']];
const gOpen=k=>P.tools.includes(GZ[k])&&P.equippedTool===GZ[k];
const acc=g=>{const s=stats[g.id]||[];return s.length?s.filter(Boolean).length/s.length:0;};
const npcAt=(r,c)=>STORY_NPCS.find(n=>n.at===`${r},${c}`);
function drawInventory(){
  $('tool-list').innerHTML=P.tools.length?P.tools.map(id=>`<div class="inventory-item"><span>${DUNGEONS[id-1].tool}${P.equippedTool===id?' · Equipped':''}</span><button class="ghost" data-equip="${id}">${P.equippedTool===id?'Equipped':'Equip'}</button></div>`).join(''):'<p class="tag">No tools found yet.</p>';
  $('stone-list').innerHTML=P.stones.length?P.stones.map(id=>`<div class="inventory-item">${DUNGEONS[id-1].stone}</div>`).join(''):'<p class="tag">No keystones recovered yet.</p>';
  $('tool-list').querySelectorAll('[data-equip]').forEach(b=>b.onclick=()=>{P.equippedTool=Number(b.dataset.equip);drawInventory();draw();save();});
}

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
    else if(P.stones.length===6&&k==='1,10'){s='🌑';kind='null-boss';}
    else if(npcAt(r,c)){s=npcAt(r,c).icon;kind='npc';}
    else if(ch==='#'){s='🧱';kind='wall';}
    else if(ch==='G'){s=gOpen(k)?'🚪':'🔒';kind='gate';}
    else if(ch==='D'){s='🚪';kind='door';}
    else if(mon[k]&&mon[k].alive){s=mon[k].e;kind='monster';}
    h+=`<div class="t z${z} ${kind}" aria-hidden="true">${s}</div>`;
  }
  $('grid').className='overworld-grid';$('grid').innerHTML=h;$('worldMode').textContent='OVERWORLD';
  const z=zoneOf(P.r,P.c);$('zone').textContent='Axiom Reach · '+ZN[z];
  $('grid').setAttribute('aria-label','Overworld map of Axiom Reach');
  $('dprogress').textContent=`${P.stones.length} of 6 keystones · ${P.equippedTool?DUNGEONS[P.equippedTool-1].tool+' equipped':'no tool equipped'}`;
}
function drawDungeon(){
  const d=DUNGEONS[dungeonRun.id-1],rno=dungeonRun.room,roomKeys=P.roomKeys[d.id]||[];let h='';
  for(let r=0;r<DROOM.length;r++)for(let c=0;c<DROOM[r].length;c++){
    const k=`${r},${c}`,wall=DROOM[r][c]==='#';let s='',kind='floor';
    if(dungeonRun.player.r===r&&dungeonRun.player.c===c){s='🧙';kind='hero';}
    else if(wall){s='🧱';kind='wall';}
    else if(k==='6,4'){const unlocked=rno===4?P.stones.includes(d.id):roomKeys.includes(rno)&&(rno!==3||P.tools.includes(d.id)&&P.equippedTool===d.id);s=unlocked?'🚪':'🔒';kind='gate';}
    else if(k==='3,4'&&dungeonRun.cleared&&rno===2&&!P.tools.includes(d.id)){s='🧰';kind='key-drop';}
    else if(k==='3,4'&&dungeonRun.cleared&&rno===4&&!P.stones.includes(d.id)){s='💎';kind='key-drop';}
    else if(k==='3,4'&&dungeonRun.cleared&&rno<4&&!roomKeys.includes(rno)){s='🗝️';kind='key-drop';}
    else if(dungeonRun.enemies[k]?.alive){s=dungeonRun.enemies[k].e;kind='monster';}
    h+=`<div class="t ${kind}" aria-hidden="true">${s}</div>`;
  }
  $('grid').style.gridTemplateColumns='';$('grid').style.gridTemplateRows='';$('grid').className='dungeon-grid';$('grid').innerHTML=h;$('worldMode').textContent='DUNGEON';
  $('zone').textContent=`${d.name} · Room ${rno} of 4`;$('grid').setAttribute('aria-label',`Dungeon room ${rno}: ${d.name}`);
  const left=Object.values(dungeonRun.enemies).filter(e=>e.alive).length;
  $('dprogress').textContent=left?`${left} enemies remain`:rno===4?(P.stones.includes(d.id)?'Boss defeated · exit open':'Boss room · defeat the keystone guardian'):rno===2&&!P.tools.includes(d.id)?`Room clear · ${d.tool} awaits`:`Room clear · key ${roomKeys.includes(rno)?'claimed':'ready'}`;
}
function populateStudy(){ $('study-topic').innerHTML=GEN.map(g=>`<option value="${g.id}">${g.name}</option>`).join(''); }
function startStudy(){const g=GEN.find(x=>x.id===$('study-topic').value);if(!g)return;study={id:g.id,done:0,total:10,correct:0};B={z:g.z,hp:1,max:1,f:0,sh:0,study:true};$('study-select').hidden=true;document.querySelectorAll('.game-only').forEach(el=>el.hidden=true);$('world').hidden=true;$('battle').hidden=false;$('run').textContent='End session';$('foe').textContent='📘';$('mname').textContent=`Study session · ${g.name}`;newQ();}
function startFinal(){if(P.stones.length<6||B)return;finalRun={done:0,total:10,correct:0};B={z:6,hp:1,max:1,f:0,sh:0,final:true};document.querySelectorAll('.game-only').forEach(el=>el.hidden=true);$('world').hidden=true;$('battle').hidden=false;$('run').textContent='End practice final';$('foe').textContent='🌑';$('mname').textContent='Final Practice · The Null';msg('');newQ();}
function msg(t){$('msg').textContent=t;}
function loadDungeonRoom(){
  const d=DUNGEONS[dungeonRun.id-1],rno=dungeonRun.room,prior=(P.rooms[d.id]||[]).includes(rno),enemies={};
  const spots=rno===4?['3,4']:DROOM_ENEMIES;
  spots.forEach(k=>enemies[k]={alive:!prior,e:pick(ZE[d.zone]),boss:rno===4});
  dungeonRun.enemies=enemies;dungeonRun.cleared=prior;dungeonRun.player={r:5,c:4};draw();
}
function enterDungeon(id){
  const d=DUNGEONS[id-1];dungeonRun={id,room:1,player:{r:5,c:4},returnPosition:{r:P.r,c:P.c},enemies:{},cleared:false};
  msg(`${d.intro} Clear each room to earn its key. Find the ${d.tool} in room 2, equip it to enter the boss room, and carry it through the overworld gate.`);loadDungeonRoom();
}
function exitDungeon(){
  const d=DUNGEONS[dungeonRun.id-1];P.r=dungeonRun.returnPosition.r;P.c=dungeonRun.returnPosition.c;dungeonRun=null;
  draw();msg(`You leave ${d.name}. ${P.stones.length===6?'All six keystones are united. The Null awaits at the northern edge of the Stormglass Spire.':'The restored road leads onward.'}`);save();
}
function moveDungeon(dr,dc){
  const r=dungeonRun.player.r+dr,c=dungeonRun.player.c+dc,ch=(DROOM[r]||'')[c];
  if(!ch||ch==='#')return;
  const k=`${r},${c}`,d=DUNGEONS[dungeonRun.id-1];
  if(k==='6,4'){
    const roomKeys=P.roomKeys[d.id]||[];
    if(dungeonRun.room===4){if(!P.stones.includes(d.id)){msg('The boss room exit stays sealed until its keystone is recovered.');return;}exitDungeon();return;}
    if(!roomKeys.includes(dungeonRun.room)){msg('The next room is locked. Defeat every enemy to earn this room’s key.');return;}
    if(dungeonRun.room===3&&(P.equippedTool!==d.id||!P.tools.includes(d.id))){msg(`Equip the ${d.tool} from your inventory to unlock the boss room.`);return;}
    dungeonRun.room++;loadDungeonRoom();msg(`Room ${dungeonRun.room} unlocked. ${dungeonRun.room===4?`The keystone guardian waits ahead; your ${d.tool} is required.`:'Clear every enemy to earn the next room key.'}`);return;
  }
  dungeonRun.player={r,c};
  const enemy=dungeonRun.enemies[k];
  if(enemy?.alive){draw();startBattle(k);return;}
  if(k==='3,4'&&dungeonRun.cleared&&dungeonRun.room===2&&!P.tools.includes(d.id)){
    P.tools.push(d.id);drawInventory();draw();msg(`${d.tool} recovered! Equip it in your inventory to enter the boss room and open the next area.`);save();return;
  }
  if(k==='3,4'&&dungeonRun.cleared&&dungeonRun.room===4&&!P.stones.includes(d.id)){
    P.stones.push(d.id);if(!P.keys.includes(d.id))P.keys.push(d.id);if(!P.cleared.includes(d.id))P.cleared.push(d.id);
    drawInventory();draw();msg(`${d.stone} recovered! ${P.stones.length===6?'All six keystones are united. The Null has appeared at the northern edge of the Stormglass Spire.':d.reveal}`);save();return;
  }
  draw();
}
function mv(dr,dc){
  if(B)return;if(dungeonRun){moveDungeon(dr,dc);return;}const r=P.r+dr,c=P.c+dc,ch=(M[r]||'')[c];
  if(!ch||ch==='#')return;
  const k=r+','+c;
  const npc=npcAt(r,c);if(npc){msg(`${npc.name} is nearby. Press Talk or E to hear their story.`);return;}
  if(ch==='G'&&!gOpen(k)){const need=DUNGEONS[GZ[k]-1];msg(`The route is sealed. Equip the ${need.tool} from your inventory to enter the next area.`);return;}
  P.r=r;P.c=c;msg('');Object.values(mon).forEach(m=>{if(!m.alive&&--m.t<=0)m.alive=true;});draw();
  if(ch==='D'){const d=DUNGEONS.find(x=>x.at===k);if(d){enterDungeon(d.id);return;}}
  if(k==='1,10'&&P.stones.length===6){startFinal();return;}
  if(mon[k]&&mon[k].alive)startBattle(k);
}
document.addEventListener('keydown',e=>{
  if(B||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
  if(e.key.toLowerCase()==='e'){e.preventDefault();talkToNearby();return;}
  if(e.key.toLowerCase()==='i'){e.preventDefault();toggleInventory();return;}
  const m={ArrowUp:[-1,0],w:[-1,0],ArrowDown:[1,0],s:[1,0],ArrowLeft:[0,-1],a:[0,-1],ArrowRight:[0,1],d:[0,1]}[e.key];
  if(m){e.preventDefault();mv(...m);}
});
function talkToNearby(){
  if(dungeonRun||!$('inventory-screen').hidden||!$('study-select').hidden)return;
  const nearby=STORY_NPCS.filter(n=>{const [r,c]=n.at.split(',').map(Number);return Math.abs(r-P.r)+Math.abs(c-P.c)===1;}).sort((a,b)=>a.zone-b.zone)[0];
  if(!nearby){msg('Move next to a character to talk.');return;}
  const index=Math.min(P.story[nearby.id]||0,nearby.lines.length-1);msg(`${nearby.name}: “${nearby.lines[index]}”`);
  P.story[nearby.id]=Math.min(index+1,nearby.lines.length);save();
}
document.querySelectorAll('.pad button').forEach(b=>b.onclick=()=>mv(...b.dataset.d.split(',').map(Number)));
$('talk-button').onclick=talkToNearby;

function startBattle(k){
  const inDungeon=!!dungeonRun,d=inDungeon?DUNGEONS[dungeonRun.id-1]:null,enemy=inDungeon?dungeonRun.enemies[k]:mon[k];
  const z=inDungeon?d.zone:enemy.z,hp=inDungeon?(enemy.boss?110+18*z:24+7*z):25+12*z;B={k,z,hp,max:hp,f:0,sh:0,dungeon:inDungeon,room:dungeonRun?.room};
  $('world').hidden=true;$('battle').hidden=false;$('foe').textContent=enemy.e;
  $('mname').textContent=inDungeon?`${d.name} guardian`:'Wild monster · '+ZN[z].split(' · ')[0];newQ();
}
function newQ(){
  const pool=B.final?GEN:B.study?GEN.filter(g=>g.id===study.id):GEN.filter(g=>g.z===B.z),g=B.final?pick(pool):B.study?pool[0]:(Math.random()<.6?pick(pool):pool.sort((a,b)=>acc(a)-acc(b))[0]);
  cur={g,done:false,...g.f()};
  $('topic').textContent=B.final?`${g.name} · Final question ${finalRun.done+1} of ${finalRun.total}`:B.study?`${g.name} · Question ${study.done+1} of ${study.total}`:g.name;$('q').textContent=cur.q;$('fb').textContent='';$('fb').className='';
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
  if(B.final){finalRun.done++;if(good)finalRun.correct++;P.xp+=good?2:0;}
  const fb=$('fb'),ans=cur.opts?cur.ans:cur.num;
  if(cur.opts)[...$('opts').children].forEach(b=>{if(b.textContent===cur.ans)b.classList.add('ok');else if(b===btn)b.classList.add('no');});
  let win=false,faint=false;
  if(B.study||B.final){
    P.st=good?P.st+1:0;fb.className=good?'ok-t':'no-t';fb.textContent=(good?'Correct. ':'Not quite. ')+`Answer: ${ans}\nWorked check: ${cur.hint}`;
  }else if(good){
    P.st++;const dmg=10+3*lvl()+Math.min(P.st,4)*(lvl()>=6?8:4),l0=lvl();B.hp-=dmg;P.xp+=8+2*B.z;
    fb.className='ok-t';fb.textContent=`Direct hit for ${dmg}.`;
    $('foe').classList.remove('hit');void $('foe').offsetWidth;$('foe').classList.add('hit');
    
    if(B.hp<=0){win=true;if(B.dungeon){dungeonRun.enemies[B.k].alive=false;if(Object.values(dungeonRun.enemies).every(e=>!e.alive)){dungeonRun.cleared=true;P.rooms[dungeonRun.id]=[...new Set([...(P.rooms[dungeonRun.id]||[]),dungeonRun.room])];if(dungeonRun.room<4)P.roomKeys[dungeonRun.id]=[...new Set([...(P.roomKeys[dungeonRun.id]||[]),dungeonRun.room])];}}else{mon[B.k].alive=false;mon[B.k].t=40;P.cl[B.z]++;}P.xp+=20;P.hp=Math.min(maxhp(),P.hp+(lvl()>=4?30:15));fb.textContent+=B.dungeon&&dungeonRun.room===4?' Boss defeated! The keystone has fallen.':' Monster defeated!';}
    if(lvl()>l0){P.hp=maxhp();const pk=PERKS.find(q=>q[0]===lvl());fb.textContent+=` Level up! You are level ${lvl()}${pk?', unlocked: '+pk[1]:''}.`;}
  }else{
    P.st=0;const sh=lvl()>=5&&!B.sh;if(sh)B.sh=1;else P.hp-=8+3*B.z;fb.className='no-t';
    fb.textContent=`Not quite. Answer: ${ans}\nHint: ${cur.hint}`;
    if(sh)fb.textContent+='\nShield absorbed the damage.';if(P.hp<=0){faint=true;fb.textContent+='\nYou fainted and wake up at camp.';}
  }
  $('ehp').style.width=Math.max(0,B.hp/B.max*100)+'%';draw();save();
  const n=$('next');n.hidden=false;n.textContent=B.final?(finalRun.done>=finalRun.total?'See final results':'Next question'):B.study?(study.done>=study.total?'See session summary':'Next question'):win?(B.dungeon?'Back to dungeon':'Back to overworld'):faint?'Wake up at camp':'Next question';
  n.onclick=()=>{ if(B.final){if(finalRun.done>=finalRun.total){const summary=`Practice final complete: ${finalRun.correct}/${finalRun.total} correct across the course. The Null: “I can leave the blank spaces. They are where tomorrow begins.” You can challenge the Null again any time.`;finalRun=null;leave(false,false);msg(summary);}else newQ();}else if(B.study){if(study.done>=study.total){const summary=`Session complete: ${study.correct}/${study.total} correct. Progress saved.`;leave(false,false);msg(summary);}else newQ();}else if(win||faint)leave(win,faint);else newQ(); };
  n.focus();
}
$('ans').addEventListener('keydown',e=>{if(e.key==='Enter')answer($('ans').value);});
$('cast').onclick=()=>answer($('ans').value);
$('run').onclick=()=>{if(B?.study){const summary=`Session ended: ${study.correct}/${study.done} correct.`;study=null;leave(false,false);msg(summary);}else if(B?.final){const summary=`Practice final ended: ${finalRun.correct}/${finalRun.done} correct.`;finalRun=null;leave(false,false);msg(summary);}else leave(false,false);};
function leave(win,faint){
  const z=B.z,wasDungeon=B.dungeon,wasStudy=B.study,wasFinal=B.final;B=null;$('battle').hidden=true;$('world').hidden=false;
  if(wasStudy||wasFinal){document.querySelectorAll('.game-only').forEach(el=>el.hidden=false);$('study-select').hidden=true;}
  if(faint){P.hp=maxhp();P.st=0;if(wasDungeon){dungeonRun.player={r:5,c:4};msg('You regroup at the dungeon entrance. Its guardian is still there.');}else{P.r=10;P.c=2;msg('You rest at camp and recover. The monster is still waiting.');}}
  else if(wasDungeon&&win){const d=DUNGEONS[dungeonRun.id-1];msg(dungeonRun.room===4?'The boss falls and drops a keystone. Step onto it to add it to your inventory.':`Room ${dungeonRun.room} cleared. Its key is yours; continue through the unlocked door.`);}
  else if(wasDungeon){msg('You back away from the guardian. It is still waiting in the room.');}
  else if(win)msg(`Monster defeated in ${ZN[z]}. Seek the marked dungeon door to recover its keystone.`);
  draw();
  save();
}
$('hintb').onclick=()=>{if(cur&&!cur.done){$('fb').className='';$('fb').textContent='Hint: '+cur.hint;}};
$('report').onclick=async()=>{if(!cur)return;const report=`DiffEq Quest question report\nTopic: ${cur.g.name}\nQuestion: ${cur.q}\n${cur.done?`Answer shown: ${cur.opts?cur.ans:cur.num}\n`:''}Hint: ${cur.hint}`;try{await navigator.clipboard.writeText(report);$('fb').textContent='Question details copied. Share them with the game maintainer for review.';}catch{$('fb').textContent=report;}};
$('fifty').onclick=()=>{if(!cur||cur.done||B.f||!cur.opts)return;B.f=1;$('fifty').hidden=true;[...$('opts').children].filter(b=>b.textContent!==cur.ans).slice(0,2).forEach(b=>b.hidden=true);};
populateStudy();init();drawInventory();draw();msg('Explore each region and approach its characters. Use Talk or press E to hear their stories.');$('study-start').onclick=startStudy;
function toggleInventory(){if(B||!$('study-select').hidden)return;if($('inventory-screen').hidden){document.querySelectorAll('.game-only').forEach(el=>el.hidden=true);$('battle').hidden=true;$('inventory-screen').hidden=false;drawInventory();}else closeInventory();}
function closeInventory(){$('inventory-screen').hidden=true;document.querySelectorAll('.game-only').forEach(el=>el.hidden=false);}
$('inventory-open').onclick=toggleInventory;
$('inventory-back').onclick=closeInventory;
$('study-open').onclick=()=>{document.querySelectorAll('.game-only').forEach(el=>el.hidden=true);$('study-select').hidden=false;};
$('study-back').onclick=()=>{$('study-select').hidden=true;document.querySelectorAll('.game-only').forEach(el=>el.hidden=false);};
$('reset').onclick=()=>{if(confirm('Reset all saved MATH 2Z03 progress on this browser?')){localStorage.removeItem(SAVE);stats={};study=null;finalRun=null;dungeonRun=null;B=null;$('battle').hidden=true;$('inventory-screen').hidden=true;$('study-select').hidden=true;document.querySelectorAll('.game-only').forEach(el=>el.hidden=false);$('world').hidden=false;init();drawInventory();draw();msg('Progress reset.');}};
