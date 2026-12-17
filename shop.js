/* The 90s - door, neon door transition, PS1-style 3D supermarket */
(function(){
const fl=document.createElement('link');fl.rel='stylesheet';
fl.href='https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap';document.head.appendChild(fl);

const css=document.createElement('style');css.textContent=`
#shopX{position:fixed;inset:0;z-index:100000;display:none;background:#000;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
#shopX.on{display:block}
#shopX canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#shopX #trc{pointer-events:none}
#shopX #glc{opacity:0;transition:opacity .6s;cursor:grab}
#shopX.inside #glc{opacity:1}
#shopX .sb{position:absolute;z-index:3;min-height:48px;min-width:48px;border:3px solid #1b1730;background:#efeaff;color:#1b1730;font:16px/1 'Press Start 2P',monospace;cursor:pointer;box-shadow:4px 4px 0 #1b1730;padding:0 12px;opacity:0;pointer-events:none;transition:opacity .4s}
#shopX.inside .sb{opacity:1;pointer-events:auto}
#shopX.picking .walk{opacity:0!important;pointer-events:none!important}
#shopX .sb:focus-visible,#pickBox button:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}
#shopX .sb:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #1b1730}
#shopBack{top:max(14px,env(safe-area-inset-top));left:14px;font-size:11px!important}
#shopF{bottom:calc(max(18px,env(safe-area-inset-bottom)) + 58px);right:18px}
#shopB{bottom:max(18px,env(safe-area-inset-bottom));right:18px}
.ps1{font-family:'Times New Roman',Times,serif;font-weight:700;color:#f4f4f4;letter-spacing:.02em;
 text-shadow:3px 3px 0 #111,-1px -1px 0 #333,2px 0 0 #222;-webkit-font-smoothing:none;font-smooth:never}
.ps1 em{font-style:normal;color:#25d24a}
#shopSub{position:absolute;z-index:3;left:5vw;right:5vw;bottom:max(130px,calc(env(safe-area-inset-bottom) + 128px));font-size:clamp(22px,3.4vw,40px);line-height:1.15;pointer-events:none;opacity:0;transition:opacity .3s}
#shopSub.show{opacity:1}
#pickBox{position:absolute;z-index:4;left:5vw;right:5vw;bottom:max(36px,calc(env(safe-area-inset-bottom) + 28px));display:none}
#shopX.picking #pickBox{display:block}
#pickOpts{display:flex;flex-direction:column;align-items:flex-start;gap:2px;margin-bottom:clamp(18px,4vh,40px)}
#pickBox button{all:unset;cursor:pointer;min-height:44px;display:flex;align-items:center;padding:0 10px 0 4px;font-size:clamp(28px,4.4vw,48px)}
#pickBox button[aria-selected=true]{color:#e3242b}
#pickText{font-size:clamp(24px,3.8vw,44px);line-height:1.12}
#shopList{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
#shopLoad{position:absolute;inset:0;display:none;place-items:center;color:#cfc8ea;font:12px 'Press Start 2P',monospace}
@media (prefers-reduced-motion:reduce){#shopX #glc,#shopSub,#shopX .sb{transition:none}}
`;document.head.appendChild(css);

const root=document.createElement('div');root.id='shopX';root.setAttribute('role','dialog');root.setAttribute('aria-label','The old snack supermarket');
root.innerHTML=`<canvas id="glc" aria-label="A 3D supermarket with shelves full of old Egyptian snacks"></canvas><canvas id="trc" aria-hidden="true"></canvas>
<button class="sb" id="shopBack">\u25C0 ROOM</button>
<button class="sb walk" id="shopF" aria-label="Walk forward">\u25B2</button><button class="sb walk" id="shopB" aria-label="Walk back">\u25BC</button>
<div id="shopSub" class="ps1" aria-live="polite"></div>
<div id="pickBox" class="ps1"><div id="pickOpts" role="listbox" aria-label="Choose"><button id="optY" role="option" aria-selected="true">Yes</button><button id="optN" role="option" aria-selected="false">No</button></div><div id="pickText" aria-live="polite"></div></div>
<div id="shopList" role="list" aria-label="Snacks on the shelves"></div>`;
document.body.appendChild(root);
const trc=root.querySelector('#trc'),tg=trc.getContext('2d'),glc=root.querySelector('#glc'),sub=root.querySelector('#shopSub');
function px(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x|0,y|0,w,h)}
function size2d(){const W=innerWidth,H=innerHeight,dpr=Math.min(2,devicePixelRatio||1);trc.width=W*dpr;trc.height=H*dpr}

/* snacks: facts from Rahma's research list */
const SN=[
 ['Corona','bar','#5a2e17','#e8c26a','still here','Alexandrian chocolate, made since 1919.'],
 ['Chipsy','bag','#f2c12e','#d8362b','changed','Shrimp flavour won the 2010 flavour vote.'],
 ['Karate','bag','#2f6fb5','#f2c12e','gone','Loved potato chips that disappeared.'],
 ['Freska','bar','#2a9a62','#f6e27a','',"Its old ad is still playing on the TV in the 90s Room."],
 ['Julio','bag','#c2412f','#fff1d6','gone','Another chip brand that faded away.'],
 ['Bimbo','jar','#d64fa0','#7be3ff','',"The 90s colour-changing gum."],
 ['Jelly Cola','pbag','#f2b51e','#5b2d1a','changed','Same taste, smaller bags.',{"f": "snacks/jellycola.jpg", "ar": 0.811, "mode": "pbag", "ph": ["a bag of", "eat"]}],
 ['Borio','roll','#23232e','#e9e4dc','still here','A popular Egyptian biscuit.'],
 ['Juhayna Mix','box','#e66a8f','#ffffff','still here','Milk drinks, from strawberry to chocolate.'],
 ['Pepsi','bottle','#1d4fb8','#e0332b','',"Its 90s ad with Karim Abdelaziz is on the TV in the room."],
 ["Zahra",'pbag','#7cc242','#d8362b','',"Chips with chili and lemon flavour.",{"f": "snacks/zahra.jpg", "ar": 0.955, "mode": "pbag", "ph": ["a bag of", "eat"]}],
 ["Kalbaz",'pbag','#2a3a8f','#d8362b','',"Cheese flavour snacks.",{"f": "snacks/kalbaz.jpg", "ar": 0.965, "mode": "pbag", "ph": ["a bag of", "eat"]}],
 ["Forkoh Loz",'pbag','#f2c12e','#2a6fd8','',"Cheese flavour snacks.",{"f": "snacks/forkoh.jpg", "ar": 0.822, "mode": "pbag", "ph": ["a bag of", "eat"]}],
 ["Yes",'pcut','#2a3a8f','#ffffff','',"Juice in the twisty bottle.",{"f": "snacks/yes.png", "ar": 0.959, "mode": "pcut", "shape": "bottle3d", "ph": ["a bottle of", "drink"]}],
 ["Crunch Chips",'pbag','#1d3f9e','#d8362b','',"Chocolate chips snack.",{"f": "snacks/crunch.jpg", "ar": 0.539, "mode": "pbag", "ph": ["a bag of", "eat"]}],
 ["Pops",'pcut','#d8362b','#f2c12e','',"Vanilla crunchies coated in chocolate.",{"f": "snacks/pops.png", "ar": 0.878, "mode": "pcut", "shape": "tub", "ph": ["a tub of", "eat"]}],
 ["Top Bel's",'pcut','#f2c12e','#5a2e17','',"Chocolate-covered marshmallow.",{"f": "snacks/topbels.png", "ar": 1.46, "mode": "pcut", "shape": "box3d", "ph": ["a box of", "eat"]}],
 ["Candy cigarettes",'pcut','#e8c26a','#ffffff','',"Pretend cigarettes made of candy and gum.",{"f": "snacks/candycig.png", "ar": 0.589, "mode": "pcut", "shape": "cigbox", "ph": ["a box of", "eat"]}],
 ["Gumball strip",'pbag','#d8362b','#ffffff','',"Gumballs in a long strip.",{"f": "snacks/gumball.jpg", "ar": 0.562, "mode": "pbag", "ph": ["a strip of", "chew"]}],
 ["Inaco jelly",'pbox','#e85a8a','#f2c12e','',"Little fruit jelly cups.",{"f": "snacks/inaco.jpg", "ar": 0.75, "mode": "pbox", "ph": ["a pack of", "eat"]}],
 ["Choco dip",'pbox','#f4f0e6','#5a2e17','',"Biscuit sticks with chocolate dip.",{"f": "snacks/chocodip.jpg", "ar": 1.24, "mode": "pbox", "shape": "cup", "ph": ["a cup of", "eat"]}],
 ["Twinkies",'pbag','#ffffff','#d8362b','',"Sponge cake with creamy filling.",{"f": "snacks/twinkies.jpg", "ar": 0.473, "mode": "pbag", "ph": ["a pack of", "eat"]}],
 ["Cono",'pbag','#f29a1a','#3a2a1a','',"Cheese flavour snacks.",{"f": "snacks/cono.jpg", "ar": 0.842, "mode": "pbag", "ph": ["a bag of", "eat"]}],
 ["HoHos",'pbag','#ffffff','#d8362b','',"Swiss roll cake with jam.",{"f": "snacks/hohos.jpg", "ar": 1.829, "mode": "pbag", "ph": ["a pack of", "eat"]}],
 ["Chicka",'pbag','#d8362b','#f2c12e','',"Ketchup flavour snacks.",{"f": "snacks/chicka.jpg", "ar": 0.766, "mode": "pbag", "ph": ["a bag of", "eat"]}],
 ["CC Stick",'pbag','#ffffff','#d8362b','',"Strawberry candy sticks.",{"f": "snacks/ccstick.jpg", "ar": 0.625, "mode": "pbag", "ph": ["a pack of", "eat"]}],
 ["Jelly cups",'pbox','#e8c26a','#d8362b','',"Jelly cups from the big jar.",{"f": "snacks/jellyjar.jpg", "ar": 1.0, "mode": "pbox", "shape": "jar", "ph": ["a jar of", "eat"]}]
];
const phr=i=>(SN[i][6]&&SN[i][6].ph)||PHRASE[SN[i][1]];
const PHRASE={bag:['a bag of','eat'],bar:['a bar of','eat'],jar:['a jar of','chew'],roll:['a pack of','eat'],box:['a carton of','drink'],bottle:['a bottle of','drink']};
/* ---------- sound ---------- */
let ac=null,hum=null;
function A(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();return ac}catch(e){return null}}
function creak(at){const a=A();if(!a)return;const o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();
 o.type='sawtooth';o.frequency.setValueAtTime(70,at);o.frequency.linearRampToValueAtTime(115,at+.6);l.frequency.value=23;lg.gain.value=18;l.connect(lg).connect(o.frequency);
 f.type='bandpass';f.frequency.value=900;f.Q.value=6;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.09,at+.08);g.gain.exponentialRampToValueAtTime(.0001,at+.65);
 o.connect(f).connect(g).connect(a.destination);o.start(at);l.start(at);o.stop(at+.7);l.stop(at+.7)}
function toktok(at,d){const a=A();if(!a)return;const o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),l=a.createOscillator(),lg=a.createGain();
 o.type='sawtooth';o.frequency.setValueAtTime(48,at);o.frequency.linearRampToValueAtTime(70,at+d);f.type='lowpass';f.frequency.value=380;
 l.frequency.value=13;lg.gain.value=.05;l.connect(lg).connect(g.gain);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.07,at+.3);g.gain.setValueAtTime(.07,at+d-.6);g.gain.exponentialRampToValueAtTime(.0001,at+d);
 o.connect(f).connect(g).connect(a.destination);o.start(at);l.start(at);o.stop(at+d+.05);l.stop(at+d+.05)}
function whoosh(at,d){const a=A();if(!a)return;const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);
 const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(300,at);f.frequency.exponentialRampToValueAtTime(4000,at+d);g.gain.value=.22;s.connect(f).connect(g).connect(a.destination);s.start(at)}
function ding(){const a=A();if(!a)return;[784,1046].forEach((fr,i)=>{const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=fr;const at=a.currentTime+i*.09;g.gain.setValueAtTime(.04,at);g.gain.exponentialRampToValueAtTime(.0001,at+.15);o.connect(g).connect(a.destination);o.start(at);o.stop(at+.2)})}
function startHum(){const a=A();if(!a||hum)return;const o=a.createOscillator(),g=a.createGain();o.frequency.value=120;g.gain.value=.012;o.connect(g).connect(a.destination);o.start();hum={o,g}}
function stopHum(){if(hum){try{hum.o.stop()}catch(e){}hum=null}}

/* ---------- neon door transition ---------- */
const noise=document.createElement('canvas');noise.width=noise.height=256;
(()=>{const c=noise.getContext('2d');px(c,0,0,256,256,'#050008');for(let i=0;i<5200;i++){const r=Math.random();c.fillStyle=r<.6?'#3b1a8f':r<.9?'#6a2cff':'#9a6bff';c.fillRect(Math.random()*256|0,Math.random()*256|0,1+(Math.random()*2|0),1)}})();
const GREEN='#3dffa8',PURP='#6a2cff',CY='#5ef2ff';
function doorPanels(c,x,y,w,h,col,lw){c.strokeStyle=col;c.lineWidth=lw;
 const pw=w*.3,gx=w*.13;[[.06,.3],[.4,.3],[.74,.2]].forEach(([fy,fh])=>{c.strokeRect(x+gx,y+h*fy,pw,h*fh);c.strokeRect(x+w-gx-pw,y+h*fy,pw,h*fh)})}
function drawDoorFrame(c,u,depth){
 const fw=.5*u,fh=.86*u;
 // frame
 c.fillStyle='#000';c.fillRect(-fw/2,-fh/2,fw,fh);
 c.strokeStyle=PURP;c.lineWidth=.045*u;c.strokeRect(-fw/2,-fh/2,fw,fh);
 c.strokeStyle='#9a6bff';c.lineWidth=.008*u;c.strokeRect(-fw/2-.03*u,-fh/2-.03*u,fw+.06*u,fh+.06*u);
 if(depth>0){ // next, smaller door inside (closed, purple)
  c.save();c.scale(.42,.42);
  c.fillStyle='#1a0838';c.fillRect(-fw/2,-fh/2,fw,fh);
  c.fillStyle=PURP;c.fillRect(-fw/2+.03*u,-fh/2+.03*u,fw-.06*u,fh-.06*u);
  doorPanels(c,-fw/2+.03*u,-fh/2+.03*u,fw-.06*u,fh-.06*u,CY,.012*u);
  c.fillStyle=CY;c.fillRect(fw/2-.1*u,0,.03*u,.03*u);
  c.strokeStyle='#9a6bff';c.lineWidth=.04*u;c.strokeRect(-fw/2,-fh/2,fw,fh);
  c.restore();
 }
}
function drawLeaf(c,u,a){ // green leaf, hinged on the left, swinging towards the viewer
 const fw=.5*u,fh=.86*u,hx=-fw/2,s=Math.sin(a),co=Math.cos(a);
 const ex=hx+fw*co-0.9*u*s, ey=fh/2*(1+0.9*s);
 c.fillStyle=GREEN;c.beginPath();c.moveTo(hx,-fh/2);c.lineTo(ex,-ey);c.lineTo(ex,ey);c.lineTo(hx,fh/2);c.closePath();c.fill();
 c.strokeStyle='#0b6a4a';c.lineWidth=.01*u;
 [.12,.45,.78].forEach(f=>{const y1=-fh/2+(-ey+fh/2)*0+(fh)*f*0;});
 // panel lines interpolated across the quad
 const P=(fx,fy)=>{const xt=hx+(ex-hx)*fx,ht=fh/2+(ey-fh/2)*fx;return [xt,-ht+2*ht*fy]};
 c.strokeStyle='#18b97a';c.lineWidth=Math.max(1,.012*u);
 [[.14,.06,.3],[.14,.4,.3],[.14,.74,.2],[.56,.06,.3],[.56,.4,.3],[.56,.74,.2]].forEach(([fx,fy,fh2])=>{
  const p1=P(fx,fy),p2=P(fx+.3,fy),p3=P(fx+.3,fy+fh2),p4=P(fx,fy+fh2);c.beginPath();c.moveTo(...p1);c.lineTo(...p2);c.lineTo(...p3);c.lineTo(...p4);c.closePath();c.stroke()});
 c.fillStyle=PURP;const k=P(.86,.5);c.fillRect(k[0],k[1],.02*u,.02*u);
}

/* ---------- tuk-tuk ride transition (comic style): pink pixel clouds, then a neon hexagon tunnel ---------- */
const TT={dur:5.0,lo:null,lg:null,img:null};
const vn=(()=>{const P=new Uint8Array(512);for(let i=0;i<256;i++)P[i]=i;for(let i=255;i>0;i--){const j=(Math.random()*(i+1))|0;[P[i],P[j]]=[P[j],P[i]]}for(let i=0;i<256;i++)P[i+256]=P[i];
 const f=t=>t*t*(3-2*t);return (x,y)=>{const X=Math.floor(x)&255,Y=Math.floor(y)&255,xf=x-Math.floor(x),yf=y-Math.floor(y);
 const a=P[P[X]+Y]/255,b=P[P[X+1]+Y]/255,c=P[P[X]+Y+1]/255,d=P[P[X+1]+Y+1]/255,u=f(xf),v=f(yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}})();
const CLOUD=[[8,2,14],[42,10,58],[110,20,110],[194,24,122],[255,79,168],[255,150,200],[217,160,255]];
function cloudCol(v){v=Math.max(0,Math.min(.999,v))*(CLOUD.length-1);const i=Math.floor(v),f=v-i,a=CLOUD[i],b=CLOUD[Math.min(CLOUD.length-1,i+1)];
 // posterize for the comic/pixel look
 return f<.5?a:b}
function drawClouds(c,W,H,t){
 const lw=Math.max(48,Math.round(96*W/Math.max(W,H))),lh=Math.max(48,Math.round(96*H/Math.max(W,H)));
 if(!TT.lo||TT.lo.width!==lw||TT.lo.height!==lh){TT.lo=document.createElement('canvas');TT.lo.width=lw;TT.lo.height=lh;TT.lg=TT.lo.getContext('2d');TT.img=TT.lg.createImageData(lw,lh)}
 const d=TT.img.data,cx=lw/2,cy=lh*.46;
 for(let y=0;y<lh;y++)for(let x=0;x<lw;x++){const dx=(x-cx)/lw,dy=(y-cy)/lw,r=Math.hypot(dx,dy)+.0001,an=Math.atan2(dy,dx);
  const z=Math.log(r)*2.2+t*2.6; // flying forward through the clouds
  let v=vn(an*2.4+9,z*1.3)*.62+vn(an*5.1+3,z*2.7)*.38;
  v=v*1.25-.18+Math.min(.25,r*.6);
  const col=cloudCol(v),i=(y*lw+x)*4;d[i]=col[0];d[i+1]=col[1];d[i+2]=col[2];d[i+3]=255}
 TT.lg.putImageData(TT.img,0,0);c.imageSmoothingEnabled=false;c.drawImage(TT.lo,0,0,W,H);c.imageSmoothingEnabled=true;
 // a few bright "planets" and sparkles drifting past
 for(let k=0;k<5;k++){const ph=((t*.55+k/5)%1),a=k*2.4+1,rr=Math.pow(ph,2.2)*Math.max(W,H)*.75,x=W/2+Math.cos(a)*rr,y=H*.46+Math.sin(a)*rr*.7,sz=(6+ph*60)*Math.min(W,H)/700;
  c.fillStyle=k%2?'#ff7ad0':'#c9a0ff';c.globalAlpha=.85;c.beginPath();c.arc(x,y,sz,0,7);c.fill();c.globalAlpha=1}
}
const HEXC=[['#3a0606','#ff2a12','#ff7a1a'],['#ff7a1a','#ff3d6e','#ffd21a'],['#ffd21a','#ff2bd6','#ffe84a']];
function hexPath(c,x,y,r){c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}c.closePath()}
function drawTunnel(c,W,H,t,dir){ // t 0..1 through the tunnel
 const cx=W/2,cy=H*.46,R=Math.hypot(W,H)*.6,u=Math.min(W,H);
 c.fillStyle='#050003';c.fillRect(0,0,W,H);
 const stage=t<.45?0:t<.78?1:2,pal=HEXC[stage];
 const speed=dir*t*7;
 for(let i=14;i>=0;i--){const k=i-((speed%1)+1)%1;const r=u*.05*Math.pow(1.38,k)*(1+t*1.6);if(r>R*2.4||r<1)continue;
  const ring=(i+Math.floor(speed))%3;c.lineWidth=Math.max(2,r*.22);c.strokeStyle=ring===0?pal[1]:ring===1?pal[2]:pal[0];
  c.shadowColor=pal[2];c.shadowBlur=u*.04;hexPath(c,cx,cy,r);c.stroke()}
 c.shadowBlur=0;
 // the far end glows, and in the last part the light fills everything
 const g=c.createRadialGradient(cx,cy,0,cx,cy,u*.12*(1+t*3));g.addColorStop(0,stage===2?'#fff6c8':'#1a0204');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 if(stage===2){const f=(t-.78)/.22;c.fillStyle=`rgba(255,${Math.round(60+f*170)},${Math.round(200-f*120)},${f*f*.85})`;c.fillRect(0,0,W,H)}
}
function ink(c,lw){c.lineJoin='round';c.lineCap='round';c.strokeStyle='#0a0508';c.lineWidth=lw}
function drawCab(c,W,H,t,u){
 const bob=Math.sin(t*19)*u*.004+Math.sin(t*7.3)*u*.003,cx=W/2;
 const tall=H>W*1.2,ww=Math.min(W*.86,u*1.02),wh=Math.min(ww*.44,H*.3),wy0=H*(tall?.4:.3)+bob,wy1=wy0+wh,wl=cx-ww/2,wr=cx+ww/2;
 const fw=u*.06,ol=wl-fw,orr=wr+fw,ot=wy0-fw,ob=wy1+fw*.8;
 // dark canopy roof (curved bottom edge) with warm light patches and halftone dots
 c.fillStyle='#1b1212';c.beginPath();c.moveTo(-10,-10);c.lineTo(W+10,-10);c.lineTo(W+10,ot+u*.02);c.quadraticCurveTo(cx,ot-u*.22,-10,ot+u*.02);c.closePath();c.fill();
 c.save();c.clip();c.globalAlpha=.55;c.fillStyle='#e8a43a';[[.12,.1,.2],[.5,.05,.14],[.88,.12,.2]].forEach(([fx,fy,r])=>{c.beginPath();c.ellipse(W*fx,(ot)*fy*2.2+bob,u*r,u*r*.16,-.18,0,7);c.fill()});c.globalAlpha=1;
 c.fillStyle='rgba(0,0,0,.4)';const st=Math.max(4,u*.012);for(let y=0;y<ot;y+=st)for(let x=((y/st)|0)%2*st/2;x<W;x+=st)c.fillRect(x,y+bob,st*.3,st*.3);c.restore();
 ink(c,u*.008);c.beginPath();c.moveTo(-10,ot+u*.02);c.quadraticCurveTo(cx,ot-u*.22,W+10,ot+u*.02);c.stroke();
 // the two slanted side bars of the cab going down to the floor
 const bw=u*.035;[[ol+fw*.3,ob,ol-u*.32,H+10],[orr-fw*.3,ob,orr+u*.32,H+10]].forEach(([x1,y1,x2,y2])=>{
  c.fillStyle='#f2b51c';c.beginPath();c.moveTo(x1-bw,y1-u*.1);c.lineTo(x1+bw,y1-u*.1);c.lineTo(x2+bw,y2);c.lineTo(x2-bw,y2);c.closePath();c.fill();ink(c,u*.007);c.stroke();
  c.strokeStyle='#5ef2ff';c.lineWidth=u*.004;c.beginPath();c.moveTo(x1+(x2>x1?bw:-bw)*.7,y1);c.lineTo(x2+(x2>x1?bw:-bw)*.7,y2);c.stroke()});
 // dashboard + inside of the cab between the side bars
 c.fillStyle='#140d10';c.beginPath();c.moveTo(ol+fw*.3,ob-u*.02);c.lineTo(orr-fw*.3,ob-u*.02);c.lineTo(orr+u*.32,H+10);c.lineTo(ol-u*.32,H+10);c.closePath();c.fill();
 c.fillStyle='#2a1c22';c.beginPath();c.moveTo(ol+fw*.6,ob);c.lineTo(orr-fw*.6,ob);c.lineTo(orr-fw*.4,ob+u*.05);c.lineTo(ol+fw*.4,ob+u*.05);c.closePath();c.fill();
 // yellow windscreen frame (with the glass as a hole), black ink and a cyan neon edge
 c.fillStyle='#f2b51c';c.beginPath();c.roundRect(ol,ot,orr-ol,ob-ot,u*.09);c.roundRect(wl,wy0,ww,wh,u*.05);c.fill('evenodd');
 c.fillStyle='rgba(120,60,0,.35)';c.beginPath();c.roundRect(ol,ob-fw*.55,orr-ol,fw*.55,[0,0,u*.09,u*.09]);c.fill();
 ink(c,u*.008);c.beginPath();c.roundRect(ol,ot,orr-ol,ob-ot,u*.09);c.stroke();c.beginPath();c.roundRect(wl,wy0,ww,wh,u*.05);c.stroke();
 c.strokeStyle='#5ef2ff';c.lineWidth=u*.005;c.shadowColor='#5ef2ff';c.shadowBlur=u*.025;c.beginPath();c.roundRect(ol-u*.006,ot-u*.006,orr-ol+u*.012,ob-ot+u*.012,u*.095);c.stroke();c.shadowBlur=0;
 // round side mirrors on little arms
 [[ol-u*.075,-1],[orr+u*.075,1]].forEach(([x,sd])=>{const y=wy0+wh*.4;ink(c,u*.012);c.beginPath();c.moveTo(x-sd*u*.04,y+u*.01);c.lineTo(x-sd*u*.075,y+u*.02);c.stroke();
  c.fillStyle='#2a1838';c.beginPath();c.arc(x,y,u*.04,0,7);c.fill();ink(c,u*.008);c.stroke();c.strokeStyle='#b78cff';c.lineWidth=u*.005;c.beginPath();c.arc(x,y,u*.026,3.7,5.2);c.stroke()});
 // wiper
 ink(c,u*.007);c.beginPath();c.moveTo(cx-ww*.22,wy1-u*.01);c.lineTo(cx-ww*.36,wy0+wh*.3);c.stroke();
 // the driver, from behind: big white shirt with comic shading, dark hair
 u=tall?Math.max(u,H*.62):u;const hx=cx+u*.03,hy=wy1-wh*.12+bob*.5,hr=u*.085;
 const body=()=>{c.beginPath();c.moveTo(hx-u*.36,H+10);c.bezierCurveTo(hx-u*.35,hy+hr*2.2,hx-u*.2,hy+hr*1.25,hx-u*.06,hy+hr*1.05);c.lineTo(hx+u*.06,hy+hr*1.05);c.bezierCurveTo(hx+u*.2,hy+hr*1.25,hx+u*.35,hy+hr*2.2,hx+u*.36,H+10);c.closePath()};
 c.fillStyle='#e9e6e1';body();c.fill();
 c.save();body();c.clip();
 c.fillStyle='#9d9894';c.beginPath();c.moveTo(hx+u*.03,hy+hr*1.1);c.bezierCurveTo(hx+u*.16,hy+hr*1.6,hx+u*.3,hy+hr*2.3,hx+u*.33,H+10);c.lineTo(hx+u*.1,H+10);c.bezierCurveTo(hx+u*.13,hy+hr*3,hx+u*.06,hy+hr*2,hx+u*.03,hy+hr*1.1);c.fill();
 c.fillStyle='#c9c5c0';c.beginPath();c.moveTo(hx-u*.3,hy+hr*2.4);c.bezierCurveTo(hx-u*.2,hy+hr*2.1,hx-u*.12,hy+hr*2.6,hx-u*.15,H+10);c.lineTo(hx-u*.36,H+10);c.closePath();c.fill();
 ink(c,u*.004);[[-.12,2.2,-.08,3.4],[.02,2.4,.0,3.6],[-.22,2.8,-.2,3.8]].forEach(([x1,y1,x2,y2])=>{c.beginPath();c.moveTo(hx+u*x1,hy+hr*y1);c.lineTo(hx+u*x2,hy+hr*y2);c.stroke()});
 c.restore();ink(c,u*.009);body();c.stroke();
 c.fillStyle='#3b2a22';c.beginPath();c.roundRect(hx-hr*.42,hy+hr*.55,hr*.84,hr*.6,hr*.2);c.fill();ink(c,u*.006);c.stroke(); // neck
 c.fillStyle='#2b1a14';[-1,1].forEach(sd=>{c.beginPath();c.ellipse(hx+sd*hr*.92,hy+hr*.05,hr*.16,hr*.26,0,0,7);c.fill();ink(c,u*.005);c.stroke()}); // ears
 c.fillStyle='#120a0a';c.beginPath();c.ellipse(hx,hy-hr*.08,hr*.92,hr*1.02,0,0,7);c.fill();ink(c,u*.008);c.stroke(); // hair
 c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=u*.004;c.beginPath();c.arc(hx-hr*.2,hy-hr*.3,hr*.6,3.5,4.6);c.stroke();
}
function drawTukTuk(t,dir){
 const W=trc.width,H=trc.height,c=tg,u=Math.min(W,H);
 c.setTransform(1,0,0,1,0,0);
 const st=Math.floor(t*12)/12; // stepped, comic-style frame rate
 const sp=2.4; // clouds until 2.4s, then the tunnel
 if(dir>0&&st<sp){drawClouds(c,W,H,st);
  if(st>sp-.35){const f=(st-(sp-.35))/.35;c.fillStyle=`rgba(5,0,3,${f})`;c.fillRect(0,0,W,H)}}
 else drawTunnel(c,W,H,dir>0?Math.min(1,(st-sp)/(TT.dur-sp)):Math.min(1,st/1.1),dir>0?1:-1);
 const fl=dir>0?Math.max(0,(t-(TT.dur-.45))/.45):0;
 if(fl<.6)drawCab(c,W,H,st,u);
 if(fl>0){c.fillStyle=`rgba(255,246,220,${Math.min(1,fl*1.4)})`;c.fillRect(0,0,W,H)}
 if(dir<0&&t>.8){c.fillStyle=`rgba(0,0,0,${(t-.8)/.3})`;c.fillRect(0,0,W,H)}
}
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); // respect the 'reduce motion' setting
const CYC=.8,NC=5,TDUR=RM?1.0:5.0;
function drawTransition(t){
 const W=trc.width,H=trc.height,c=tg,u=Math.min(W,H);
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#000';c.fillRect(0,0,W,H);
 const step=Math.floor(t*12)/12; // posterized time, 12 fps
 const ci=Math.min(NC-1,Math.floor(step/CYC)),p=Math.min(1,(step-ci*CYC)/CYC);
 const tilt=Math.sin(step*2.1)*.16+(ci%2?.07:-.05);
 const z=1+Math.pow(p,1.6)*(1/.42-1);
 c.save();c.translate(W/2,H/2);c.rotate(tilt);c.scale(z*.62,z*.62);
 const pat=c.createPattern(noise,'repeat');c.fillStyle=pat;c.save();c.translate((ci*53)%256,(ci*91)%256);c.fillRect(-W*2,-H*2,W*4,H*4);c.restore();
 drawDoorFrame(c,u,1);
 drawLeaf(c,u,Math.min(1.45,p*2.1));
 c.restore();
 if(t>CYC*NC){const f=Math.min(1,(t-CYC*NC)/.35);c.fillStyle=`rgba(160,255,240,${f})`;c.fillRect(0,0,W,H);}
}


/* ---------- 3D supermarket ---------- */
const SHOPANIM=[];let T=null,R=null,scene=null,cam=null,built=false,picks=[],showObj=null,hoverOK=false;
const ST={z:5.6,yaw:0,pitch:-.06,walk:0,turn:0};
function snapMat(m){return m;m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include project_vertex',
 '#include project_vertex\n{vec2 g=vec2(200.,150.);gl_Position.xy=floor(gl_Position.xy/gl_Position.w*g+.5)/g*gl_Position.w;}')};return m}
function L(o){return snapMat(new T.MeshLambertMaterial(o))}
function ctex(w,h,draw,rep){const K=rep?2:4,c=document.createElement('canvas');c.width=w*K;c.height=h*K;const g=c.getContext('2d',{willReadFrequently:true});g.scale(K,K);g.imageSmoothingEnabled=true;draw(g,w,h);
 const id=g.getImageData(0,0,c.width,c.height);const t=new T.DataTexture(id.data,c.width,c.height,T.RGBAFormat);t.flipY=true;t.needsUpdate=true;t.image.source=c;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=R?R.capabilities.getMaxAnisotropy():1;t.colorSpace=T.SRGBColorSpace;
 if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
function shadeC(hex,f){const n=parseInt(hex.slice(1),16);const k=v=>Math.max(0,Math.min(255,v*f))|0;return `rgb(${k(n>>16)},${k(n>>8&255)},${k(n&255)})`}
function brandText(g,txt,x,y,size,rot,fill,stroke){g.save();g.translate(x,y);g.rotate(rot);g.font=`italic 900 ${size}px Arial Black,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';
 let s=size;while(g.measureText(txt).width>x*1.7&&s>8){s-=1;g.font=`italic 900 ${s}px Arial Black,Arial,sans-serif`}
 g.lineJoin='round';g.lineWidth=Math.max(3,s*.22);g.strokeStyle=stroke;g.strokeText(txt,0,0);g.fillStyle=fill;g.fillText(txt,0,0);g.restore()}
function labelTex(i){
 const [name,kind,a,b]=SN[i];
 if(kind==='bag')return ctex(128,192,(g,w,h)=>{
  const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,shadeC(a,1.25));gr.addColorStop(1,shadeC(a,.8));g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let y=0;y<14;y+=3){px(g,0,y,w,1,shadeC(a,.7));px(g,0,h-1-y,w,1,shadeC(a,.7))}
  g.fillStyle='#111';g.beginPath();g.moveTo(0,52);g.lineTo(w,34);g.lineTo(w,98);g.lineTo(0,112);g.fill();
  g.fillStyle=b;g.beginPath();g.moveTo(0,56);g.lineTo(w,38);g.lineTo(w,44);g.lineTo(0,62);g.fill();
  brandText(g,name,w/2,74,30,-.13,'#fff','#2a0d06');
  g.fillStyle=b;g.beginPath();g.moveTo(14,h-24);g.lineTo(w-10,118);g.lineTo(w-10,h-20);g.fill();
  g.fillStyle='#f6c65a';for(let k=0;k<5;k++){const x=40+k*15,y=138+(k%2)*12;g.beginPath();g.moveTo(x,y);g.lineTo(x+18,y-6);g.lineTo(x+10,y+16);g.fill();g.strokeStyle='#b07820';g.lineWidth=1;g.stroke()}
  g.fillStyle='#fff';g.font='bold 11px Arial';g.fillText('NEW TASTE',12,124);
 });
 if(kind==='bar')return ctex(192,64,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);px(g,0,0,w,6,shadeC(a,1.4));px(g,0,h-6,w,6,shadeC(a,.6));
  g.fillStyle=b;g.beginPath();g.ellipse(w/2,h/2,w*.36,h*.36,0,0,7);g.fill();brandText(g,name,w/2,h/2,30,-.06,a,'#fff');
  for(let k=0;k<3;k++)px(g,10+k*8,22,5,20,shadeC(b,.8));});
 if(kind==='box')return ctex(96,160,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=a;g.fillRect(0,h*.45,w,h*.55);
  g.fillStyle='#fff';g.beginPath();g.ellipse(w/2,h*.45,w*.6,14,0,0,7);g.fill();brandText(g,name,w/2,h*.25,22,-.05,a,'#fff');
  g.fillStyle='#7a3b1e';g.beginPath();g.arc(w*.35,h*.72,14,0,7);g.fill();g.fillStyle='#e23a5a';g.beginPath();g.arc(w*.62,h*.75,13,0,7);g.fill();});
 if(kind==='roll')return ctex(192,64,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);px(g,0,0,w,8,shadeC(a,1.8));
  for(let k=0;k<6;k++){g.fillStyle=b;g.beginPath();g.arc(20+k*32,h-14,9,0,7);g.fill();g.fillStyle=a;g.beginPath();g.arc(20+k*32,h-14,4,0,7);g.fill()}
  brandText(g,name,w/2,24,26,0,'#fff','#000');});
 if(kind==='jar')return ctex(128,96,(g,w,h)=>{g.fillStyle='#d9f3f5';g.fillRect(0,0,w,h);
  for(let k=0;k<40;k++){g.fillStyle=[a,b,'#ffd23f','#7be36b'][k%4];g.beginPath();g.arc(Math.random()*w,30+Math.random()*(h-30),6,0,7);g.fill()}
  g.fillStyle=a;g.fillRect(0,0,w,30);brandText(g,name,w/2,15,22,0,'#fff','#000');});
 /* bottle label */
 return ctex(128,48,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(0,h/2-3,w,6);g.fillStyle=b;g.fillRect(0,h/2+3,w,6);brandText(g,name,w/2,h/2-8,20,0,'#fff',a)});
}
function bagGeo(w,h,d){const g=new T.BoxGeometry(w,h,d,10,16,3);const p=g.attributes.position;
 for(let k=0;k<p.count;k++){const y=p.getY(k)/(h/2),f=1-Math.pow(Math.abs(y),5);p.setZ(k,p.getZ(k)*Math.max(.05,f));p.setX(k,p.getX(k)*(1+.05*(1-y*y)))}
 g.computeVertexNormals();return g}
const PRODUCT={};
function productParts(i){
 if(PRODUCT[i])return PRODUCT[i];
 if(SN[i][6]&&SN[i][6].shape){const G=make3d(i);PRODUCT[i]=G;return G}
 if(SN[i][6]){const M=SN[i][6],kind=SN[i][1],tx=new T.TextureLoader().load(M.f);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=R?R.capabilities.getMaxAnisotropy():1;
  const big=kind==='pbox'?.24:.3,w=M.ar>=1?big:big*M.ar,h=M.ar>=1?big/M.ar:big,side=L({color:shadeC(SN[i][2],.85)});let geo,mat,d;
  if(kind==='pbag'){d=.07;geo=bagGeo(w,h,d);const ph=L({map:tx});mat=[side,side,side,side,ph,ph]}
  else if(kind==='pcut'){d=.04;geo=new T.PlaneGeometry(w,h);mat=L({map:tx,transparent:true,alphaTest:.45,side:T.DoubleSide})}
  else {d=.16;geo=new T.BoxGeometry(w,h,d);mat=[side,side,side,side,L({map:tx}),side]}
  PRODUCT[i]={geo,mat,w,h,d,kind};return PRODUCT[i]}
 const [name,kind,a,b]=SN[i],lab=L({map:labelTex(i)}),side=L({color:shadeC(a,.85)});let geo,mat,h,w,d;
 if(kind==='bag'){w=.2;h=.3;d=.08;geo=bagGeo(w,h,d);mat=[side,side,side,side,lab,lab];}
 else if(kind==='bar'){w=.2;h=.065;d=.04;geo=new T.BoxGeometry(w,h,d);mat=[side,side,side,side,lab,side];}
 else if(kind==='box'){w=.075;h=.125;d=.055;geo=new T.BoxGeometry(w,h,d);mat=[side,side,L({color:'#ffffff'}),side,lab,lab];}
 else if(kind==='roll'){w=.17;h=.07;d=.07;geo=new T.CylinderGeometry(.035,.035,.17,24);geo.rotateZ(Math.PI/2);geo.rotateX(-Math.PI/2);mat=lab;}
 else if(kind==='jar'){w=.12;h=.12;d=.12;geo=new T.CylinderGeometry(.06,.06,.12,24);geo.rotateY(Math.PI/2);mat=[lab,L({color:a}),L({color:a})];}
 else {w=.07;h=.27;d=.07;
   const prof=[[0,0],[.033,0],[.035,.01],[.035,.15],[.03,.18],[.014,.23],[.013,.26],[.016,.262],[.016,.27],[0,.27]].map(([x,y])=>new T.Vector2(x,y-.135));
   geo=new T.LatheGeometry(prof,24);mat=L({color:'#2b1a12'});
   const band=new T.CylinderGeometry(.036,.036,.06,24,1,true);band.translate(0,-.06,0);
   PRODUCT[i]={geo,mat,w,h,d,kind,band,bandMat:L({map:labelTex(i)}),cap:L({color:b})};return PRODUCT[i]}
 PRODUCT[i]={geo,mat,w,h,d,kind};return PRODUCT[i]
}

/* real 3D shapes for some of Rahma's snacks */
function TX(f,rep,off){const t=new T.TextureLoader().load(f);t.colorSpace=T.SRGBColorSpace;t.anisotropy=R?R.capabilities.getMaxAnisotropy():1;if(rep){t.wrapS=T.RepeatWrapping;t.repeat.set(rep,1);t.offset.x=off||0}return t}
function make3d(i){const sh=SN[i][6].shape,a=SN[i][2];let parts=[],w,h,d;
 const add=(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{parts.push({geo,mat,x,y,z,rx,ry,rz})};
 if(sh==='bottle3d'){const prof=[[0,0],[.03,0],[.034,.015],[.034,.07],[.025,.1],[.034,.13],[.034,.17],[.024,.195],[.017,.21],[.024,.215],[.024,.25],[0,.25]].map(([x,y])=>new T.Vector2(x,y-.125));
  const g=new T.LatheGeometry(prof,28),uv=g.attributes.uv,ps=g.attributes.position;for(let k=0;k<uv.count;k++)uv.setY(k,(ps.getY(k)+.125)/.25);
  add(g,new T.MeshPhysicalMaterial({map:TX('snacks/yes_wrap.jpg',2,.5),roughness:.25,clearcoat:.8,transmission:0}));w=.07;h=.25;d=.07}
 else if(sh==='tub'){const t=TX('snacks/pops_wrap.jpg',2,.5);const red=L({color:'#c8231b'});
  add(new T.CylinderGeometry(.075,.06,.14,32,1,true),L({map:t,side:T.DoubleSide}),0,0,0);
  add(new T.CylinderGeometry(.08,.08,.025,32),[L({color:'#c8231b'}),L({map:TX('snacks/pops_lid.jpg')}),red],0,.082,0);
  add(new T.CircleGeometry(.06,24),red,0,-.07,0,Math.PI/2);w=.16;h=.19;d=.16}
 else if(sh==='box3d'){const y=L({color:'#f2c12e'});add(new T.BoxGeometry(.28,.11,.2),[y,y,L({map:TX('snacks/topbels_top.jpg')}),y,L({map:TX('snacks/topbels_front.jpg')}),y]);w=.28;h=.11;d=.2}
 else if(sh==='cigbox'){const y=L({color:'#e9b44c'}),wht=L({color:'#f6f3ee'}),org=L({color:'#d9892b'});
  add(new T.BoxGeometry(.2,.05,.26),y,0,-.06,0);
  add(new T.PlaneGeometry(.2,.17),L({map:TX('snacks/cig_card.jpg'),side:T.DoubleSide}),0,.05,-.13,-.12);
  for(let r=0;r<2;r++)for(let k=0;k<7;k++){const c=new T.CylinderGeometry(.009,.009,.11,10);add(c,wht,-.08+k*.027,-.025+r*.018,.0+r*.0,Math.PI/2);add(new T.CylinderGeometry(.0092,.0092,.025,10),org,-.08+k*.027,-.025+r*.018,-.065,Math.PI/2)}
  w=.2;h=.17;d=.26}
 else if(sh==='cup'){add(new T.CylinderGeometry(.075,.062,.065,32),[L({color:'#f4f2ee'}),L({map:TX('snacks/chocodip_top.jpg')}),L({color:'#e8e4dc'})],0,.03,0,Math.PI/2*.72);w=.15;h=.15;d=.1}
 else if(sh==='jar'){const t=TX('snacks/jellyjar.jpg');add(new T.BoxGeometry(.18,.2,.18),[L({map:t}),L({map:t}),L({color:'#f2d48a'}),L({color:'#e8c26a'}),L({map:t}),L({map:t})],0,-.015,0);
  add(new T.CylinderGeometry(.075,.075,.035,28),L({color:'#f2c12e'}),0,.1,0);w=.18;h=.235;d=.18}
 return {group:true,parts,w,h,d,kind:'p3d'}}
function productMesh(i){const P=productParts(i);if(P.group){const g=new T.Group();P.parts.forEach(q=>{const m=new T.Mesh(q.geo,q.mat);m.position.set(q.x,q.y,q.z);m.rotation.set(q.rx,q.ry,q.rz);g.add(m)});return g}
 const m=new T.Mesh(P.geo,P.mat);
 if(P.kind==='bottle'){m.add(new T.Mesh(P.band,P.bandMat));const c=new T.Mesh(new T.CylinderGeometry(.017,.017,.012,8),P.cap);c.position.y=.14;m.add(c)}
 if(P.kind==='box'){const s=new T.Mesh(new T.CylinderGeometry(.004,.004,.06,4),L({color:'#ffffff'}));s.position.set(.02,.09,0);m.add(s)}
 return m}

function buildScene(){
 T=window.THREE_LIB;
 R=new T.WebGLRenderer({canvas:glc,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputColorSpace=T.SRGBColorSpace;
 scene=new T.Scene();const FOG='#0c0a10';scene.background=new T.Color(FOG);scene.fog=new T.Fog(FOG,6,19);
 cam=new T.PerspectiveCamera(62,1,.05,40);scene.add(cam);
 scene.add(new T.HemisphereLight('#ffd9a8','#1a1210',.26));
 const d=new T.DirectionalLight('#9ab4ff',.18);d.position.set(0,4,9);scene.add(d); // cold street light from outside
 const grime=(g,w,h,n,a)=>{for(let k=0;k<n;k++){g.fillStyle=`rgba(20,14,8,${Math.random()*a})`;const r=1+Math.random()*3;g.fillRect(Math.random()*w,Math.random()*h,r,r)}};
 // warm bare bulbs hanging from wires
 const bulbM=new T.MeshBasicMaterial({color:'#fff1c4',toneMapped:false}),wireM=L({color:'#111'});
 [[0,3.6],[0,-.8],[0,-5.2],[2.7,4.6],[-2.6,4.2],[0,6.6]].forEach(([x,z],k)=>{const yb=2.45+(k%2)*.12;
  const l=new T.PointLight('#ffb760',k===5?3.2:5.2,9,1.7);l.position.set(x,yb-.05,z);scene.add(l);
  const b=new T.Mesh(new T.SphereGeometry(.07,14,10),bulbM);b.position.set(x,yb,z);scene.add(b);
  const cap=new T.Mesh(new T.CylinderGeometry(.03,.035,.07,10),L({color:'#3a3a3a'}));cap.position.set(x,yb+.08,z);scene.add(cap);
  const w=new T.Mesh(new T.CylinderGeometry(.006,.006,3.2-yb-.1,4),wireM);w.position.set(x,(3.2+yb+.1)/2,z);scene.add(w);
  SHOPANIM.push((dt,now)=>{l.intensity=(k===5?3.2:5.2)*(.94+Math.sin(now/70+k*9)*.03+(Math.random()<.004?-.5:0))})});
 const wireRun=new T.Mesh(new T.BoxGeometry(.012,.012,13),wireM);wireRun.position.set(.02,3.16,.5);scene.add(wireRun);
 // floor: old mosaic (terrazzo) tiles, cracked and dusty
 const floor=new T.Mesh(new T.PlaneGeometry(8,15),L({map:ctex(128,128,(g,w,h)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=`hsl(30,8%,${30+Math.random()*7}%)`;g.fillRect(x*32,y*32,32,32);
   for(let k=0;k<70;k++){g.fillStyle=['#7a6a58','#3a302a','#9a8a74','#5a4a3a','#b0a088'][k%5];g.fillRect(x*32+Math.random()*31,y*32+Math.random()*31,1+Math.random()*2,1+Math.random()*2)}}
   grime(g,w,h,600,.25);g.strokeStyle='rgba(15,10,6,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(10,90);g.lineTo(30,70);g.lineTo(28,50);g.stroke();g.fillStyle='#1e1812';for(let i=0;i<=4;i++){g.fillRect(i*32,0,1.2,h);g.fillRect(0,i*32,w,1.2)}},[6,11])}));
 floor.rotation.x=-Math.PI/2;scene.add(floor);
 // walls: old painted plaster - faded blue below, cracked cream above, stained
 const wallT=ctex(128,128,(g,w,h)=>{g.fillStyle='#b9ab8c';g.fillRect(0,0,w,h*.5);g.fillStyle='#3e6a78';g.fillRect(0,h*.5,w,h*.5);grime(g,w,h,700,.22);
  g.fillStyle='rgba(60,40,20,.25)';for(let k=0;k<4;k++){g.beginPath();g.ellipse(Math.random()*w,h*.5+Math.random()*10,10+Math.random()*16,20+Math.random()*30,0,0,7);g.fill()}
  g.strokeStyle='rgba(40,30,20,.5)';g.lineWidth=.7;g.beginPath();g.moveTo(90,10);g.lineTo(96,30);g.lineTo(88,44);g.stroke();g.fillStyle='#22404a';g.fillRect(0,h*.5,w,2);g.fillStyle='#1a1410';g.fillRect(0,h-5,w,5)},[5,1]);
 const wm=L({map:wallT});
 [[-4,0,Math.PI/2,15],[4,0,-Math.PI/2,15]].forEach(([x,z,ry,len])=>{const m=new T.Mesh(new T.PlaneGeometry(len,3.2),wm);m.position.set(x,1.6,z);m.rotation.y=ry;scene.add(m)});
 const back=new T.Mesh(new T.PlaneGeometry(8,3.2),wm);back.position.set(0,1.6,-7.5);scene.add(back);
 // ceiling: dark wooden planks with beams
 const ceil=new T.Mesh(new T.PlaneGeometry(8,15),L({map:ctex(64,64,(g,w,h)=>{for(let x=0;x<8;x++){g.fillStyle=`hsl(25,30%,${12+Math.random()*6}%)`;g.fillRect(x*8,0,8,h);g.fillStyle='#0a0604';g.fillRect(x*8,0,1,h)}grime(g,w,h,120,.3)},[8,15])}));ceil.rotation.x=Math.PI/2;ceil.position.y=3.2;scene.add(ceil);
 for(let z=-7;z<=7;z+=1.75){const bm=new T.Mesh(new T.BoxGeometry(8,.14,.16),L({color:'#2a1a10'}));bm.position.set(0,3.12,z);scene.add(bm)}
 // the front is open to the street at night: rolled-up metal shutter, awning, the street and an old building outside
 const streetT=ctex(256,128,(g,w,h)=>{const sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,'#070a18');sk.addColorStop(.6,'#141a30');sk.addColorStop(1,'#1c1a22');g.fillStyle=sk;g.fillRect(0,0,w,h);
  // old building facade across the street with wooden shutters, some lit
  g.fillStyle='#3a3430';g.fillRect(0,8,w,h*.62);for(let x=10;x<w;x+=34)for(let y=16;y<h*.62;y+=30){const lit=Math.random()<.35;g.fillStyle=lit?'#ffb24a':'#1c1612';g.fillRect(x,y,18,22);g.fillStyle=lit?'rgba(120,60,10,.6)':'#2a2018';for(let k=0;k<5;k++)g.fillRect(x,y+2+k*4,18,1.4);g.fillStyle='#2a2420';g.fillRect(x-2,y+22,22,2)}
  g.fillStyle='#4a4038';g.fillRect(0,h*.62,w,3);
  // street, kerb, a lamp post with an orange glow and a parked car shape
  g.fillStyle='#16151a';g.fillRect(0,h*.64,w,h*.36);g.fillStyle='#2a2830';g.fillRect(0,h*.9,w,h*.1);
  const lg=g.createRadialGradient(200,40,2,200,40,60);lg.addColorStop(0,'rgba(255,190,100,.9)');lg.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=lg;g.fillRect(130,0,140,128);
  g.fillStyle='#0e0d10';g.fillRect(198,36,3,58);g.fillStyle='#ffd08a';g.fillRect(194,34,11,4);
  g.fillStyle='#0b0a0d';g.beginPath();g.moveTo(40,108);g.lineTo(52,96);g.lineTo(96,96);g.lineTo(110,108);g.lineTo(116,116);g.lineTo(34,116);g.closePath();g.fill();g.fillStyle='#ffcc66';g.fillRect(112,108,4,3);
  g.fillStyle='rgba(255,200,120,.12)';g.fillRect(0,h*.64,w,8)});
 const street=new T.Mesh(new T.PlaneGeometry(9,4.6),new T.MeshBasicMaterial({map:streetT,toneMapped:false,color:'#c9c4d4'}));street.position.set(0,1.9,9.2);street.rotation.y=Math.PI;scene.add(street);
 const pave=new T.Mesh(new T.PlaneGeometry(9,1.8),L({color:'#2a2826'}));pave.rotation.x=-Math.PI/2;pave.position.set(0,.002,8.3);scene.add(pave);
 const shutM=L({map:ctex(64,32,(g,w,h)=>{g.fillStyle='#6a6e70';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=4){g.fillStyle='#4a4e50';g.fillRect(0,y,w,1.5);g.fillStyle='#8a8e90';g.fillRect(0,y+2,w,.8)}grime(g,w,h,160,.35);g.fillStyle='rgba(120,60,20,.35)';g.fillRect(0,h-6,w,6)},[3,1])});
 const shutter=new T.Mesh(new T.BoxGeometry(8,.7,.2),shutM);shutter.position.set(0,2.85,7.5);scene.add(shutter);
 [-3.9,3.9].forEach(x=>{const pl=new T.Mesh(new T.BoxGeometry(.25,3.2,.3),wm);pl.position.set(x,1.6,7.5);scene.add(pl)});
 const awn=new T.Mesh(new T.BoxGeometry(8.4,.05,1.3),L({map:ctex(64,16,(g,w,h)=>{for(let x=0;x<w;x+=8){g.fillStyle='#b8b2a6';g.fillRect(x,0,4,h);g.fillStyle='#8c867a';g.fillRect(x+4,0,4,h)}grime(g,w,h,90,.4)},[6,1])}));awn.position.set(0,2.55,8.1);awn.rotation.x=-.2;scene.add(awn);
 // the street cat sitting at the entrance (black and white)
 {const cat=new T.Group();cat.position.set(-1.0,0,7.25);cat.rotation.y=Math.PI*.9;scene.add(cat);const wM=L({color:'#eeeae2'}),bM=L({color:'#141414'});
  const bd=new T.Mesh(new T.SphereGeometry(.13,14,10),wM);bd.scale.set(.85,1.15,1);bd.position.y=.15;cat.add(bd);
  const sp=new T.Mesh(new T.SphereGeometry(.08,10,8),bM);sp.position.set(.05,.22,-.06);cat.add(sp);
  const hd=new T.Group();hd.position.set(0,.33,.04);cat.add(hd);hd.add(new T.Mesh(new T.SphereGeometry(.075,14,10),wM));const cap2=new T.Mesh(new T.SphereGeometry(.077,14,10,0,Math.PI*2,0,Math.PI/2.3),bM);cap2.position.y=.006;hd.add(cap2);
  [-1,1].forEach(sx=>{const ear=new T.Mesh(new T.ConeGeometry(.026,.05,6),bM);ear.position.set(sx*.045,.065,0);ear.rotation.z=-sx*.25;hd.add(ear);const e=new T.Mesh(new T.SphereGeometry(.01,6,5),new T.MeshBasicMaterial({color:'#c8e04a'}));e.position.set(sx*.028,.01,.068);hd.add(e)});
  const tail=new T.Mesh(new T.CylinderGeometry(.012,.018,.28,6),bM);tail.position.set(.08,.08,-.1);tail.rotation.set(.9,0,-.8);cat.add(tail);
  SHOPANIM.push((dt,now)=>{tail.rotation.z=-.8+Math.sin(now/400)*.35;hd.rotation.y=Math.sin(now/2100)*.5})}
 // plaques and handwritten cardboard price signs
 const card=(lines,bg,fg,wd,ht)=>ctex(wd,ht,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);grime(g,w,h,120,.25);g.fillStyle=fg;g.textAlign='center';lines.forEach(([t,sz,y])=>{g.font=`bold ${sz}px Tahoma,Arial`;g.fillText(t,w/2,y)})});
 [[[['\u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647',20,34]],'#0e5a3a','#f4e6b0',128,52,-1.6,2.55,-7.48,0,1.1,.45],
  [[['\u0643\u0644 \u062D\u0627\u062C\u0629',16,22],['\u0628\u062C\u0646\u064A\u0647',22,48]],'#c9a46a','#2a1a10',96,64,1.6,2.45,-7.48,0,.7,.47],
  [[['\u0645\u0645\u0646\u0648\u0639',16,24],['\u0627\u0644\u0634\u064F\u0643\u0631',20,50]],'#d8c8a0','#8a1a10',96,64,3.98,2.35,2.2,-Math.PI/2,.6,.4],
  [[['\u0631\u0643\u0646 \u0627\u0644\u062D\u0644\u0648\u064A\u0627\u062A',16,34]],'#c9a46a','#2a1a10',128,52,-3.98,2.35,-2.5,Math.PI/2,.9,.37]].forEach(([ls,bg,fg,w,h,x,y,z,ry,pw,ph])=>{
  const m=new T.Mesh(new T.PlaneGeometry(pw,ph),L({map:card(ls,bg,fg,w,h)}));m.position.set(x,y,z);m.rotation.y=ry;m.rotation.z=(Math.random()-.5)*.06;scene.add(m)});
 // hanging strips of candy sachets
 const stripT=ctex(32,160,(g,w,h)=>{g.fillStyle='#f4efe4';g.fillRect(0,0,w,h);for(let k=0;k<8;k++){const c=['#e8344a','#f2c12e','#ff7ab0','#3aa0e8'][k%4];g.fillStyle=c;g.fillRect(3,4+k*20,26,16);g.fillStyle='#fff';g.fillRect(8,9+k*20,16,5)}});
 [[-.95,-4.2],[-.95,-.6],[-.95,3.0],[.95,-2.4],[.95,1.2],[2.05,3.6],[2.05,5.6]].forEach(([x,z])=>{const st=new T.Mesh(new T.PlaneGeometry(.2,1.0),L({map:stripT,side:T.DoubleSide}));st.position.set(x,2.55,z);st.rotation.y=Math.PI/2+(Math.random()-.5)*.3;scene.add(st)});
 // glowing drinks fridge at the back
 const fr=new T.Group();fr.position.set(0,0,-7.1);scene.add(fr);
 const body=new T.Mesh(new T.BoxGeometry(2.2,2.2,.7),L({color:'#b51d1d'}));body.position.y=1.1;fr.add(body);
 const inner=new T.Mesh(new T.PlaneGeometry(1.9,1.75),new T.MeshBasicMaterial({color:'#cfe8f0',toneMapped:false}));inner.position.set(0,1.1,.351);fr.add(inner);
 const bc=['#d8362b','#2f9a3a','#f2c12e','#1d4fb8','#ff7a1a','#7a3b1e'];
 for(let r=0;r<4;r++){const sh=new T.Mesh(new T.BoxGeometry(1.9,.02,.3),L({color:'#c8d0d6'}));sh.position.set(0,.32+r*.42,.2);fr.add(sh);
  for(let k=0;k<14;k++){const bt=new T.Mesh(new T.CylinderGeometry(.035,.035,.26,10),L({color:bc[(k+r)%6]}));bt.position.set(-.85+k*.13,.32+r*.42+.14,.22);fr.add(bt)}}
 const glass=new T.Mesh(new T.PlaneGeometry(1.95,1.8),new T.MeshBasicMaterial({color:'#dff6ff',transparent:true,opacity:.12}));glass.position.set(0,1.1,.37);fr.add(glass);
 [-.65,.65].forEach(x=>{const h=new T.Mesh(new T.BoxGeometry(.03,1.7,.03),L({color:'#aab2b8'}));h.position.set(x,1.1,.38);fr.add(h)});
 const topS=new T.Mesh(new T.PlaneGeometry(2,.3),new T.MeshBasicMaterial({map:ctex(128,20,(g,w,h)=>{g.fillStyle='#e8e2d0';g.fillRect(0,0,w,h);g.fillStyle='#b51d1d';g.font='bold 15px Tahoma,Arial';g.textAlign='center';g.fillText('\u0633\u0627\u0642\u0639 \u0645\u062b\u0644\u062c',w/2,15)}),toneMapped:false}));topS.position.set(0,2.06,.36);fr.add(topS);
 // cardboard boxes, a red bottle crate and a juice carton stack near the entrance
 const boxT=(c1,c2)=>ctex(64,48,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;g.fillRect(4,10,w-8,16);g.fillStyle='#fff';g.fillRect(8,14,20,4);g.fillRect(8,20,30,2);grime(g,w,h,140,.3);g.fillStyle='rgba(90,60,30,.6)';g.fillRect(0,h/2-1,w,2)});
 [['#b88a52','#d8362b',-3.4,6.5,0],['#b88a52','#1d4fb8',-3.4,6.5,.42],['#c49a62','#2f9a3a',-2.85,6.8,0],['#b88a52','#f2c12e',3.3,6.9,0],['#c49a62','#7a3b8a',3.3,6.9,.42],['#b88a52','#d8362b',-3.5,5.7,0]].forEach(([c1,c2,x,z,y])=>{
  const b=new T.Mesh(new T.BoxGeometry(.6,.42,.45),L({map:boxT(c1,c2)}));b.position.set(x,.21+y,z);b.rotation.y=(Math.random()-.5)*.3;scene.add(b)});
 {const cr=new T.Group();cr.position.set(-2.7,0,5.9);scene.add(cr);const rM=L({color:'#c8202a'});
  [[0,.15,.2,.58,.3,.02],[0,.15,-.2,.58,.3,.02],[.28,.15,0,.02,.3,.42],[-.28,.15,0,.02,.3,.42],[0,.01,0,.58,.02,.42]].forEach(([x,y,z,w,h,dd])=>{const m=new T.Mesh(new T.BoxGeometry(w,h,dd),rM);m.position.set(x,y,z);cr.add(m)});
  for(let k=0;k<12;k++){const b=new T.Mesh(new T.CylinderGeometry(.032,.036,.3,8),L({color:['#2a1a12','#f28a1a','#2f9a3a'][k%3]}));b.position.set(-.21+(k%4)*.14,.17,-.13+Math.floor(k/4)*.13);cr.add(b)}}
 // shelves with products
 const woodT=ctex(64,64,(g,w,h)=>{g.fillStyle='#8a6038';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=2){g.fillStyle=`rgba(${60+Math.random()*30},${36+Math.random()*20},16,.35)`;g.fillRect(0,y,w,1)}grime(g,w,h,200,.3)},[1,4]);
 const shelfM=L({map:woodT}),lipM=L({map:ctex(64,8,(g,w,h)=>{g.fillStyle='#6a4626';g.fillRect(0,0,w,h);g.fillStyle='#f4efe0';for(let x=4;x<w;x+=16){g.fillRect(x,1,9,6)}g.fillStyle='#b51d1d';g.font='bold 6px Arial';for(let x=4;x<w;x+=16)g.fillText('5',x+3,6)},[10,1])}),backM=L({map:ctex(64,64,(g,w,h)=>{for(let x=0;x<8;x++){g.fillStyle=`hsl(25,35%,${14+Math.random()*6}%)`;g.fillRect(x*8,0,8,h);g.fillStyle='#0a0604';g.fillRect(x*8,0,1,h)}grime(g,w,h,150,.3)},[4,1])});
 const ROWS=[.12,.55,.98,1.41],LEN=9.6,Z0=-4.8;
 const sides=[[-1.45,1],[1.45,-1]]; // x, facing direction (+1 faces +x)
 sides.forEach(([x,f],si)=>{
  const g=new T.Group();g.position.set(x,0,0);scene.add(g);
  const bk=new T.Mesh(new T.BoxGeometry(.04,1.95,LEN),backM);bk.position.set(-f*.24,.975,0);g.add(bk);
  ROWS.concat([1.84]).forEach(y=>{const b=new T.Mesh(new T.BoxGeometry(.5,.03,LEN),shelfM);b.position.set(0,y,0);g.add(b);
    const lp=new T.Mesh(new T.BoxGeometry(.012,.06,LEN),lipM);lp.position.set(f*.255,y-.01,0);g.add(lp)});
  [-LEN/2,-LEN/6,LEN/6,LEN/2].forEach(z=>{const u=new T.Mesh(new T.BoxGeometry(.5,1.95,.04),shelfM);u.position.set(0,.975,z);g.add(u)});
  // products: all the brands, split over the two sides
  const half=Math.ceil(SN.length/2),list=si===0?[...Array(half).keys()]:[...Array(SN.length-half).keys()].map(k=>k+half),SEC=LEN/list.length;
  list.forEach((bi,s)=>{
   const P=productParts(bi),zs=Z0+s*SEC+.04,ze=zs+SEC-.08;
   const items=[];
   ROWS.forEach(y=>{
     const stackN=P.kind==='bar'?4:P.kind==='roll'?3:1;const step=(P.kind==='roll'||P.kind==='jar'?P.d:P.w)+.02;
     for(let z=zs+step/2;z<=ze-step/2+.001;z+=step){ if(Math.random()<.06)continue;
       for(let k=0;k<stackN;k++)items.push([y+.015+P.h/2+k*P.h,z,(Math.random()-.5)*.12]);}
   });
   if(P.group){const o=new T.Object3D(),q4=new T.Matrix4();P.parts.forEach(q=>{const im=new T.InstancedMesh(q.geo,q.mat,items.length),lm=new T.Matrix4().compose(new T.Vector3(q.x,q.y,q.z),new T.Quaternion().setFromEuler(new T.Euler(q.rx,q.ry,q.rz)),new T.Vector3(1,1,1));
     items.forEach(([y,z,j],n)=>{o.position.set(f*.12,y,z);o.rotation.set(0,f*Math.PI/2+j*.5,0);o.updateMatrix();q4.multiplyMatrices(o.matrix,lm);im.setMatrixAt(n,q4)});im.userData.i=bi;g.add(im);picks.push(im)});}
   else{
   const im=new T.InstancedMesh(P.geo,P.mat,items.length);const o=new T.Object3D();
   items.forEach(([y,z,j],n)=>{o.position.set(f*.12,y,z);o.rotation.set(0,f*Math.PI/2+(P.kind==='pcut'?j*.3:j),(P.kind==='bag'||P.kind==='pbag')?j*.4:0);o.updateMatrix();im.setMatrixAt(n,o.matrix)});
   im.userData.i=bi;g.add(im);picks.push(im);
   if(P.kind==='bottle'){const bd=new T.InstancedMesh(P.band,P.bandMat,items.length);for(let n=0;n<items.length;n++){im.getMatrixAt(n,o.matrix);bd.setMatrixAt(n,o.matrix)}bd.userData.i=bi;g.add(bd);picks.push(bd)}
   }
   // section sign
   const sw=Math.min(1.1,SEC*.9),sg=new T.Mesh(new T.PlaneGeometry(sw,.2),L({map:ctex(Math.round(128*sw/1.1)+20,26,(gg,w,h)=>{gg.fillStyle='#c9a46a';gg.fillRect(0,0,w,h);gg.fillStyle='rgba(90,60,30,.35)';gg.fillRect(0,h-4,w,4);gg.fillStyle=SN[bi][2]==='#ffffff'||SN[bi][2]==='#f4f0e6'?'#2a1a10':SN[bi][2];gg.fillRect(3,3,5,h-6);gg.fillStyle='#2a1a10';let fs=17;gg.font='bold '+fs+'px "Comic Sans MS","Comic Neue",Arial';while(gg.measureText(SN[bi][0].toUpperCase()).width>w-14&&fs>8){fs--;gg.font='bold '+fs+'px "Comic Sans MS","Comic Neue",Arial'}gg.textAlign='center';gg.fillText(SN[bi][0].toUpperCase(),w/2,19)})}));
   sg.position.set(f*.26,2.0,(zs+ze)/2);sg.rotation.y=f*Math.PI/2;sg.rotation.z=(Math.random()-.5)*.08;g.add(sg);
  });
 });
 // hanging aisle sign
 const hs=new T.Mesh(new T.PlaneGeometry(1.6,.36),L({map:ctex(192,40,(g,w,h)=>{g.fillStyle='#c9a46a';g.fillRect(0,0,w,h);g.fillStyle='rgba(60,40,20,.25)';g.fillRect(0,h-6,w,6);g.fillStyle='#2a1a10';g.font='bold 22px Tahoma,Arial';g.textAlign='center';g.fillText('\u0634\u064a\u0628\u0633\u064a \u00b7 \u062d\u0644\u0648\u064a\u0627\u062a \u00b7 \u0628\u0633\u0643\u0648\u062a',w/2,28)})}));
 hs.position.set(0,2.75,1.5);scene.add(hs);const hs2=hs.clone();hs2.rotation.y=Math.PI;hs2.position.z=1.49;scene.add(hs2);
 // counter at the entrance, with an old cash register and the shopkeeper
 {const cg=new T.Group();cg.position.set(2.6,0,4.6);scene.add(cg);
  const wood=L({map:ctex(64,64,(g,w,h)=>{g.fillStyle='#2f5966';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=10){g.fillStyle='#24464f';g.fillRect(x,0,1.5,h)}grime(g,w,h,260,.35);g.fillStyle='rgba(150,120,80,.5)';for(let k=0;k<20;k++)g.fillRect(Math.random()*w,Math.random()*h,3,1)})}),top=L({color:'#bfb39a'});
  const c1m=new T.Mesh(new T.BoxGeometry(.7,1,2.6),wood);c1m.position.set(0,.5,0);cg.add(c1m);
  const t1=new T.Mesh(new T.BoxGeometry(.8,.05,2.7),top);t1.position.set(0,1.02,0);cg.add(t1);
  const gl=new T.Mesh(new T.BoxGeometry(.02,.5,2.2),new T.MeshBasicMaterial({color:'#bfe6e0',transparent:true,opacity:.25}));gl.position.set(-.36,.7,0);cg.add(gl);
  for(let k=0;k<8;k++){const cnd=new T.Mesh(new T.BoxGeometry(.18,.06,.22),L({color:['#d8362b','#f2c12e','#2f9a3a','#1d4fb8'][k%4]}));cnd.position.set(-.15,.55+(k%2)*.2,-.9+Math.floor(k/2)*.5);cg.add(cnd)}
  // candy boxes, a lollipop jar and gum packs piled on the counter
  [[-.12,-1.05,'#d8362b'],[.14,-1.0,'#f2c12e'],[-.1,-.7,'#2f9a3a'],[.15,-.62,'#1d4fb8'],[-.12,-.35,'#ff7ab0'],[.12,-.25,'#7a3b8a']].forEach(([x,z,c],k)=>{
   const bx=new T.Mesh(new T.BoxGeometry(.22,.07,.2),L({color:shadeC(c,.8)}));bx.position.set(x,1.08,z);bx.rotation.y=(k%2?.15:-.1);cg.add(bx);
   const lid=new T.Mesh(new T.BoxGeometry(.22,.12,.01),L({color:c}));lid.position.set(x,1.16,z-.1);lid.rotation.x=-.35;cg.add(lid);
   for(let n=0;n<6;n++){const it=new T.Mesh(new T.BoxGeometry(.05,.025,.035),L({color:['#fff3c0','#ffd0e0','#c0f0ff'][n%3]}));it.position.set(x-.07+(n%3)*.07,1.125,z-.04+Math.floor(n/3)*.07);cg.add(it)}});
  {const jar=new T.Mesh(new T.CylinderGeometry(.08,.08,.22,16),new T.MeshBasicMaterial({color:'#d8f0ff',transparent:true,opacity:.25}));jar.position.set(.1,1.16,1.05);cg.add(jar);
   for(let n=0;n<10;n++){const lp=new T.Mesh(new T.SphereGeometry(.022,8,6),L({color:['#e8344a','#f2c12e','#3aa0e8','#2f9a3a'][n%4]}));lp.position.set(.1+Math.cos(n)*.04,1.1+(n%3)*.05,1.05+Math.sin(n)*.04);cg.add(lp);
    const st=new T.Mesh(new T.CylinderGeometry(.004,.004,.12,4),L({color:'#ffffff'}));st.position.set(lp.position.x,lp.position.y+.07,lp.position.z);cg.add(st)}}
  // cash register
  const reg=new T.Group();reg.position.set(0,1.05,.5);reg.rotation.y=-Math.PI/2;cg.add(reg);
  const rb=new T.Mesh(new T.BoxGeometry(.42,.16,.34),L({color:'#d9d3c3'}));rb.position.y=.08;reg.add(rb);
  const kp=new T.Mesh(new T.BoxGeometry(.3,.05,.18),L({color:'#bcb5a3'}));kp.position.set(0,.18,.04);kp.rotation.x=-.4;reg.add(kp);
  for(let r=0;r<3;r++)for(let k=0;k<5;k++){const key=new T.Mesh(new T.BoxGeometry(.035,.02,.03),L({color:r===0&&k===4?'#d8362b':'#f4f1e8'}));key.position.set(-.1+k*.05,.21-r*.018,.0+r*.045);key.rotation.x=-.4;reg.add(key)}
  const disp=new T.Mesh(new T.BoxGeometry(.16,.09,.04),L({color:'#2a2a2a'}));disp.position.set(0,.3,-.1);reg.add(disp);
  const dg=new T.Mesh(new T.PlaneGeometry(.13,.05),new T.MeshBasicMaterial({map:ctex(64,24,(g,w,h)=>{g.fillStyle='#062a10';g.fillRect(0,0,w,h);g.fillStyle='#4dff7a';g.font='bold 16px monospace';g.fillText('0.25',8,18)}),toneMapped:false}));dg.position.set(0,.3,-.079);dg.rotation.y=Math.PI;reg.add(dg);
  const drawer=new T.Mesh(new T.BoxGeometry(.38,.06,.3),L({color:'#cfc8b6'}));drawer.position.set(0,.03,.02);reg.add(drawer);
  // drinks shelf behind the counter
  const bs=new T.Group();bs.position.set(3.85,0,4.6);scene.add(bs);
  for(let r=0;r<4;r++){const sh=new T.Mesh(new T.BoxGeometry(.3,.03,2.4),shelfM);sh.position.set(0,.9+r*.42,0);bs.add(sh);
   for(let k=0;k<16;k++){const b=new T.Mesh(new T.CylinderGeometry(.03,.034,.24,10),L({color:bc[(k*3+r)%6]}));b.position.set(0,.9+r*.42+.135,-1.1+k*.145);bs.add(b)}}
  const sign=new T.Mesh(new T.PlaneGeometry(2.2,.55),new T.MeshBasicMaterial({map:ctex(256,64,(g,w,h)=>{g.fillStyle='#c81e1e';g.fillRect(0,0,w,h);grime(g,w,h,160,.25);g.fillStyle='#fff6e6';g.font='900 30px Tahoma,Arial';g.textAlign='center';g.fillText('\u0628\u0642\u0627\u0644\u0629 \u0639\u0645 \u0633\u064A\u062F',w/2,34);g.font='bold 13px Arial';g.fillText('SINCE 1985',w/2,54)}),toneMapped:false,color:'#d8d0c8'}));sign.position.set(3.97,2.62,4.6);sign.rotation.y=-Math.PI/2;scene.add(sign);
  for(let k=0;k<9;k++){const bl=new T.Mesh(new T.SphereGeometry(.03,8,6),bulbM);bl.position.set(3.95,2.95,3.6+k*.25);scene.add(bl);SHOPANIM.push((dt,now)=>{bl.visible=((now/350|0)+k)%3!==0})}
  // the shopkeeper (an original character, Am Sayed)
  const sk=new T.Group();sk.position.set(3.35,0,4.75);sk.rotation.y=-Math.PI/2;scene.add(sk);
  const skin=L({color:'#b98256'}),shirt=L({color:'#8fa88f'}),vest=L({color:'#2c2f2e'}),dark=L({color:'#1d1712'});
  const torso=new T.Mesh(new T.BoxGeometry(.46,.62,.26),shirt);torso.position.y=1.22;sk.add(torso);
  const vs=new T.Mesh(new T.BoxGeometry(.48,.5,.27),vest);vs.position.set(0,1.18,0);sk.add(vs);
  const head=new T.Group();head.position.y=1.68;sk.add(head);
  head.add(new T.Mesh(new T.SphereGeometry(.13,20,16),skin));
  const hair=new T.Mesh(new T.SphereGeometry(.135,20,12,0,Math.PI*2,0,Math.PI/2.2),dark);hair.position.y=.02;head.add(hair);
  const must=new T.Mesh(new T.BoxGeometry(.09,.02,.03),dark);must.position.set(0,-.04,.12);head.add(must);
  [-1,1].forEach(sx=>{const e=new T.Mesh(new T.SphereGeometry(.014,8,6),dark);e.position.set(sx*.045,.02,.118);head.add(e);
   const arm=new T.Mesh(new T.CylinderGeometry(.05,.045,.55,10),shirt);arm.position.set(sx*.29,1.15,.08);arm.rotation.x=-.5;sk.add(arm);
   const hand=new T.Mesh(new T.SphereGeometry(.05,10,8),skin);hand.position.set(sx*.29,.93,.25);sk.add(hand)});
  const lines=['Ahlan habibti! Take any snack you like.','Chipsy is only 25 piasters today!','Say hello to your mama for me.','Don\u2019t forget your change!'];let li=0,tt=0;
  const talk=()=>{sub.innerHTML='<b>Am Sayed:</b> '+lines[li++%lines.length];sub.classList.add('show');tt=2.8;try{const a=A();if(a)[220,260,200].forEach((f,i)=>{const o=a.createOscillator(),gn=a.createGain(),at=a.currentTime+i*.12;o.type='triangle';o.frequency.value=f;gn.gain.setValueAtTime(.05,at);gn.gain.exponentialRampToValueAtTime(.0001,at+.1);o.connect(gn).connect(a.destination);o.start(at);o.stop(at+.12)})}catch(e){}};
  sk.traverse(m=>{if(m.isMesh)m.userData.talk=talk});picks.push(...sk.children.filter(m=>m.isMesh),...head.children);
  let dOpen=0;const ring=()=>{dOpen=1;try{const a=A();if(a)[1568,2093].forEach((f,i)=>{const o=a.createOscillator(),gn=a.createGain(),at=a.currentTime+i*.08;o.type='triangle';o.frequency.value=f;gn.gain.setValueAtTime(.08,at);gn.gain.exponentialRampToValueAtTime(.0001,at+.5);o.connect(gn).connect(a.destination);o.start(at);o.stop(at+.55)})}catch(e){}};
  reg.traverse(m=>{if(m.isMesh)m.userData.talk=ring});picks.push(...reg.children);
  SHOPANIM.push((dt,now)=>{head.rotation.y=Math.sin(now/1300)*.35;head.position.y=1.68+Math.sin(now/500)*.005;if(tt>0){tt-=dt;head.rotation.x=Math.sin(now/90)*.06;if(tt<=0)sub.classList.remove('show')}
   dOpen=Math.max(0,dOpen-dt*.4);drawer.position.z=.02+Math.min(1,dOpen*3)*.2})}
 built=true;
}
function resize3d(){if(!R)return;const W=innerWidth,H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
addEventListener('resize',()=>{if(open){size2d();resize3d()}});

/* ---------- picking + the "do you want to eat it?" dialog ---------- */
const ray={r:null,v:null};let picking=-1,choice=0,pickStage='',showT=0;
const optY=root.querySelector('#optY'),optN=root.querySelector('#optN'),pickText=root.querySelector('#pickText');
function setChoice(c){choice=c;optY.setAttribute('aria-selected',c===0);optN.setAttribute('aria-selected',c===1)}
function startPick(i){
 if(picking>=0)return;picking=i;pickStage='ask';showT=0;sub.classList.remove('show');
 const [name,kind]=SN[i],[art,verb]=phr(i);
 showObj=productMesh(i);const P=productParts(i);const sc=.42/Math.max(P.h,P.w*.8)*Math.min(1,cam.aspect*1.25);showObj.scale.setScalar(sc);showObj.userData.sc=sc;
 showObj.position.set(cam.aspect<1?0:.04,cam.aspect<1?.04:0,-.62);cam.add(showObj);
 pickText.innerHTML=`It's ${art} <em>${name}</em>.<br>Do you want to ${verb} it?`;
 optY.style.display=optN.style.display='';setChoice(0);root.classList.add('picking');ding();
 setTimeout(()=>optY.focus({preventScroll:true}),30);
}
function answer(yes){
 if(pickStage!=='ask')return;const i=picking,[name,kind,,,st,note]=SN[i];
 pickStage='done';optY.style.display=optN.style.display='none';
 if(yes){(phr(i)[1]==='drink'?slurp:crunch)();pickText.innerHTML=`${phr(i)[1]==='drink'?'Glug glug!':'Crunch crunch!'} <em>${name}</em>${st?' \u00B7 '+st:''}.<br>${note}`;}
 else pickText.innerHTML=`You put the <em>${name}</em> back on the shelf.`;
 showT=0;showObj.userData.leave=yes?1:2;
 setTimeout(endPick,yes?4200:1600);
}
function endPick(){if(showObj){cam.remove(showObj);showObj=null}picking=-1;pickStage='';root.classList.remove('picking')}
optY.onclick=e=>{e.stopPropagation();setChoice(0);answer(true)};optN.onclick=e=>{e.stopPropagation();setChoice(1);answer(false)};
root.querySelector('#pickBox').addEventListener('click',e=>{if(pickStage==='done'){endPick()}});
function crunch(){const a=A();if(!a)return;for(let k=0;k<5;k++){const at=a.currentTime+k*.16;const b=a.createBuffer(1,a.sampleRate*.08,a.sampleRate),x=b.getChannelData(0);for(let n=0;n<x.length;n++)x[n]=(Math.random()*2-1)*Math.pow(1-n/x.length,2);
 const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='highpass';f.frequency.value=1800;g.gain.value=.5;s.connect(f).connect(g).connect(a.destination);s.start(at)}}
function slurp(){const a=A();if(!a)return;for(let k=0;k<3;k++){const at=a.currentTime+k*.28,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(220,at);o.frequency.exponentialRampToValueAtTime(520,at+.18);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.12,at+.03);g.gain.exponentialRampToValueAtTime(.0001,at+.22);o.connect(g).connect(a.destination);o.start(at);o.stop(at+.25)}}

/* ---------- input: drag to look, tap to pick, walk buttons ---------- */
let down=null,last=0,open=false,phase='',t0=0,raf=0;
function pickAt(e){const r=glc.getBoundingClientRect();if(!ray.r){ray.r=new T.Raycaster();ray.v=new T.Vector2()}
 ray.v.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.r.setFromCamera(ray.v,cam);
 const h=ray.r.intersectObjects(picks,false)[0];return h&&h.distance<4.6?(h.object.userData.talk||(h.object.userData.i!=null?h.object.userData.i:-1)):-1}
glc.addEventListener('pointerdown',e=>{if(phase!=='shop')return;down=[e.clientX,e.clientY,ST.yaw,ST.pitch];glc.setPointerCapture(e.pointerId);glc.style.cursor='grabbing'});
glc.addEventListener('pointermove',e=>{if(phase!=='shop')return;
 if(down&&picking<0){ST.yaw=down[2]+(e.clientX-down[0])*.005;ST.pitch=Math.max(-.6,Math.min(.5,down[3]+(e.clientY-down[1])*.004))}
 else if(!down&&picking<0&&e.pointerType==='mouse'){glc.style.cursor=(()=>{const q=pickAt(e);return typeof q==='function'||q>=0})()?'pointer':'grab'}});
glc.addEventListener('pointerup',e=>{if(!down)return;const moved=Math.hypot(e.clientX-down[0],e.clientY-down[1]);down=null;glc.style.cursor='grab';
 if(moved<7&&phase==='shop'){if(picking>=0){if(pickStage==='done')endPick();return}const i=pickAt(e);if(typeof i==='function')i();else if(i>=0)startPick(i)}});
function holdBtn(id,dir){const b=root.querySelector(id);const on=e=>{e.preventDefault();ST.walk=dir};const off=()=>{if(ST.walk===dir)ST.walk=0};
 b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);
 b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ST.z=Math.max(-5.8,Math.min(5.9,ST.z-dir*.8))}})}
holdBtn('#shopF',1);holdBtn('#shopB',-1);
addEventListener('keydown',e=>{if(!open||phase!=='shop')return;const k=e.key;
 if(picking>=0){if(pickStage==='ask'){if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();setChoice(choice?0:1);(choice?optN:optY).focus()}
   else if(k==='Enter'||k===' '){e.preventDefault();answer(choice===0)}else if(k==='Escape'){e.preventDefault();answer(false)}}
   else if(k==='Enter'||k==='Escape'){e.preventDefault();endPick()}e.stopPropagation();return}
 if(k==='ArrowUp'||k==='w'||k==='W')ST.walk=1;else if(k==='ArrowDown'||k==='s'||k==='S')ST.walk=-1;
 else if(k==='ArrowLeft'||k==='a'||k==='A')ST.turn=1;else if(k==='ArrowRight'||k==='d'||k==='D')ST.turn=-1;
 else if(k==='Escape'){e.preventDefault();close();return}else return;
 e.preventDefault();e.stopPropagation()},true);
addEventListener('keyup',e=>{if(!open)return;const k=e.key;if(['ArrowUp','ArrowDown','w','W','s','S'].includes(k))ST.walk=0;if(['ArrowLeft','ArrowRight','a','A','d','D'].includes(k))ST.turn=0},true);
const list=root.querySelector('#shopList');
SN.forEach((s,i)=>{const b=document.createElement('button');b.setAttribute('role','listitem');b.textContent=s[0];b.onclick=()=>startPick(i);list.appendChild(b)});

/* ---------- loop ---------- */
function render3d(dt,now){
 ST.yaw+=ST.turn*dt*1.6;
 if(ST.walk){const fx=-Math.sin(ST.yaw),fz=-Math.cos(ST.yaw);ST.z=Math.max(-5.8,Math.min(5.9,ST.z+fz*ST.walk*dt*1.8));}
 const bob=ST.walk?Math.sin(now/120)*.025:0;
 cam.position.set(0,1.55+bob,ST.z);cam.rotation.set(ST.pitch,ST.yaw,0,'YXZ');
 if(showObj){showT+=dt;const s=showObj.userData.sc,lv=showObj.userData.leave;
  let k=Math.min(1,showT/.35);k=1-Math.pow(1-k,3);
  if(lv===1){k=Math.max(0,1-showT/.6);}else if(lv===2){k=Math.max(0,1-showT/.5);showObj.position.y=-.02-showT*.6}
  showObj.scale.setScalar(s*Math.max(.001,k));showObj.rotation.set(Math.sin(now/900)*.12,Math.sin(now/1300)*.55+(lv===1?showT*8:0),Math.sin(now/700)*.06);
  if(!lv)showObj.position.y=-.02+Math.sin(now/600)*.015}
 SHOPANIM.forEach(f=>f(dt,now));
 R.render(scene,cam);
}
function loop(now){
 if(!open)return;const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
 if(phase==='in'){if(RM){drawTukTuk(1.2,1);tg.fillStyle=`rgba(5,0,3,${Math.min(1,t/TDUR)})`;tg.fillRect(0,0,trc.width,trc.height)}else drawTukTuk(t,1);if(t>TDUR){phase='shop';root.classList.add('inside');trc.style.opacity=0;startHum();
   sub.innerHTML='Welcome to the corner supermarket.<br>Tap a snack on the shelf.';sub.classList.add('show');setTimeout(()=>{if(picking<0)sub.classList.remove('show')},5500)}}
 else if(phase==='out'){if(RM){tg.setTransform(1,0,0,1,0,0);tg.fillStyle='#000';tg.fillRect(0,0,trc.width,trc.height);if(t>.3){finish();return}}else{drawTukTuk(t,-1);if(t>1.1){finish();return}}}
 if(built&&(phase==='shop'||phase==='in'))render3d(dt,now);
 raf=requestAnimationFrame(loop);
}
const reduce=false; // the door transition always plays; with 'reduce motion' it is a short still fade (RM)
async function openShop(){
 if(open)return;
 if(!window.THREE_LIB){try{window.THREE_LIB=await import('three')}catch(e){return}}
 open=true;window.__roomPaused=true;
 root.classList.add('on');root.classList.remove('inside','picking');trc.style.opacity=1;sub.classList.remove('show');
 size2d();t0=performance.now();last=t0;phase='in';
 const a=A();if(a){toktok(a.currentTime,TDUR);if(!RM){whoosh(a.currentTime+2.2,1.2);whoosh(a.currentTime+TDUR-.7,.9)}}
 raf=requestAnimationFrame(loop);
 if(!built){await new Promise(r=>setTimeout(r,60));buildScene()}
 ST.z=5.6;ST.yaw=-.55;ST.pitch=-.06;ST.walk=ST.turn=0;resize3d();
 setTimeout(()=>root.querySelector('#shopBack').focus({preventScroll:true}),TDUR*1000+50);
}
function close(){
 if(!open||phase==='out')return;stopHum();endPick();
 phase='out';root.classList.remove('inside');trc.style.opacity=1;t0=performance.now();sub.classList.remove('show');
 const a=A();if(a)whoosh(a.currentTime,.9);
}
function finish(){open=false;cancelAnimationFrame(raf);root.classList.remove('on','inside');window.__roomPaused=false;if(window.ROOM&&ROOM.duck)ROOM.duck(false)}
root.querySelector('#shopBack').onclick=close;
window.SHOP={open:async()=>{if(window.ROOM&&ROOM.duck)ROOM.duck(true);return openShop()},close};
})();
