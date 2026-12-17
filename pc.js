/* SnackStation 95 — a 90s desktop inside the room. All icons are original drawings. */
(function(){
const $=id=>document.getElementById(id);
const wrap=$('pc'),scr=$('scr'),dsk=$('dsk'),wins=$('wins'),tasks=$('tasks'),startm=$('startm');
/* the PC turns sideways on tall phone screens: map finger/mouse positions back to the un-turned screen */
const __rot=()=>wrap.classList.contains('rot');
const __rx=(e,r)=>__rot()?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width;
const __ry=(e,r)=>__rot()?(r.right-e.clientX)/r.width:(e.clientY-r.top)/r.height;
const __vx=e=>__rot()?e.clientY:e.clientX;
const __vy=e=>__rot()?innerWidth-e.clientX:e.clientY;
const __fitRot=()=>{if(wrap.classList.contains('inroom'))return;wrap.classList.toggle('rot',innerHeight>innerWidth*1.1&&innerWidth<760)};
addEventListener('resize',__fitRot);__fitRot();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const small=()=>scr.clientWidth<640||scr.clientHeight<380;
let open=false;

/* ---------- original 90s-style icons (32x32) ---------- */
const S=b=>`<svg viewBox="0 0 32 32" shape-rendering="crispEdges">${b}</svg>`;
const ICON={
 pc:S('<rect x="4" y="3" width="22" height="17" fill="#d8d2c2" stroke="#000"/><rect x="7" y="6" width="16" height="11" fill="#1aa39a" stroke="#555"/><rect x="9" y="8" width="5" height="3" fill="#ffe14a"/><rect x="11" y="20" width="8" height="3" fill="#bdb6a4" stroke="#000"/><rect x="3" y="23" width="25" height="6" fill="#e6e1d3" stroke="#000"/><rect x="6" y="25" width="19" height="1" fill="#888"/><rect x="6" y="27" width="19" height="1" fill="#888"/>'),
 tv:S('<rect x="3" y="7" width="26" height="19" rx="2" fill="#4a4a4a" stroke="#000"/><rect x="6" y="10" width="16" height="13" fill="#7fd0ff"/><rect x="8" y="12" width="6" height="4" fill="#d8362b"/><circle cx="25.5" cy="13" r="1.5" fill="#ff4a4a"/><circle cx="25.5" cy="18" r="1.5" fill="#bbb"/><path d="M10 7 L6 2 M20 7 L24 2" stroke="#000" stroke-width="1.5"/>'),
 photos:S('<rect x="3" y="6" width="26" height="20" fill="#fff" stroke="#000"/><rect x="5" y="8" width="22" height="16" fill="#8fd3ff"/><path d="M5 24 L12 15 L17 20 L21 16 L27 24 Z" fill="#3a9a4a"/><circle cx="22" cy="12" r="2.5" fill="#ffd23f"/>'),
 media:S('<rect x="2" y="9" width="28" height="16" rx="2" fill="#333" stroke="#000"/><circle cx="10" cy="17" r="4.5" fill="#ddd" stroke="#000"/><circle cx="22" cy="17" r="4.5" fill="#ddd" stroke="#000"/><circle cx="10" cy="17" r="1.5" fill="#333"/><circle cx="22" cy="17" r="1.5" fill="#333"/><rect x="13" y="15" width="6" height="4" fill="#ff7a3a"/><path d="M24 3 v8 M24 3 l5 2" stroke="#3cff4a" stroke-width="2"/>'),
 net:S('<circle cx="16" cy="16" r="12" fill="#2a7de1" stroke="#000"/><path d="M8 10 q4-3 7 0 q2 4-2 6 q-3 2 0 5 q-4 1-6-3z M19 8 q5 1 6 6 q-3 0-4 3 q-3-2-1-5z M18 22 q3-1 5 1 q-2 3-5 3z" fill="#3cbf4a"/><ellipse cx="16" cy="16" rx="15" ry="5" fill="none" stroke="#ffe14a" stroke-width="2" transform="rotate(-25 16 16)"/>'),
 games:S('<path d="M5 6 h9 l2 3 h11 v17 h-22z" fill="#f2c94c" stroke="#000"/><rect x="5" y="11" width="22" height="15" fill="#ffd970" stroke="#000"/><path d="M11 16 h10 a3 3 0 0 1 3 3 v1 a2 2 0 0 1-3 2 l-2-2 h-6 l-2 2 a2 2 0 0 1-3-2 v-1 a3 3 0 0 1 3-3z" fill="#333"/><rect x="11" y="18" width="3" height="1" fill="#fff"/><circle cx="20" cy="18" r="1" fill="#f44"/>'),
 notepad:S('<rect x="6" y="4" width="20" height="25" fill="#fff" stroke="#000"/><rect x="6" y="4" width="20" height="4" fill="#4a90e2" stroke="#000"/><path d="M9 12h14M9 15h14M9 18h14M9 21h10M9 24h12" stroke="#555"/><path d="M22 20 l6-6 2 2-6 6-3 1z" fill="#e0a20e" stroke="#000"/>'),
 paint:S('<path d="M16 3 C6 3 2 10 3 17 c1 6 7 6 9 3 c2-3 5-2 5 1 c0 4 3 8 8 6 c6-3 6-14-1-21 c-2-2-5-3-8-3z" fill="#e8d9b5" stroke="#000"/><circle cx="10" cy="11" r="2.4" fill="#d8362b"/><circle cx="17" cy="8" r="2.4" fill="#2a7de1"/><circle cx="23" cy="12" r="2.4" fill="#3cbf4a"/><circle cx="23" cy="19" r="2.4" fill="#ffe14a"/><path d="M27 2 l3 3 -12 14 -3 1 1-3z" fill="#7a3b1e" stroke="#000"/>'),
 trash:S('<path d="M8 9 h16 l-2 19 h-12z" fill="#cfd6dc" stroke="#000"/><rect x="6" y="6" width="20" height="3" fill="#aeb6bd" stroke="#000"/><path d="M12 12v13M16 12v13M20 12v13" stroke="#7a838b"/><path d="M13 6 v-2 h6 v2" fill="none" stroke="#000"/>'),
 snake:S('<rect x="2" y="2" width="28" height="28" fill="#10301a" stroke="#000"/><path d="M6 24 h8 v-8 h8 v-8" stroke="#3cff4a" stroke-width="4" fill="none"/><rect x="20" y="6" width="5" height="5" fill="#ffe14a"/><rect x="6" y="6" width="5" height="6" fill="#d8362b"/>'),
 catch:S('<rect x="2" y="2" width="28" height="28" fill="#1b2a6b" stroke="#000"/><rect x="8" y="5" width="6" height="8" fill="#e0a20e"/><rect x="18" y="9" width="6" height="8" fill="#e66a8f"/><path d="M6 21 h20 l-3 7 h-14z" fill="#c98b3a" stroke="#000"/>'),
 memory:S('<rect x="3" y="5" width="12" height="16" fill="#d8362b" stroke="#000"/><path d="M3 5 l12 16 M15 5 l-12 16" stroke="#b0241c"/><rect x="16" y="10" width="12" height="16" fill="#fff" stroke="#000"/><rect x="18" y="12" width="8" height="6" fill="#7fd0ff"/><rect x="18" y="19" width="8" height="2" fill="#555"/>'),
 breaker:S('<rect x="2" y="2" width="28" height="28" fill="#120d22" stroke="#000"/><rect x="4" y="5" width="7" height="4" fill="#d8362b"/><rect x="12" y="5" width="7" height="4" fill="#e0a20e"/><rect x="20" y="5" width="7" height="4" fill="#1aa39a"/><rect x="4" y="10" width="7" height="4" fill="#e66a8f"/><rect x="20" y="10" width="7" height="4" fill="#7a3b1e"/><circle cx="16" cy="20" r="2" fill="#fff"/><rect x="10" y="26" width="12" height="2" fill="#ffe14a"/>'),
 start:S('<rect x="4" y="6" width="16" height="20" rx="1" fill="#d8362b" stroke="#000"/><path d="M4 10 h16 M4 22 h16" stroke="#7a1a12" stroke-dasharray="2 2"/><rect x="8" y="13" width="8" height="6" fill="#ffe14a"/><circle cx="24" cy="10" r="5" fill="#1aa39a" stroke="#000"/><circle cx="25" cy="22" r="4" fill="#3cbf4a" stroke="#000"/>'),
 off:S('<circle cx="16" cy="17" r="10" fill="none" stroke="#d8362b" stroke-width="3"/><rect x="14.5" y="3" width="3" height="12" fill="#d8362b"/>'),
 help:S('<circle cx="16" cy="16" r="12" fill="#ffe14a" stroke="#000"/><text x="16" y="22" font-size="17" font-weight="bold" text-anchor="middle" font-family="Tahoma">?</text>')
};
$('startb').innerHTML=ICON.start+'Start';

/* ---------- content ---------- */
const ADS=[["intro","Snack ads that defined our childhood"],["freska","Freska"],["somuch","So Much"],["kimo","Kimo Moza"],["shoma","Shoma"],["ameer","Ameer Karara"],["karim","Pepsi (Karim Mahmoud Abdelaziz)"],["hossam","Hossam Hassan"]];
const PHOTOS=[["m1","Walking to school"],["m2","Bored in class"],["m3","My pen watch"],["m4","Climbing the door"],["m5","Hallway climbers"],["m6","New school bags"],["m7","Silly faces"],["m8","Our train game"],["m9","With grandma"],["m10","Grandma's walk to school"],["m11","Helping with laundry"],["m12","Mama's hug"],["m13","In mama's arms"],["m14","Flying like a plane"],["m15","The box was the best toy"],["m16","Drinking from the hose"],["m17","Door climber"],["m18","Talking to the fan"],["m19","Climbing the tree"],["m20","Horse ride on baba"],["m21","Car trip with my headphones"],["m22","Grandma braiding my hair"],["m23","Washing dishes with grandma"],["m24","My favourite overalls"],["m25","Tattoo choker"],["m26","Jeans with hearts"],["m27","Making dough with grandma"],["m28","Cartoons after school"],["m29","Watching cartoons together"],["m30","Spinning round and round"],["m31","Dancing in the rain"],["m32","The mattress tunnel"],["m33","Tea party in the street"],["m34","The elastic game"]];

/* ---------- audio ---------- */
let ac=null,master=null;
function A(){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.6;master.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac}
function blip(f,d=.08,type='square',v=.12){try{const a=A(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+d);o.connect(g).connect(master);o.start();o.stop(a.currentTime+d)}catch(e){}}
const click=()=>blip(1800,.012,'square',.05);

/* ---------- music engine: original chiptunes ---------- */
const NOTE=n=>440*Math.pow(2,(n-69)/12);
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return seed/2147483647}}
const SONGS=[{name:"Kiosk Summer",tempo:132,key:60,prog:[0,7,9,5],scale:[0,2,4,7,9],lead:'square',seed:11},
 {name:"Corner Shop Shuffle",tempo:112,key:62,prog:[0,5,7,5],scale:[0,3,5,7,10],lead:'triangle',seed:23},
 {name:"Juice Box Funk",tempo:120,key:57,prog:[0,0,5,7],scale:[0,3,5,7,10],lead:'sawtooth',seed:37},
 {name:"Night Bus Home",tempo:92,key:64,prog:[9,5,0,7],scale:[0,2,4,7,9],lead:'triangle',seed:51}];
function buildSong(Sg){const r=rng(Sg.seed),mel=[];let deg=2;for(let i=0;i<128;i++){const rest=r()<(i%2?.4:.15);deg=Math.max(0,Math.min(9,deg+Math.round((r()-.5)*3)));mel.push(rest?null:deg)}for(let i=64;i<96;i++)mel[i]=mel[i-64];return mel}
const TRACKS=[...SONGS.map(s=>({kind:'synth',name:s.name,src:'Original chiptune',s,mel:buildSong(s)}))];
let tr=0,playing=false,vol=.72,timer=null,step=0,nextT=0,adAudio=null,songStart=0,songLen=1,musicUI=null;
function tone(f,t,d,type,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.02)}
function kick(t){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(master);o.start(t);o.stop(t+.16)}
let nb=null;function noise(t,d,v,hp){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);const c=nb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(master);s.start(t);s.stop(t+d+.01)}
function schedule(){const T=TRACKS[tr],Sg=T.s,spb=60/Sg.tempo/2;
 while(nextT<ac.currentTime+.25){const bar=Math.floor(step/8)%16,st=step%8,root=Sg.key+Sg.prog[bar%4],n=T.mel[step%128];
  if(n!==null){const sc=Sg.scale,o=Math.floor(n/sc.length);tone(NOTE(Sg.key+12+sc[n%sc.length]+12*o),nextT,spb*.9,Sg.lead,.07)}
  if(st%2===0)tone(NOTE(root-24),nextT,spb*1.8,'triangle',.16);if(st===0||st===4)kick(nextT);if(st===2||st===6)noise(nextT,.12,.09,1800);noise(nextT,.03,.03,7000);
  nextT+=spb;step++;if(step>=256){skip();return}}}
function stopMusic(){clearInterval(timer);timer=null;if(adAudio){adAudio.pause();adAudio=null}playing=false;renderPlayer()}
function play(){A();clearInterval(timer);if(adAudio){adAudio.pause();adAudio=null}playing=true;const T=TRACKS[tr];master.gain.value=vol;
 if(T.kind==='synth'){step=0;nextT=ac.currentTime+.05;songStart=ac.currentTime;songLen=256*60/T.s.tempo/2;timer=setInterval(schedule,60);schedule()}
 else{adAudio=new Audio(T.file);adAudio.volume=vol;adAudio.onended=skip;adAudio.play().catch(()=>{})}renderPlayer()}
function skip(){tr=(tr+1)%TRACKS.length;if(playing)play();else renderPlayer()}
function progress(){if(!playing)return 0;const T=TRACKS[tr];if(T.kind==='synth')return Math.min(1,(ac.currentTime-songStart)/songLen);return adAudio&&adAudio.duration?adAudio.currentTime/adAudio.duration:0}
function renderPlayer(){const u=musicUI;if(!u||!u.isConnected)return;const q=s=>u.querySelector(s),T=TRACKS[tr];
 q('.msrc').textContent=T.src.toUpperCase();q('.t').textContent=T.name;q('.mn').textContent=`TRACK ${tr+1} OF ${TRACKS.length}  ${playing?'▶ PLAYING':'■ STOPPED'}`;q('.mp').textContent=playing?'Stop':'Play';
 u.querySelectorAll('.pl button').forEach((b,i)=>b.classList.toggle('on',i===tr))}

/* ---------- reusable program bodies (used by windows and by the website) ---------- */
function renderTV(el){el.innerHTML=`<div class="tvapp"><div class="chl">${ADS.map(([f,n],i)=>`<button class="bv" data-i="${i}">${esc(n)}</button>`).join('')}</div><div class="stage"><video playsinline controls></video></div></div>`;
 const v=el.querySelector('video'),bs=el.querySelectorAll('.chl button');const pick=i=>{bs.forEach((b,k)=>b.classList.toggle('in',k===i));v.src='ads/'+ADS[i][0]+'.mp4';v.play().catch(()=>{})};
 bs.forEach(b=>b.onclick=()=>{click();pick(+b.dataset.i)});pick(0);return()=>{v.pause();v.removeAttribute('src');v.load()}}
/* photos can be deleted: they go to the Recycle Bin (saved in this browser) */
const DEL={get(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let delMem=null,goneMem=null;const binList=()=>delMem||(delMem=DEL.get('pc_bin')),goneList=()=>goneMem||(goneMem=DEL.get('pc_gone'));
const refreshPhotos=()=>document.dispatchEvent(new Event('pcphotos'));
function trashPhoto(id){const b=binList();if(!b.includes(id))b.push(id);DEL.set('pc_bin',b);binSound();refreshPhotos()}
function restorePhoto(id){delMem=binList().filter(x=>x!==id);DEL.set('pc_bin',delMem);click();refreshPhotos()}
function forgetPhoto(id){delMem=binList().filter(x=>x!==id);DEL.set('pc_bin',delMem);const g=goneList();g.push(id);DEL.set('pc_gone',g);binSound();refreshPhotos()}
function binSound(){blip(520,.05,'square');setTimeout(()=>blip(260,.12,'square'),60)}
const livePhotos=()=>PHOTOS.filter(([f])=>!binList().includes(f)&&!goneList().includes(f));
function onPhotos(el,fn){const h=()=>{if(!el.isConnected){document.removeEventListener('pcphotos',h);return}fn()};document.addEventListener('pcphotos',h)}
function renderPhotos(el){
 const draw=()=>{const L=livePhotos();
  el.innerHTML=L.length?`<div class="gallery">${L.map(([f,n])=>`<figure data-f="${f}"><img src="photos/${f}.jpg" alt="${esc(n)}" loading="lazy"><button class="pdel" data-f="${f}" aria-label="Delete ${esc(n)}" title="Delete">✕</button><figcaption>${esc(n)}.jpg</figcaption></figure>`).join('')}</div>`:'<div style="padding:16px">No photos left. Deleted photos are in the Recycle Bin.</div>';
  el.querySelectorAll('.pdel').forEach(b=>b.onclick=e=>{e.stopPropagation();trashPhoto(b.dataset.f)});
  el.querySelectorAll('figure').forEach(fg=>fg.onclick=()=>{const p=fg.dataset.f,n=(PHOTOS.find(x=>x[0]===p)||[p,p])[1];const lb=document.createElement('div');lb.className='lb';
   lb.innerHTML=`<div><img src="photos/${p}.jpg" alt="${esc(n)}"><p>${esc(n)}.jpg</p><div class="lbb"><button class="btn98 bv lbd">🗑 Delete</button><button class="btn98 bv lbc">Close</button></div></div>`;
   lb.style.top=el.scrollTop+'px';lb.onclick=e=>{if(e.target===lb)lb.remove()};lb.querySelector('.lbc').onclick=()=>lb.remove();lb.querySelector('.lbd').onclick=()=>{lb.remove();trashPhoto(p)};el.appendChild(lb);click()})};
 draw();onPhotos(el,draw);return null}
function renderTrash(el){
 const draw=()=>{const B=binList().map(f=>PHOTOS.find(x=>x[0]===f)).filter(Boolean);
  el.innerHTML=B.length?`<div style="padding:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:#ece9d8;border-bottom:1px solid #aaa"><b>${B.length} deleted photo${B.length>1?'s':''}</b><button class="btn98 bv rall">Restore all</button><button class="btn98 bv eall">Empty Recycle Bin</button></div><div class="gallery">${B.map(([f,n])=>`<figure><img src="photos/${f}.jpg" alt="${esc(n)}" loading="lazy"><figcaption>${esc(n)}.jpg</figcaption><div class="lbb"><button class="btn98 bv rs" data-f="${f}">Restore</button><button class="btn98 bv fg" data-f="${f}">Delete</button></div></figure>`).join('')}</div>`:'<div style="padding:16px">The Recycle Bin is empty.</div>';
  el.querySelectorAll('.rs').forEach(b=>b.onclick=()=>restorePhoto(b.dataset.f));el.querySelectorAll('.fg').forEach(b=>b.onclick=()=>forgetPhoto(b.dataset.f));
  const ra=el.querySelector('.rall');if(ra)ra.onclick=()=>{delMem=[];DEL.set('pc_bin',[]);click();refreshPhotos()};
  const ea=el.querySelector('.eall');if(ea)ea.onclick=()=>{const g=goneList();binList().forEach(f=>g.push(f));DEL.set('pc_gone',g);delMem=[];DEL.set('pc_bin',[]);binSound();refreshPhotos()}};
 draw();onPhotos(el,draw);return null}
function renderMusic(el){el.innerHTML=`<div style="background:#c0c0c0;min-height:100%;padding-top:2px"><div class="disp"><div>SOURCE: <span class="msrc"></span></div><div class="t"></div><div class="bar"><i></i></div><div class="mn"></div></div>
 <div class="ctl"><button class="bv mp">Play</button><button class="bv ms">Skip &raquo;</button><label class="bv">Volume <span class="mvv"></span><input type="range" min="0" max="100"></label></div>
 <div class="pl">${TRACKS.map((t,i)=>`<button data-i="${i}">${String(i+1).padStart(2,'0')}. ${esc(t.name)}</button>`).join('')}</div></div>`;
 musicUI=el;const q=s=>el.querySelector(s);q('.mp').onclick=()=>{playing?stopMusic():play()};q('.ms').onclick=()=>{skip();if(!playing)play()};
 const mv=q('input');mv.value=Math.round(vol*100);q('.mvv').textContent=mv.value;mv.oninput=()=>{vol=mv.value/100;if(master)master.gain.value=vol;if(adAudio)adAudio.volume=vol;q('.mvv').textContent=mv.value};
 el.querySelectorAll('.pl button').forEach(b=>b.onclick=()=>{tr=+b.dataset.i;play()});renderPlayer();
 let raf;const tick=()=>{const b=q('.bar i');if(!b||!b.isConnected)return;b.style.width=(progress()*100)+'%';raf=requestAnimationFrame(tick)};tick();
 return()=>{cancelAnimationFrame(raf);if(musicUI===el){stopMusic();musicUI=null}}}

/* ---------- games ---------- */
const keys={h:{},cb:null,down(k){this.h[k]=1;this.cb&&this.cb(k);setTimeout(()=>{this.h[k]=0},140)}};
function canvasIn(gs){gs.innerHTML='<canvas width="480" height="360"></canvas><div class="ghud"><span class="gl"></span><span class="gr"></span></div>';const c=gs.querySelector('canvas');return [c,c.getContext('2d'),(l,r)=>{gs.querySelector('.gl').textContent=l;gs.querySelector('.gr').textContent=r}]}
const best=(k,v)=>{try{const o=+(localStorage.getItem('stm_'+k)||0);if(v>o){localStorage.setItem('stm_'+k,v);return v}return o}catch(e){return v}};
function packet(g,x,y,s,col,label){g.fillStyle=col;g.fillRect(x-s/2,y-s*.6,s,s*1.2);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<s;i+=4){g.fillRect(x-s/2+i,y-s*.6,2,3);g.fillRect(x-s/2+i,y+s*.6-3,2,3)}g.fillStyle='#fff';g.font=`bold ${Math.max(8,s*.32)}px monospace`;g.textAlign='center';g.fillText(label,x,y+s*.12)}
function msg(g,a,b){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(50,130,380,100);g.fillStyle='#ffe14a';g.textAlign='center';g.font='bold 26px "Comic Neue",cursive';g.fillText(a,240,170);g.fillStyle='#fff';g.font='15px monospace';g.fillText(b,240,205)}
function snake(gs){const[c,g,hud]=canvasIn(gs);const N=24,Wc=20,Hc=15;let sn,dir,nd,food,score,state='ready',acc=0,last=performance.now(),raf;
 const place=()=>{do{food=[Math.floor(Math.random()*Wc),Math.floor(Math.random()*Hc),['#d8362b','#e0a20e','#2a7de1','#1aa39a'][Math.floor(Math.random()*4)]]}while(sn.some(p=>p[0]===food[0]&&p[1]===food[1]))};
 const reset=()=>{sn=[[10,7],[9,7],[8,7]];dir=[1,0];nd=[1,0];score=0;place()};reset();
 const cb=k=>{if(state!=='play'){if(k===' '||k.startsWith('Arrow')){reset();state='play';acc=0}return}const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(m&&(m[0]!==-dir[0]||m[1]!==-dir[1]))nd=m};
 c.onpointerdown=e=>{if(state!=='play'){cb(' ');return}const r=c.getBoundingClientRect(),x=__rx(e,r)*Wc,y=__ry(e,r)*Hc,h=sn[0],dx=x-h[0]-.5,dy=y-h[1]-.5;cb(Math.abs(dx)>Math.abs(dy)?(dx>0?'ArrowRight':'ArrowLeft'):(dy>0?'ArrowDown':'ArrowUp'))};
 const loop=t=>{acc+=Math.min(300,t-last);last=t;const sp=Math.max(70,140-score*3);
  while(state==='play'&&acc>sp){acc-=sp;dir=nd;const h=[sn[0][0]+dir[0],sn[0][1]+dir[1]];
   if(h[0]<0||h[1]<0||h[0]>=Wc||h[1]>=Hc||sn.some(p=>p[0]===h[0]&&p[1]===h[1])){state='over';blip(110,.4,'sawtooth');best('snake',score);break}
   sn.unshift(h);if(h[0]===food[0]&&h[1]===food[1]){score++;blip(880,.06);place()}else sn.pop()}
  g.fillStyle='#10301a';g.fillRect(0,0,480,360);g.fillStyle='#14391f';for(let x=0;x<Wc;x++)for(let y=0;y<Hc;y++)if((x+y)%2)g.fillRect(x*N,y*N,N,N);
  packet(g,food[0]*N+12,food[1]*N+12,16,food[2],'');sn.forEach((p,i)=>{g.fillStyle=i?'#3cff4a':'#ffe14a';g.fillRect(p[0]*N+2,p[1]*N+2,N-4,N-4)});
  hud('SCORE '+score,'BEST '+best('snake',0));if(state==='ready')msg(g,'Snack Snake','Press an arrow key or tap to start');if(state==='over')msg(g,'Game over! '+score+' snacks','Arrow key or tap to play again');
  raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return{cb,stop:()=>cancelAnimationFrame(raf)}}
function catchG(gs){const[c,g,hud]=canvasIn(gs);let bx=240,items,score,lives,state='ready',last=performance.now(),spawn=0,raf;
 const NAMES=[['CHIPS','#e0a20e'],['WAFER','#7a3b1e'],['JUICE','#e66a8f'],['COLA','#5b2d1a'],['GUM','#d64fa0']];
 const reset=()=>{items=[];score=0;lives=3;spawn=0};reset();const cb=k=>{if(state!=='play'&&(k===' '||k.startsWith('Arrow'))){reset();state='play'}};
 c.onpointermove=e=>{const r=c.getBoundingClientRect();bx=__rx(e,r)*480};c.onpointerdown=e=>{c.onpointermove(e);if(state!=='play')cb(' ')};
 const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;if(keys.h.ArrowLeft)bx-=420*dt;if(keys.h.ArrowRight)bx+=420*dt;bx=Math.max(40,Math.min(440,bx));
  if(state==='play'){spawn-=dt;if(spawn<0){const n=NAMES[Math.floor(Math.random()*NAMES.length)];items.push({x:30+Math.random()*420,y:-20,v:110+score*6+Math.random()*60,n:n[0],c:n[1],bad:Math.random()<.15});spawn=Math.max(.35,1-score*.02)}
   items.forEach(it=>it.y+=it.v*dt);
   items=items.filter(it=>{if(it.y>312&&it.y<340&&Math.abs(it.x-bx)<46){if(it.bad){lives--;blip(150,.25,'sawtooth')}else{score++;blip(990,.05)}return false}if(it.y>380){if(!it.bad){lives--;blip(200,.2,'sawtooth')}return false}return true});
   if(lives<=0){state='over';best('catch',score)}}
  const sky=g.createLinearGradient(0,0,0,360);sky.addColorStop(0,'#1b2a6b');sky.addColorStop(1,'#e8743b');g.fillStyle=sky;g.fillRect(0,0,480,360);g.fillStyle='#2a1a14';g.fillRect(0,340,480,20);
  items.forEach(it=>{if(it.bad){g.fillStyle='#222';g.beginPath();g.arc(it.x,it.y,12,0,7);g.fill();g.fillStyle='#ff4a4a';g.font='bold 14px monospace';g.textAlign='center';g.fillText('X',it.x,it.y+5)}else packet(g,it.x,it.y,26,it.c,it.n.slice(0,4))});
  g.fillStyle='#c98b3a';g.beginPath();g.moveTo(bx-46,312);g.lineTo(bx+46,312);g.lineTo(bx+36,338);g.lineTo(bx-36,338);g.closePath();g.fill();
  hud('SNACKS '+score+'  LIVES '+'♥'.repeat(Math.max(0,lives)),'BEST '+best('catch',0));if(state==='ready')msg(g,'Catch the Chips','Mouse, finger or arrows. Avoid the X!');if(state==='over')msg(g,'You caught '+score+' snacks','Tap or arrow key to play again');
  raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return{cb,stop:()=>cancelAnimationFrame(raf)}}
function memory(gs){const pics=['m1','m6','m8','m14','m15','m19'];let cards,open2,moves,found,lock=false;gs.style.background='#008080';
 const deal=()=>{cards=[...pics,...pics].map(p=>({p})).sort(()=>Math.random()-.5);open2=[];moves=0;found=0;draw()};
 const draw=()=>{gs.innerHTML=`<div style="padding:10px;width:100%"><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">${cards.map((c,i)=>`<button data-i="${i}" style="aspect-ratio:4/3;border:3px solid #fff;padding:0;background:${c.up||c.done?`url(photos/${c.p}.jpg) center/cover`:'repeating-linear-gradient(45deg,#d8362b 0 10px,#b0241c 10px 20px)'};opacity:${c.done?.55:1};cursor:pointer" aria-label="Card ${i+1}"></button>`).join('')}</div>
  <p style="color:#fff;font:700 14px Tahoma;margin:10px 0 0">Moves: ${moves} · Pairs: ${found}/6</p>${found===6?`<p style="color:#ffe14a;font:700 16px Tahoma;margin:6px 0">All pairs found in ${moves} moves! <button class="bv btn98 again">Play again</button></p>`:''}</div>`;
  gs.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>flip(+b.dataset.i));const ag=gs.querySelector('.again');if(ag)ag.onclick=deal};
 const flip=i=>{const c=cards[i];if(lock||c.up||c.done)return;c.up=true;open2.push(c);blip(700,.04);
  if(open2.length===2){moves++;lock=true;const[a,b]=open2;if(a.p===b.p){a.done=b.done=true;found++;blip(1200,.12);open2=[];lock=false;draw()}else{draw();setTimeout(()=>{a.up=b.up=false;open2=[];lock=false;draw()},800)}}else draw()};
 deal();return{cb:null,stop:()=>{}}}
function breaker(gs){const[c,g,hud]=canvasIn(gs);let px,ball,bricks,score,lives,state='ready',last=performance.now(),raf;const COLS=['#d8362b','#e0a20e','#7a3b1e','#1aa39a','#e66a8f'];
 const serve=()=>{ball={x:240,y:300,vx:160*(Math.random()<.5?-1:1),vy:-240}};
 const reset=()=>{px=240;bricks=[];for(let r=0;r<5;r++)for(let k=0;k<10;k++)bricks.push({x:12+k*46.6,y:50+r*22,c:COLS[r],a:1});score=0;lives=3;serve()};reset();
 const cb=k=>{if(state!=='play'&&(k===' '||k.startsWith('Arrow'))){if(state!=='ready')reset();state='play'}};
 c.onpointermove=e=>{const r=c.getBoundingClientRect();px=__rx(e,r)*480};c.onpointerdown=e=>{c.onpointermove(e);cb(' ')};
 const loop=t=>{const dt=Math.min(.03,(t-last)/1000);last=t;if(keys.h.ArrowLeft)px-=460*dt;if(keys.h.ArrowRight)px+=460*dt;px=Math.max(40,Math.min(440,px));
  if(state==='play'){ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;if(ball.x<6||ball.x>474){ball.vx*=-1;ball.x=Math.max(6,Math.min(474,ball.x));blip(400,.03)}if(ball.y<6){ball.vy=Math.abs(ball.vy);blip(400,.03)}
   if(ball.y>326&&ball.y<340&&Math.abs(ball.x-px)<44&&ball.vy>0){ball.vy=-Math.abs(ball.vy)*1.02;ball.vx=(ball.x-px)*6;blip(520,.04)}
   for(const b of bricks)if(b.a&&ball.x>b.x&&ball.x<b.x+42&&ball.y>b.y&&ball.y<b.y+18){b.a=0;ball.vy*=-1;score+=10;blip(880,.05);break}
   if(ball.y>370){lives--;blip(150,.3,'sawtooth');if(lives<=0){state='over';best('breaker',score)}else serve()}if(bricks.every(b=>!b.a)){state='win';best('breaker',score)}}
  g.fillStyle='#120d22';g.fillRect(0,0,480,360);bricks.forEach(b=>{if(!b.a)return;g.fillStyle=b.c;g.fillRect(b.x,b.y,42,18);g.fillStyle='rgba(255,255,255,.25)';for(let i=4;i<42;i+=8)g.fillRect(b.x+i,b.y+2,2,14)});
  g.fillStyle='#ffe14a';g.fillRect(px-44,330,88,10);g.fillStyle='#fff';g.beginPath();g.arc(ball.x,ball.y,6,0,7);g.fill();
  hud('SCORE '+score+'  LIVES '+lives,'BEST '+best('breaker',0));if(state==='ready')msg(g,'Wafer Breaker','Move the bar with mouse, finger or arrows');if(state==='over')msg(g,'Game over: '+score,'Tap or arrow key to retry');if(state==='win')msg(g,'You broke every wafer!','Tap to play again');
  raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return{cb,stop:()=>cancelAnimationFrame(raf)}}
const GAMES={snake:['Snack Snake',snake],catch:['Catch the Chips',catchG],memory:['Kiosk Memory',memory],breaker:['Wafer Breaker',breaker]};
function renderGame(el,k){el.innerHTML='<div class="stage"></div>';return GAMES[k][1](el.firstChild)}

/* ---------- websites for the browser ---------- */
let openApp=()=>{};
const SITES={
 'www.mytube.com':{title:'MyTube - Rewind Yourself',render(el,nav){return renderTube(el)}},
 'www.snacktimemachine.com':{title:'Snack Time Machine',render(el){
  el.innerHTML=`<div class="site"><h2>Snack Time Machine</h2><div style="margin-top:6px">A little archive of 90s childhood memories. <b>No algorithms.</b> Just nostalgia.</div>
  <nav>${['PHOTOS','MUSIC','GAMES'].map((n,i)=>`<button data-i="${i}">${n}</button>`).join('')}</nav><div class="box sd"></div><div class="sp" style="background:#fff"></div></div>`;
  const sp=el.querySelector('.sp'),sd=el.querySelector('.sd'),bs=el.querySelectorAll('nav button');let cl=null;
  const D=['Old pictures from our childhood.','Original 90s-style tunes. <b>No algorithm!</b>','Snack games for your break. They open in their own window.'];
  const go=i=>{if(cl)cl();cl=null;bs.forEach((b,k)=>b.classList.toggle('on',k===i));sd.innerHTML=D[i];
   if(i===0){sp.style.height='';cl=renderPhotos(sp)}else if(i===1){sp.style.height='';cl=renderMusic(sp)}
   else{sp.style.height='';sp.innerHTML='<div class="folder">'+Object.entries(GAMES).map(([k,[n]])=>`<button class="ico" data-g="${k}">${ICON[k]}<span>${n}</span></button>`).join('')+'</div>';sp.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>openApp(b.dataset.g))}};
  bs.forEach(b=>b.onclick=()=>{click();go(+b.dataset.i)});go(0);return()=>{if(cl)cl()}}},
 'www.snackfacts.net/~kiosk':{title:'Snack Facts Page',render(el,nav){let n=1;try{n=+(localStorage.getItem('stm_facts')||0)+1;localStorage.setItem('stm_facts',n)}catch(e){}
  el.innerHTML=`<div class="geo"><h2>~*~ Snack Facts Page ~*~</h2><div class="mq"><span>Welcome to my snack page!!! Sign my guestbook!!! Best viewed at 800x600 :)</span></div>
  <p style="text-align:center"><span class="uc"><b>UNDER CONSTRUCTION</b></span></p>
  <ul>
   <li>Corona is an Alexandrian chocolate company founded in 1919, the first confectionery and chocolate company in the Egyptian market.</li>
   <li>Bimbo was the 90s colour-changing gum: it turned your tongue green, purple or blue!</li>
   <li>Karate and Julio were potato chip brands that were hugely popular, then slowly disappeared.</li>
   <li>Jelly Cola kept its flavour, but its bags slowly shrank over the years.</li>
   <li>In a nationwide poll in 2010, Egyptians voted for a new Chipsy flavour, and shrimp won.</li>
  </ul>
  <p>Sources: <a href="https://egyptianstreets.com/2020/02/02/the-good-the-bad-and-the-gone-evolution-of-egyptian-childhood-snacks/">Egyptian Streets</a>, <a href="https://www.thisiscairo.com/en?p=19772">This is Cairo</a>, <a href="https://egyptianstreets.com/?p=99918">Egyptian Streets (Chipsy)</a></p>
  <p style="text-align:center">You are visitor number <span class="cnt">${String(n).padStart(6,'0')}</span></p>
  <p style="text-align:center"><a href="#" class="tog">Sign my guestbook</a></p></div>`;
  el.querySelector('.tog').onclick=e=>{e.preventDefault();nav('www.kioskguestbook.com')};return null}},
 'www.kioskguestbook.com':{title:'Kiosk Guestbook',render(el){let ents=[];try{ents=JSON.parse(localStorage.getItem('stm_gb')||'[]')}catch(e){}
  const draw=()=>{el.innerHTML=`<div class="gb"><h2 style="margin:0 0 6px;font:700 26px 'Times New Roman'">Kiosk Guestbook</h2><p>Leave a note about your favourite childhood snack. Notes are saved only in this browser.</p>
   <form><input name="n" placeholder="Your name" maxlength="30" required><input name="s" placeholder="Favourite snack" maxlength="40" required><textarea name="m" placeholder="Your message" maxlength="200" rows="3" required></textarea><button class="bv btn98" style="justify-self:start">Sign guestbook</button></form>
   <div style="margin-top:12px">${ents.length?ents.map(x=>`<div class="e"><b>${esc(x.n)}</b> loves <b>${esc(x.s)}</b><br>${esc(x.m)}<br><small>${esc(x.d)}</small></div>`).join(''):'<p><i>No entries yet. Be the first!</i></p>'}</div></div>`;
   el.querySelector('form').onsubmit=e=>{e.preventDefault();const f=e.target;ents.unshift({n:f.n.value.trim(),s:f.s.value.trim(),m:f.m.value.trim(),d:new Date().toLocaleDateString()});try{localStorage.setItem('stm_gb',JSON.stringify(ents.slice(0,40)))}catch(e){}blip(990,.08);draw()}};draw();return null}}
};

/* ---------- MyTube: 2007-style video page. EMPTY for now: Rahma's own videos go in TUBE later ---------- */
const TUBE=Array.from({length:14},(_,i)=>['s'+(i+1),'Music Video '+(i+1),'rahma90']); /* ['file in songs/','Title','uploader'] */
const TUBE_CSS=`.mt{background:#fff;color:#000;font:12px Arial,Helvetica,sans-serif;min-height:100%;padding:8px 10px 20px;box-sizing:border-box}
.mt a{color:#03c;text-decoration:underline;cursor:pointer}
.mt-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.mt-logo{display:flex;flex-direction:column;flex:0 0 auto}.mt-logo b{font:bold 30px/1 'Arial Black',Arial;letter-spacing:-1px;color:#c0392b;display:flex;align-items:center;gap:5px}
.mt-logo b i{display:inline-block;width:28px;height:21px;margin-top:6px;background:#e8a33a;border:2px solid #7a4a12;border-radius:5px;position:relative;box-sizing:border-box}
.mt-logo b i:before{content:'';position:absolute;left:3px;top:3px;width:15px;height:11px;background:#9fd3e6;border-radius:3px}
.mt-logo b i:after{content:'';position:absolute;left:5px;top:-9px;width:12px;height:8px;border:2px solid #7a4a12;border-bottom:0;border-radius:2px 2px 0 0;transform:skewX(-10deg);box-sizing:border-box}
.mt-logo small{font-size:11px;color:#666;margin:2px 0 0 36px}
.mt-ul{font-size:11px;color:#666;text-align:right}.mt-ul a{margin:0 3px}
.mt-up{margin-top:14px;font-size:13px;font-weight:bold;display:flex;align-items:center;justify-content:flex-end;gap:5px}.mt-up span{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#aaa;color:#fff;font-size:11px}
.mt-nav{display:flex;align-items:flex-end;margin-top:-18px}.mt-tabs{display:flex;gap:6px;margin-left:24%;flex:1}
.mt-tabs span{flex:0 1 130px;text-align:center;padding:6px 4px;background:linear-gradient(#e3eefb,#b9d1ee);border:1px solid #9db8dc;border-bottom:0;color:#036;font-weight:bold;font-size:12px}
.mt-tabs span.on{background:linear-gradient(#fff,#e3e3e3);border-color:#ccc;color:#333;font-weight:normal}
.mt-srch{background:linear-gradient(#eee,#d4d4d4);border-radius:0 0 4px 4px;padding:6px;display:flex;justify-content:center;gap:8px;position:relative}
.mt-srch input{width:42%;border:1px solid #999;font:12px Arial;padding:2px;background:#fff!important;color:#000!important;height:auto}.mt-srch button{font:12px Arial;padding:1px 8px}
.mt-srch em{position:absolute;right:10px;top:6px;font:9px Arial;color:#888;font-style:normal}.mt-srch em b{font:15px Georgia;color:#777;margin-left:3px}
.mt-body{display:flex;gap:18px;margin-top:10px}.mt-main{flex:1 1 0;min-width:0}.mt-side{flex:0 0 42%;min-width:0}
.mt h1{font:bold 15px Arial;margin:0 0 6px}
.mt-pl{background:#000;aspect-ratio:4/3;max-height:340px;width:100%;display:grid;place-items:center}
.mt-spin{width:30px;height:30px;position:relative;animation:mtsp 1s steps(8) infinite}
.mt-spin i{position:absolute;left:12px;top:0;width:6px;height:6px;border-radius:50%;background:#888;transform-origin:3px 15px}
@keyframes mtsp{to{transform:rotate(360deg)}}
.mt-bar{display:flex;align-items:center;gap:5px;background:linear-gradient(#f2f2f2,#bcbcbc);border:1px solid #888;border-top:0;padding:3px 5px;border-radius:0 0 4px 4px}
.mt-bar b{width:20px;height:16px;border:1px solid #777;border-radius:3px;background:linear-gradient(#fafafa,#bbb);font:9px Arial;display:grid;place-items:center;flex:0 0 auto}
.mt-prog{flex:1;height:5px;background:linear-gradient(#444,#888);border-radius:3px;position:relative}.mt-prog:before{content:'';position:absolute;left:-2px;top:-3px;width:10px;height:10px;border-radius:50%;background:#ddd;border:1px solid #666}
.mt-time{background:#000;color:#fff;font:10px monospace;padding:2px 4px;flex:0 0 auto}.mt-time em{color:#f33;font-style:normal}
.mt-vol{width:46px;height:3px;background:#555;flex:0 0 auto}
.mt-act{display:flex;gap:16px;justify-content:center;margin:10px 0 8px;font-size:13px;flex-wrap:wrap}.mt-act a{font-weight:bold}
.mt-rate{display:flex;justify-content:space-around;align-items:flex-start;font-size:14px;color:#444}.mt-rate .st{color:#bbb;font-size:16px}.mt-rate small{display:block;font-size:10px;text-align:center}
.mt-stats{text-align:center;color:#666;font-size:11px;margin-top:6px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.mt h2{font:bold 14px Arial;margin:14px 0 6px}
.mt-vr{display:flex;justify-content:space-between;background:#eee;padding:4px 5px;font-size:11px}.mt-vr b{font-size:12px}
.mt-vrow{display:flex;align-items:center;gap:10px;padding:8px 2px}.mt-vrow .ar{width:16px;height:16px;border-radius:50%;background:#999}.mt-vrow .ar:last-child{margin-left:auto}
.mt-ph{width:80px;height:60px;border:1px solid #ccc;background:#f4f4f4;display:grid;place-items:end center;font-size:9px;color:#999}
.mt-tc{display:flex;justify-content:space-between;align-items:flex-end;margin-top:10px}.mt-tc select{font:10px Arial}
.mt-pg{border:1px solid #ccc;padding:3px 8px;margin-top:4px;font-size:11px;display:flex;justify-content:space-between}
.mt-box{border:1px solid #ccc;background:#f2f2f2;padding:6px}
.mt-from{display:flex;gap:6px;align-items:center;font-size:11px}.mt-av{width:44px;height:36px;background:#d8d8d8;border:1px solid #bbb;flex:0 0 auto}
.mt-sub{margin-left:auto;background:linear-gradient(#ffc76a,#f08a00);color:#fff;border:1px solid #c60;border-radius:3px;font:bold 11px Arial;padding:3px 8px}
.mt-tw{font:bold 14px Arial;margin:8px 0 2px;display:flex;justify-content:space-between;align-items:center}.mt-tw:before{content:'';order:-1;border-left:7px solid #888;border-top:5px solid transparent;border-bottom:5px solid transparent;margin-right:6px}
.mt-tw.dn:before{border-left:5px solid transparent;border-right:5px solid transparent;border-top:7px solid #888;border-bottom:0}.mt-tw span{flex:1}.mt-tw small{font:11px Arial;color:#444}
.mt-emb{display:flex;justify-content:space-between;font-size:11px;margin-top:8px;border-top:1px solid #ddd;padding-top:5px}
.mt-embi{border:1px solid #aaa;background:#fff;font:10px monospace;padding:2px;white-space:nowrap;overflow:hidden;color:#555}
.mt-rel{border:1px solid #ccc;height:230px;overflow:auto}
.mt-it{display:flex;gap:6px;padding:5px;border-bottom:1px solid #e3e3e3;align-items:center}.mt-it .ln{height:8px;background:#e8e8e8;margin:4px 0;border-radius:2px}
.mt-promo{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.mt-promo div{aspect-ratio:4/3;border:1px solid #ccc;background:#f4f4f4}
.mt-promo .pv{aspect-ratio:auto;border:0;background:none;cursor:pointer;font-size:10px;text-align:center;color:#03c;text-decoration:underline}.mt-promo .pv img{width:100%;aspect-ratio:4/3;object-fit:cover;border:1px solid #999;display:block;margin-bottom:2px}
.mt-pl video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;display:block}.mt-pl{position:relative;overflow:hidden}.mt-pl .mt-spin{position:absolute;left:50%;top:50%;margin:-15px}
.mt-it.rv{cursor:pointer}.mt-it.rv:hover{background:#eef4ff}.mt-it.rv img{width:80px;height:60px;object-fit:cover;border:1px solid #999}.mt-it.rv div{font-size:11px;line-height:1.4}.mt-it.rv b{color:#03c;text-decoration:underline;font-size:12px}.mt-it.rv.on{background:#fff7d6}
.mt-bar b{cursor:pointer}.mt-prog{cursor:pointer}.mt-prog i{position:absolute;left:0;top:0;bottom:0;background:#c00;border-radius:3px}
@media (max-width:560px){.mt-body{flex-direction:column}.mt-side{flex:auto}.mt-tabs{margin-left:0}.mt-nav{margin-top:6px}.mt-srch em{display:none}}`;
let tubeCssDone=false;
function renderTube(el){
 if(!tubeCssDone){const st=document.createElement('style');st.textContent=TUBE_CSS;document.head.appendChild(st);tubeCssDone=true}
 const spin='<div class="mt-spin">'+[0,1,2,3,4,5,6,7].map(k=>`<i style="transform:rotate(${k*45}deg);opacity:${.25+k*.1}"></i>`).join('')+'</div>';
 const ph='<div class="mt-it"><div class="mt-ph"></div><div style="flex:1"><div class="ln" style="width:70%"></div><div class="ln" style="width:50%"></div><div class="ln" style="width:40%"></div></div></div>';
 const seed=k=>{let h=2166136261;for(const c of k){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}h^=h>>>13;h=Math.imul(h,2654435761)>>>0;return h^(h>>>16)};
 const views=k=>(seed(k)%400000+3000).toLocaleString('en-US');
 const f2=t=>{t=Math.floor(t||0);return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
 let vid=null,curI=TUBE.length?0:-1;
 const stop=()=>{if(vid){vid.pause();vid.removeAttribute('src');vid.load();vid=null}};
 function draw(play){stop();const v=TUBE[curI],has=!!v;
 el.innerHTML=`<div class="mt">
 <div class="mt-top"><div class="mt-logo"><b><i></i>MyTube</b><small>Rewind Yourself</small></div>
  <div><div class="mt-ul"><a>Sign Up</a> | <a>My Account</a> | <a>History</a> | <a>Help</a> | <a>Log In</a> | <a>Site:</a></div><div class="mt-up"><span>&#8679;</span><a>Upload</a></div></div></div>
 <div class="mt-nav"><div class="mt-tabs">${['Videos','Categories','Channels','Community'].map(t=>`<span class="${t==='Videos'?'on':''}">${t}</span>`).join('')}</div></div>
 <div class="mt-srch"><input aria-label="Search videos"><button class="sb">Search</button><em>powered by <b>NetSurfer</b></em></div>
 <div class="mt-body"><div class="mt-main"><h1>${has?esc(v[1]):'&nbsp;'}</h1>
  <div class="mt-pl">${has?`<video playsinline preload="metadata" src="songs/${v[0]}.mp4"></video>`:spin}</div>
  <div class="mt-bar"><b class="pp">&#9654;</b><b class="rw">|&#9664;</b><div class="mt-prog"><i></i></div><span class="mt-time">00:00 / <em>00:00</em></span><div class="mt-vol"></div><b class="mu">&#128266;</b><b class="fs">&#9634;</b><b>&#9635;</b></div>
  <div class="mt-act"><a>&#9993; Share</a><a style="color:#c00">&#10084;</a><a class="fav">Favorite</a><a>Add to Playlists</a><a>Flag</a></div>
  <div class="mt-rate"><div>Rate: <span class="st"${has?' style="color:#e00"':''}>&#9733;&#9733;&#9733;&#9733;&#9733;</span><small>${has?seed(v[0])%900+40:0} ratings</small></div><div>Views: <b>${has?views(v[0]):0}</b></div></div>
  <div class="mt-stats"><span>Comments: <a>0</a></span><span>Favorited: ${has?seed(v[0])%300+5:0} times</span><span>Honors: <a>0</a></span><span>Links: <a>0</a></span></div>
  <h2>Comments &amp; Responses</h2>
  <div class="mt-vr"><span><b>Video Responses</b> (<a>view all 0 responses</a>)</span><a>Post a Video Response</a></div>
  <div class="mt-vrow"><span class="ar"></span><div class="mt-ph">loading...</div><span class="ar"></span></div>
  <div class="mt-tc"><b style="font-size:13px">Text Comments (0)</b><a>Post a text comment</a></div>
  <div style="font-size:11px;margin-top:4px"><b>Show:</b> <select><option>average (-5 or better)</option></select> <a>Help</a></div>
  <div class="mt-pg"><span><b>Pages:</b> 1</span><a>Next</a></div></div>
 <div class="mt-side"><div class="mt-box"><div class="mt-from"><div class="mt-av"></div><div>From: <a style="font-size:13px">${has?esc(v[2]):''}</a><br>Joined: ${has?'2 years ago':'&nbsp;'}<br>Videos: ${TUBE.length}</div><span class="mt-sub">Subscribe</span></div>
  <div class="mt-tw"><span>About This Video</span></div><div style="font-size:11px">${has?'An old music video from our childhood.':'&nbsp;'}</div>
  <div class="mt-emb"><span>Embed</span><a>customize</a></div><div class="mt-embi">&lt;object width="425" height="355"&gt;&lt;param name="movie" value="http://</div></div>
  <div class="mt-tw"><span>More From: ${has?esc(v[2]):''}</span></div>
  <div class="mt-tw dn"><span>Related Videos</span><small>Display: &#9776; &#9638;</small></div>
  <div class="mt-rel">${TUBE.length?TUBE.map((x,k)=>`<div class="mt-it rv${k===curI?' on':''}" data-i="${k}"><img src="songs/${x[0]}.jpg" alt=""><div><b>${esc(x[1])}</b><br>From: <span style="color:#03c">${esc(x[2])}</span><br>Views: ${views(x[0])}</div></div>`).join(''):ph.repeat(5)}</div>
  <h2>Promoted Videos</h2><div class="mt-promo">${TUBE.length?[1,2,3,4].map(o=>{const k=(curI+o)%TUBE.length,x=TUBE[k];return `<div class="pv" data-i="${k}"><img src="songs/${x[0]}.jpg" alt="">${esc(x[1])}</div>`}).join(''):'<div></div><div></div><div></div><div></div>'}</div></div></div></div>`;
 el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{click();curI=+b.dataset.i;draw(true);el.scrollTop=0});
 const sb=el.querySelector('.sb'),si=el.querySelector('.mt-srch input');const run=()=>{const q=si.value.trim().toLowerCase();const k=TUBE.findIndex(x=>x[1].toLowerCase().includes(q));if(q&&k>=0){curI=k;draw(true)}};sb.onclick=run;si.onkeydown=e=>{if(e.key==='Enter')run()};
 if(!has)return;
 vid=el.querySelector('video');const vv=vid,pp=el.querySelector('.pp'),pr=el.querySelector('.mt-prog'),bar=pr.firstElementChild,tm=el.querySelector('.mt-time');
 vv.ontimeupdate=vv.onloadedmetadata=()=>{bar.style.width=(vv.duration?vv.currentTime/vv.duration*100:0)+'%';tm.innerHTML=f2(vv.currentTime)+' / <em>'+f2(vv.duration)+'</em>'};
 vv.onplay=()=>{pp.innerHTML='&#10074;&#10074;';stopMusic&&stopMusic();try{window.ROOM&&ROOM.duck(true)}catch(e){}};vv.onpause=()=>{pp.innerHTML='&#9654;'};
 vv.onended=()=>{curI=(curI+1)%TUBE.length;draw(true)};
 vv.onclick=pp.onclick=()=>{vv.paused?vv.play().catch(()=>{}):vv.pause()};
 el.querySelector('.rw').onclick=()=>{vv.currentTime=0};
 pr.onclick=e=>{const r=pr.getBoundingClientRect();if(vv.duration)vv.currentTime=(e.clientX-r.left)/r.width*vv.duration};
 const mu=el.querySelector('.mu');mu.onclick=()=>{vv.muted=!vv.muted;mu.innerHTML=vv.muted?'&#128263;':'&#128266;'};
 el.querySelector('.fs').onclick=()=>{const p=el.querySelector('.mt-pl');const r=p.requestFullscreen||p.webkitRequestFullscreen;if(r)r.call(p);else if(vv.webkitEnterFullscreen)vv.webkitEnterFullscreen()};
 el.querySelector('.fav').onclick=e=>{e.target.style.color='#e00';blip(990,.08)};
 el.querySelector('.mt-sub').onclick=e=>{e.target.textContent='Subscribed';blip(990,.08)};
 if(play)vv.play().catch(()=>{})}
 draw(false);return()=>stop()}
function renderBrowser(el){el.innerHTML=`<div class="brw"><div class="bar1"><button class="bv btn98 bk">&larr; Back</button><button class="bv btn98 hm">Home</button><span>Address</span><input aria-label="Address"><button class="bv btn98 go">Go</button></div>
 <div class="links">Links: ${Object.entries(SITES).map(([u,s])=>`<button class="bv btn98" data-u="${u}">${s.title}</button>`).join('')}</div><div class="page"></div></div>`;
 const page=el.querySelector('.page'),inp=el.querySelector('input'),hist=[];let cl=null;
 const go=(u,push=true)=>{u=u.trim().replace(/^https?:\/\//,'').replace(/\/$/,'');if(cl)cl();cl=null;inp.value='http://'+u+'/';if(push)hist.push(u);page.scrollTop=0;
  const s=SITES[u],w=el.closest('.w');if(s){cl=s.render(page,go);if(w)setTitle(w,s.title+' - Net Surfer')}
  else page.innerHTML=`<div style="padding:20px;font:14px Tahoma"><h3>The page cannot be displayed</h3><p>The page you are looking for (${esc(u)}) could not be found. Try one of the links above.</p></div>`};
 el.querySelector('.bk').onclick=()=>{if(hist.length>1){hist.pop();go(hist[hist.length-1],false)}};el.querySelector('.hm').onclick=()=>go('www.mytube.com');
 el.querySelector('.go').onclick=()=>go(inp.value);inp.onkeydown=e=>{if(e.key==='Enter')go(inp.value)};
 el.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>go(b.dataset.u));go('www.mytube.com');return()=>{if(cl)cl()}}

/* ---------- other programs ---------- */
function renderNotepad(el){let t='';try{t=localStorage.getItem('stm_note')}catch(e){}
 if(!t)t='README.TXT\n\nWelcome to SnackStation 95!\n\nThis computer is full of 90s childhood memories.\n\n- Photos: old pictures from our childhood\n- Media Player: 90s-style tunes\n- Net Surfer: visit the snack websites\n- Games: play while you wait for your snack\n\nType your own notes here. They are saved in this browser.';
 el.innerHTML='<textarea class="np" spellcheck="false" aria-label="Notepad"></textarea>';const ta=el.firstChild;ta.value=t;ta.oninput=()=>{try{localStorage.setItem('stm_note',ta.value)}catch(e){}};return null}
function renderPaint(el){const COLS=['#000','#808080','#fff','#c0c0c0','#d8362b','#7a1a12','#ffe14a','#e0a20e','#3cbf4a','#1a6a2a','#2a7de1','#000080','#e66a8f','#8a3fb0','#7a3b1e','#1aa39a'];let col='#000',size=4;
 el.innerHTML=`<div class="paint"><div class="tools"><div class="sw">${COLS.map((c,i)=>`<button style="background:${c}" data-c="${c}" aria-label="Colour ${i+1}"></button>`).join('')}</div>
 ${[2,4,8,14].map(s=>`<button class="bv sz" data-s="${s}" style="width:40px;height:24px;display:grid;place-items:center" aria-label="Brush ${s}"><i style="display:block;width:${s}px;height:${s}px;border-radius:50%;background:#000"></i></button>`).join('')}
 <button class="bv btn98 clr" style="padding:2px 4px">Clear</button></div><div class="cv"><canvas width="640" height="420"></canvas></div></div>`;
 const c=el.querySelector('canvas'),g=c.getContext('2d');let saved=null;try{saved=localStorage.getItem('stm_paint')}catch(e){}
 g.fillStyle='#fff';g.fillRect(0,0,640,420);if(saved){const im=new Image();im.onload=()=>g.drawImage(im,0,0);im.src=saved}
 const sw=el.querySelectorAll('.sw button');sw[0].classList.add('on');sw.forEach(b=>b.onclick=()=>{col=b.dataset.c;sw.forEach(x=>x.classList.toggle('on',x===b))});
 const sz=el.querySelectorAll('.sz');sz[1].classList.add('in');sz.forEach(b=>b.onclick=()=>{size=+b.dataset.s;sz.forEach(x=>x.classList.toggle('in',x===b))});
 const save=()=>{try{localStorage.setItem('stm_paint',c.toDataURL('image/png'))}catch(e){}};
 el.querySelector('.clr').onclick=()=>{g.fillStyle='#fff';g.fillRect(0,0,640,420);save()};
 let dn=false,lx=0,ly=0;const pos=e=>{const r=c.getBoundingClientRect();return[__rx(e,r)*640,__ry(e,r)*420]};
 c.onpointerdown=e=>{dn=true;c.setPointerCapture(e.pointerId);[lx,ly]=pos(e);g.fillStyle=col;g.beginPath();g.arc(lx,ly,size/2,0,7);g.fill()};
 c.onpointermove=e=>{if(!dn)return;const[x,y]=pos(e);g.strokeStyle=col;g.lineWidth=size;g.lineCap='round';g.beginPath();g.moveTo(lx,ly);g.lineTo(x,y);g.stroke();lx=x;ly=y};
 c.onpointerup=c.onpointercancel=()=>{if(dn){dn=false;save()}};return null}
function renderPC(el){el.classList.add('gray');el.innerHTML=`<div style="padding:12px;display:grid;gap:12px">
 <div style="display:flex;gap:12px;align-items:center"><div style="width:64px">${ICON.pc}</div><div><b style="font-size:16px">SnackStation 95</b><br>Snack processor 100 MHz<br>16 MB RAM<br>1.2 GB hard disk</div></div>
 <fieldset style="border:2px groove #fff"><legend>Drives</legend><div class="folder" style="padding:4px">
  <button class="ico" data-a="floppy"><svg viewBox="0 0 32 32"><rect x="5" y="4" width="22" height="24" fill="#333" stroke="#000"/><rect x="10" y="4" width="12" height="8" fill="#ccc"/><rect x="9" y="17" width="14" height="11" fill="#fff"/></svg><span>3½ Floppy (A:)</span></button>
  <button class="ico" data-a="photos"><svg viewBox="0 0 32 32"><rect x="3" y="10" width="26" height="14" fill="#c0c0c0" stroke="#000"/><rect x="6" y="17" width="10" height="3" fill="#3cff4a"/></svg><span>Memories (C:)</span></button>
  <button class="ico" data-a="media"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#ddd" stroke="#000"/><circle cx="16" cy="16" r="3" fill="#fff" stroke="#000"/><path d="M8 10 a10 10 0 0 1 8-4" stroke="#8fd3ff" stroke-width="3" fill="none"/></svg><span>CD-ROM (D:)</span></button>
 </div></fieldset><p class="pmsg" style="margin:0"></p></div>`;
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a==='floppy'){el.querySelector('.pmsg').textContent='A:\\ is not accessible. Please insert a disk into drive A.';blip(200,.3,'sawtooth')}else openApp(b.dataset.a)});return null}
let touchish=false;
function renderFolder(el){el.innerHTML='<div class="folder">'+Object.entries(GAMES).map(([k,[n]])=>`<button class="ico" data-g="${k}">${ICON[k]}<span>${n}</span></button>`).join('')+'</div>';
 el.querySelectorAll('[data-g]').forEach(b=>{b.onclick=()=>{el.querySelectorAll('.ico').forEach(x=>x.classList.toggle('sel',x===b));if(touchish)openApp(b.dataset.g)};b.ondblclick=()=>openApp(b.dataset.g)});return null}

/* ---------- apps & window manager ---------- */
const APPS={
 pc:{t:'Snack PC',i:'pc',w:420,h:340,r:renderPC},
 tv:{t:'Snack TV',i:'tv',w:620,h:400,r:renderTV},
 photos:{t:'Photos',i:'photos',w:560,h:420,r:renderPhotos},
 media:{t:'Media Player',i:'media',w:440,h:430,r:renderMusic},
 net:{t:'Net Surfer',i:'net',w:720,h:480,r:renderBrowser},
 games:{t:'Games',i:'games',w:440,h:240,r:renderFolder},
 notepad:{t:'README.TXT - Notepad',i:'notepad',w:460,h:340,r:renderNotepad},
 paint:{t:'untitled - Paint',i:'paint',w:640,h:470,r:renderPaint},
 trash:{t:'Recycle Bin',i:'trash',w:520,h:380,r:renderTrash},
 snake:{t:'Snack Snake',i:'snake',w:500,h:410,game:1},catch:{t:'Catch the Chips',i:'catch',w:500,h:410,game:1},memory:{t:'Kiosk Memory',i:'memory',w:520,h:430,game:1},breaker:{t:'Wafer Breaker',i:'breaker',w:500,h:410,game:1}
};
const DESK=['pc','photos','media','net','games','notepad','paint','trash'];
const DNAME={pc:'Snack PC',tv:'Snack TV',photos:'Photos',media:'Media Player',net:'Net Surfer',games:'Games',notepad:'README.TXT',paint:'Paint',trash:'Recycle Bin'};
scr.addEventListener('pointerdown',e=>{touchish=e.pointerType!=='mouse'},true);
dsk.innerHTML=DESK.map(k=>`<button class="ico" data-k="${k}">${ICON[APPS[k].i]}<span>${DNAME[k]}</span></button>`).join('');
{const st=document.createElement('div');st.className='sticky';st.setAttribute('aria-hidden','true');st.innerHTML='“The best snacks were the ones we shared after school.” ☺<small>— a note from 1998</small>';scr.appendChild(st)}
dsk.querySelectorAll('.ico').forEach(b=>{b.onclick=e=>{e.stopPropagation();dsk.querySelectorAll('.ico').forEach(x=>x.classList.toggle('sel',x===b));click();if(touchish)openApp(b.dataset.k)};b.ondblclick=()=>openApp(b.dataset.k)});
dsk.onclick=()=>dsk.querySelectorAll('.ico').forEach(x=>x.classList.remove('sel'));

const W=[];let zTop=10,offs=0;
function setTitle(w,t){w.querySelector('.wt span').textContent=t;const o=W.find(x=>x.el===w);if(o)o.tb.textContent=t}
function focus(o){W.forEach(x=>{x.el.classList.toggle('act',x===o);x.tb.classList.toggle('in',x===o&&!x.min)});o.el.style.zIndex=++zTop;keys.cb=o.game?o.game.cb:null}
openApp=function(k){const ap=APPS[k];startm.classList.add('hide');$('startb').classList.remove('in');let o=W.find(x=>x.k===k);if(o){o.min=false;o.el.style.display='';focus(o);return}
 if(ap.game)W.filter(x=>APPS[x.k].game).forEach(closeWin);
 const el=document.createElement('div');el.className='w bv';const sw=scr.clientWidth,sh=scr.clientHeight-34;
 const ww=Math.min(ap.w,sw-10),hh=Math.min(ap.h,sh-10);offs=(offs+1)%6;
 el.style.cssText=`left:${Math.max(4,Math.min(sw-ww-4,100+offs*24))}px;top:${Math.max(4,Math.min(sh-hh-4,12+offs*22))}px;width:${ww}px;height:${hh}px`;
 el.innerHTML=`<div class="wt">${ICON[ap.i]}<span>${esc(ap.t)}</span><button class="bv mi" aria-label="Minimize">_</button><button class="bv mx" aria-label="Maximize">□</button><button class="bv cx" aria-label="Close">×</button></div><div class="wb"></div><div class="grip"></div>`;
 if(small())el.classList.add('max');wins.appendChild(el);
 const tb=document.createElement('button');tb.className='bv';tb.textContent=ap.t;tasks.appendChild(tb);
 o={k,el,tb,min:false,cl:null,game:null};W.push(o);
 const body=el.querySelector('.wb');if(ap.game)o.game=renderGame(body,k);else o.cl=ap.r(body);
 el.addEventListener('pointerdown',()=>focus(o));
 tb.onclick=()=>{if(o.min||!el.classList.contains('act')){o.min=false;el.style.display='';focus(o)}else{o.min=true;el.style.display='none';tb.classList.remove('in')}};
 el.querySelector('.mi').onclick=e=>{e.stopPropagation();o.min=true;el.style.display='none';tb.classList.remove('in')};
 el.querySelector('.mx').onclick=()=>el.classList.toggle('max');el.querySelector('.wt').ondblclick=()=>el.classList.toggle('max');
 el.querySelector('.cx').onclick=e=>{e.stopPropagation();closeWin(o);blip(300,.05)};
 const bar=el.querySelector('.wt');bar.onpointerdown=e=>{if(e.target.closest('button')||el.classList.contains('max'))return;bar.setPointerCapture(e.pointerId);const sx=__vx(e)-el.offsetLeft,sy=__vy(e)-el.offsetTop;
  bar.onpointermove=m=>{el.style.left=Math.max(-el.offsetWidth+60,Math.min(scr.clientWidth-60,m.clientX-sx))+'px';el.style.top=Math.max(0,Math.min(scr.clientHeight-60,m.clientY-sy))+'px'};
  bar.onpointerup=()=>{bar.onpointermove=null}};
 const gr=el.querySelector('.grip');gr.onpointerdown=e=>{gr.setPointerCapture(e.pointerId);const sx=__vx(e),sy=__vy(e),w0=el.offsetWidth,h0=el.offsetHeight;
  gr.onpointermove=m=>{el.style.width=Math.max(240,w0+m.clientX-sx)+'px';el.style.height=Math.max(150,h0+m.clientY-sy)+'px'};gr.onpointerup=()=>{gr.onpointermove=null}};
 focus(o);click()};
function closeWin(o){if(o.cl)o.cl();if(o.game)o.game.stop();o.el.remove();o.tb.remove();W.splice(W.indexOf(o),1);if(o.game&&keys.cb===o.game.cb)keys.cb=null;const t=W[W.length-1];if(t)focus(t)}

/* start menu */
startm.innerHTML=`<div class="side"><b>Snack</b>Station 95</div><ul>${['net','media','photos','games','paint','notepad','pc'].map(k=>`<li><button data-k="${k}">${ICON[APPS[k].i]}${DNAME[k]}</button></li>`).join('')}<li><hr></li><li><button data-x="help">${ICON.help}Help</button></li><li><button data-x="off">${ICON.off}Shut Down...</button></li></ul>`;
startm.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>openApp(b.dataset.k));
startm.querySelector('[data-x=off]').onclick=()=>close();
startm.querySelector('[data-x=help]').onclick=()=>openApp('notepad');
$('startb').onclick=e=>{e.stopPropagation();startm.classList.toggle('hide');$('startb').classList.toggle('in',!startm.classList.contains('hide'));click()};
scr.addEventListener('pointerdown',e=>{if(!e.target.closest('#startm,#startb')){startm.classList.add('hide');$('startb').classList.remove('in')}});
const tick=()=>{$('clock').textContent=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})};tick();setInterval(tick,15000);

/* ---------- keyboard + mouse under the monitor ---------- */
const KR=[['Esc','1','2','3','4','5','6','7','8','9','0','-','=',['Backspace','Bksp','w2']],[['Tab','Tab','w15'],'Q','W','E','R','T','Y','U','I','O','P','[',']'],[['CapsLock','Caps','w2'],'A','S','D','F','G','H','J','K','L',';',"'",['Enter','Enter','w2']],[['Shift','Shift','w2'],'Z','X','C','V','B','N','M',',','.','/',['Shift','Shift','w2']],[['Control','Ctrl','w15'],['Alt','Alt','w15'],[' ','','w6'],['ArrowLeft','◀'],['ArrowUp','▲'],['ArrowDown','▼'],['ArrowRight','▶']]];
$('kbd').innerHTML=KR.map(r=>`<div class="kr">${r.map(k=>{const[id,lab,cl]=Array.isArray(k)?k:[k==='Esc'?'Escape':k.toLowerCase(),k,''];return `<button class="kk ${cl||''}" data-k="${esc(id)}" tabindex="-1">${esc(lab)}</button>`}).join('')}</div>`).join('');
const press=k=>{const id=k.length===1?k.toLowerCase():k;$('kbd').querySelectorAll('.kk').forEach(b=>{if(b.dataset.k===id){b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),120)}})};
$('kbd').querySelectorAll('.kk').forEach(b=>b.onpointerdown=e=>{e.preventDefault();const k=b.dataset.k;press(k);click();if(k.startsWith('Arrow')||k===' ')keys.down(k)});
const mouse=$('mouse');
addEventListener('pointermove',e=>{if(!open)return;const dx=(__vx(e)/innerWidth-.5)*14,dy=(__vy(e)/innerHeight-.5)*8;mouse.style.transform=`translate(${dx}px,${dy}px) rotate(${dx*.4}deg)`});
addEventListener('pointerdown',()=>{if(!open)return;mouse.classList.add('dn');$('mbl').setAttribute('fill','rgba(0,0,0,.12)')});
addEventListener('pointerup',()=>{mouse.classList.remove('dn');$('mbl').setAttribute('fill','transparent')});
addEventListener('keydown',e=>{if(!open)return;press(e.key);
 if(e.key==='Escape'){if(!startm.classList.contains('hide')){startm.classList.add('hide');return}close();return}
 if(e.target.closest&&e.target.closest('input,textarea'))return;
 if(keys.cb&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key)){e.preventDefault();keys.h[e.key]=1;keys.cb(e.key)}});
addEventListener('keyup',e=>{keys.h[e.key]=0});

/* ---------- power on / off ---------- */
let bootT;
function chime(){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>blip(f,.5,'triangle',.12),i*180))}
let inRoom=null,rectRaf=0;const rig=wrap.querySelector('.rig');
function placeRig(){if(!inRoom||!open)return;const [x,y,w,h]=inRoom();const VW=Math.max(w,560),k=w/VW,R=rig.style;R.setProperty('left',x+'px','important');R.setProperty('top',y+'px','important');R.setProperty('width',VW+'px','important');R.setProperty('height',(h/k)+'px','important');R.setProperty('transform',k<1?`scale(${k})`:'none','important');R.setProperty('transform-origin','0 0','important');rectRaf=requestAnimationFrame(placeRig)}
function openPC(o){if(open)return;open=true;inRoom=o&&o.inRoom?o.rect:null;wrap.classList.toggle('inroom',!!inRoom);const px=$('pcx'),mon=wrap.querySelector('.mon');if(inRoom){wrap.appendChild(px);wrap.classList.remove('rot');cancelAnimationFrame(rectRaf);placeRig()}else{if(px.parentNode!==mon)mon.appendChild(px);rig.style.cssText='';__fitRot()}wrap.classList.remove('hide');window.ROOM&&window.ROOM.duck(true);
 const bt=$('boot');bt.classList.remove('hide','run');void bt.offsetWidth;bt.classList.add('run');chime();$('pcx').focus();
 clearTimeout(bootT);bootT=setTimeout(()=>{bt.classList.add('hide');bt.classList.remove('run')},2500)}
function close(){if(!open)return;open=false;clearTimeout(bootT);$('boot').classList.add('hide');[...W].forEach(closeWin);stopMusic();startm.classList.add('hide');wrap.classList.add('hide');cancelAnimationFrame(rectRaf);const wasRoom=!!inRoom;inRoom=null;wrap.classList.remove('inroom');rig.style.cssText='';window.ROOM&&window.ROOM.duck(false);if(wasRoom&&window.ROOM&&ROOM.pcClosed)ROOM.pcClosed();blip(300,.15,'triangle')}
$('pcx').onclick=close;wrap.addEventListener('click',e=>{if(e.target===wrap)close()});
addEventListener('resize',()=>{if(open&&small())W.forEach(o=>o.el.classList.add('max'))});
window.PC={open:openPC,close,isOpen:()=>open};
})();
