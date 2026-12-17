/* The 90s - welcome page: a magic pixel door in space, a swirling tunnel, then the room's own door */
(function(){
if(window.__no3d)return;
const css=`#wel{position:fixed;inset:0;z-index:90;background:#07061f;overflow:hidden;cursor:default;touch-action:manipulation}
#wel canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges}
#wel .msg{position:absolute;left:0;right:0;top:80%;text-align:center;font:clamp(12px,2.4vw,22px)/1.6 'Press Start 2P',monospace;color:#f1ecff;text-shadow:0 0 8px rgba(190,150,255,.8),2px 2px 0 #2a1060;pointer-events:none;padding:0 4vw}
#wel .msg i{font-style:normal;opacity:1;animation:wcur .8s steps(1) infinite}
#wel .hint{position:absolute;left:0;right:0;top:calc(80% + clamp(30px,5vw,48px));text-align:center;font:clamp(9px,1.5vw,13px) 'Press Start 2P',monospace;color:#b9a6ff;opacity:0;transition:opacity .6s;pointer-events:none}
#wel .hint.on{opacity:1;animation:wblink 1.2s steps(2) infinite}
#wel button.door{position:absolute;background:transparent;border:0;cursor:pointer;border-radius:40% 40% 0 0}
#wel button.door:focus-visible{outline:3px dashed #f2b632;outline-offset:4px}
#wel.go .msg,#wel.go .hint{opacity:0;transition:opacity .3s}
@keyframes wcur{50%{opacity:0}}@keyframes wblink{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){#wel .hint.on{animation:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const root=document.createElement('div');root.id='wel';root.setAttribute('role','dialog');root.setAttribute('aria-label','Welcome');
root.innerHTML='<canvas aria-hidden="true"></canvas><div class="msg" aria-live="polite"><span></span><i>_</i></div><div class="hint">tap the magic door</div><button class="door" aria-label="Open the magic door and go back to the 90s room"></button>';
document.body.appendChild(root);
const cv=root.querySelector('canvas'),g=cv.getContext('2d'),msgEl=root.querySelector('.msg span'),hint=root.querySelector('.hint'),btn=root.querySelector('button.door');
const lo=document.createElement('canvas'),lg=lo.getContext('2d');
let W=0,H=0,LW=0,LH=0,S=1,dpr=1;
function size(){dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;LH=Math.max(200,Math.min(300,Math.round(H/3)));S=H/LH;LW=Math.ceil(W/S);lo.width=LW;lo.height=LH;build()}
/* ---------- tiny audio ---------- */
let ac=null;const A=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();return ac}catch(e){return null}};
const note=(f,at,d,type='triangle',v=.06)=>{const a=A();if(!a)return;const o=a.createOscillator(),gn=a.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(.0001,a.currentTime+at);gn.gain.exponentialRampToValueAtTime(v,a.currentTime+at+.02);gn.gain.exponentialRampToValueAtTime(.0001,a.currentTime+at+d);o.connect(gn).connect(a.destination);o.start(a.currentTime+at);o.stop(a.currentTime+at+d+.05)};
const whoosh=(at,d,v=.25)=>{const a=A();if(!a)return;const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);const s=a.createBufferSource(),f=a.createBiquadFilter(),gn=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(300,a.currentTime+at);f.frequency.exponentialRampToValueAtTime(2400,a.currentTime+at+d);gn.gain.value=v;s.connect(f).connect(gn).connect(a.destination);s.start(a.currentTime+at)};
/* ---------- the pixel space scene (built once per size) ---------- */
let stars=[],sparks=[],neb=null,planets=[];
const R=(a,b)=>a+Math.random()*(b-a);
function build(){
 stars=[];for(let i=0;i<LW*LH/90;i++)stars.push([R(0,LW)|0,R(0,LH)|0,Math.random(),Math.random()<.15?'#ffd6ff':Math.random()<.2?'#9fd8ff':'#ffffff']);
 sparks=[];for(let i=0;i<Math.round(LW*LH/2200);i++)sparks.push([R(4,LW-4)|0,R(4,LH-4)|0,Math.random()*6,Math.random()<.5?'#ffffff':Math.random()<.5?'#ff9ff0':'#9fe0ff',Math.random()<.5]);
 neb=document.createElement('canvas');neb.width=LW;neb.height=LH;const n=neb.getContext('2d');
 const gr=n.createLinearGradient(0,0,0,LH);gr.addColorStop(0,'#0c0b33');gr.addColorStop(.5,'#151049');gr.addColorStop(1,'#0a0828');n.fillStyle=gr;n.fillRect(0,0,LW,LH);
 for(let k=0;k<9;k++){const cx=R(0,LW),cy=R(0,LH),rr=R(30,90);for(let i=0;i<rr*rr*.9;i++){const a=R(0,6.283),d=Math.pow(Math.random(),.6)*rr;const x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*.6;if((x+y)%2<1){n.fillStyle=Math.random()<.5?'#1d1660':'#241a72';n.fillRect(x|0,y|0,1,1)}}}
 const cx=LW/2,cy=LH*.42,u=LH/270;
 planets=[
  {x:cx-LH*.62,y:LH*.16,r:16*u,c:['#2c6a8a','#1b4a66','#103248'],kind:'p'},
  {x:cx-LH*.68,y:LH*.24,r:12*u,c:['#b04ad0','#8a2fb0','#6a1f90'],kind:'b'},
  {x:cx-LH*.36,y:LH*.12,r:8*u,c:['#8a3ac0','#6a2aa0','#4a1a80'],kind:'b'},
  {x:cx+LH*.52,y:LH*.35,r:10*u,c:['#3a6a90','#28506e','#18344a'],kind:'ring'},
  {x:cx+LH*.3,y:LH*.12,r:6*u,c:['#555066','#3a3648','#24212e'],kind:'p'},
  {x:cx-LH*.58,y:LH*.68,r:14*u,c:['#a03ab8','#7a2890','#581a70'],kind:'b'},
  {x:cx-LH*.44,y:LH*.86,r:9*u,c:['#7a9a90','#5a7a72','#3a5450'],kind:'p'},
  {x:cx+LH*.48,y:LH*.72,r:9*u,c:['#ff3aa8','#d01a80','#9a0a5a'],kind:'p'},
  {x:cx+LH*.62,y:LH*.18,r:7*u,c:['#7a3ab0','#5a2a90','#3a1a70'],kind:'b'}];
}
function disc(c,x,y,r,col){for(let yy=-r;yy<=r;yy++){const w=Math.floor(Math.sqrt(r*r-yy*yy));c.fillStyle=col;c.fillRect(Math.round(x-w),Math.round(y+yy),w*2+1,1)}}
function planet(c,p){const {x,y,r}=p;disc(c,x,y,r,p.c[0]);
 // dithered shadow on the lower right
 for(let yy=-r;yy<=r;yy++)for(let xx=-r;xx<=r;xx++){if(xx*xx+yy*yy>r*r)continue;const sh=(xx+yy)/(r*1.4);if(sh>.25&&((xx+yy)&1||sh>.6)){c.fillStyle=sh>.6?p.c[2]:p.c[1];c.fillRect(Math.round(x+xx),Math.round(y+yy),1,1)}}
 if(p.kind==='b'){c.fillStyle='rgba(255,255,255,.25)';c.fillRect(Math.round(x-r*.5),Math.round(y-r*.5),Math.max(1,r*.3|0),Math.max(1,r*.3|0))}
 if(p.kind==='ring'){c.fillStyle='#6a5ae0';for(let a=0;a<6.283;a+=.02){const rx=Math.cos(a)*r*2.1,ry=Math.sin(a)*r*.55;if(ry<0&&Math.abs(rx)<r*.9)continue;c.fillRect(Math.round(x+rx),Math.round(y+ry-r*.1),1,1);c.fillRect(Math.round(x+rx*.96),Math.round(y+ry*.96-r*.1),1,1)}}}
function galaxy(c,x,y,u,t){for(let i=0;i<260;i++){const arm=i%2,k=i/260,a=k*7+arm*Math.PI+t*.15,d=k*26*u;const px=x+Math.cos(a)*d*1.6,py=y+Math.sin(a)*d*.55;c.fillStyle=k<.25?'#ffffff':k<.5?'#ff7ae8':'#9a4ae0';c.fillRect(Math.round(px),Math.round(py),1,1)}
 disc(c,x,y,3*u,'#ff9af0');disc(c,x,y,1.5*u,'#ffffff');}
function sparkle(c,x,y,s,col){c.fillStyle=col;c.fillRect(x,y,1,1);if(s>1){c.fillRect(x-1,y,1,1);c.fillRect(x+1,y,1,1);c.fillRect(x,y-1,1,1);c.fillRect(x,y+1,1,1)}if(s>2){c.fillRect(x-2,y,1,1);c.fillRect(x+2,y,1,1);c.fillRect(x,y-2,1,1);c.fillRect(x,y+2,1,1)}}
function cloudBlob(c,x,y,r,col){disc(c,x,y,r,col)}
let doorRect={x:0,y:0,w:0,h:0};
function drawScene(t){const c=lg;c.imageSmoothingEnabled=false;c.drawImage(neb,0,0);
 for(const [x,y,p,col] of stars){const tw=Math.sin(t*2+p*20)>.6;c.fillStyle=col;c.globalAlpha=tw?1:.55;c.fillRect(x,y,1,1)}c.globalAlpha=1;
 for(const [x,y,p,col,cross] of sparks){const s=1+Math.floor((Math.sin(t*2.4+p)+1)*1.4);if(cross)sparkle(c,x,y,s,col);else{c.fillStyle=col;c.fillRect(x,y,1,1);if(s>2){c.fillRect(x-1,y-1,1,1);c.fillRect(x+1,y+1,1,1);c.fillRect(x+1,y-1,1,1);c.fillRect(x-1,y+1,1,1)}}}
 for(const p of planets)planet(c,p);
 const u0=LH/270,u=u0*1.45,cx=Math.round(LW/2),bob=Math.round(Math.sin(t*1.4)*2*u0),cy=Math.round(LH*.5)+bob;
 galaxy(c,cx+Math.min(LW*.36,LH*.7),LH*.7,u0,t);
 // glowing purple cloud under the door
 const cl=[[-34,8,16],[-18,12,18],[0,10,20],[20,13,17],[36,9,14],[-26,20,12],[12,22,14],[30,20,10],[-8,24,12]];
 c.globalAlpha=.35;for(const [x,y,r] of cl)cloudBlob(c,cx+x*u,cy+(y+6)*u,(r+7)*u,'#6a2cff');c.globalAlpha=1;
 for(const [x,y,r] of cl)cloudBlob(c,cx+x*u,cy+(y+6)*u,r*u,'#5a24e0');
 for(const [x,y,r] of cl)cloudBlob(c,cx+(x-2)*u,cy+(y+4)*u,r*.65*u,'#7a4cff');
 for(const [x,y,r] of cl)cloudBlob(c,cx+(x-3)*u,cy+(y+2)*u,r*.3*u,'#a88cff');
 // the arch door
 const dw=Math.round(34*u),dh=Math.round(48*u),dx=cx-Math.round(dw/2),dy=cy-dh;
 const skyG=c.createLinearGradient(0,dy,0,dy+dh);skyG.addColorStop(0,'#3a6ed8');skyG.addColorStop(1,'#6aa0f0');c.fillStyle=skyG;
 c.fillRect(dx,dy+Math.round(dw/2),dw,dh-Math.round(dw/2));disc(c,cx,dy+Math.round(dw/2),Math.round(dw/2),'#3a6ed8');
 for(let yy=0;yy<dw/2;yy++)for(let xx=-dw/2;xx<dw/2;xx++){} // (arch top already filled)
 // little white clouds drifting in the sky
 c.save();c.beginPath();c.rect(dx,dy,dw,dh);c.clip();
 [[.25,.32],[.7,.5],[.4,.72],[.8,.2]].forEach(([fx,fy],i)=>{const x=dx+((fx*dw+t*4*u*(i%2?1:.6))%(dw+14*u))-7*u,y=dy+fy*dh;c.fillStyle='#ffffff';c.fillRect(Math.round(x),Math.round(y),Math.round(9*u),Math.round(2*u));c.fillRect(Math.round(x+2*u),Math.round(y-2*u),Math.round(5*u),Math.round(2*u));c.fillStyle='#cfe0ff';c.fillRect(Math.round(x),Math.round(y+2*u),Math.round(9*u),Math.max(1,Math.round(u)))});c.restore();
 // columns + brick arch
 const colW=Math.round(5*u);[dx-colW+1,dx+dw-1].forEach(x=>{c.fillStyle='#d6d2f4';c.fillRect(x,dy+Math.round(dw/2),colW,dh-Math.round(dw/2));c.fillStyle='#9a94d8';c.fillRect(x+colW-Math.max(1,Math.round(u*1.5)),dy+Math.round(dw/2),Math.max(1,Math.round(u*1.5)),dh-Math.round(dw/2));
  c.fillStyle='#ece9ff';c.fillRect(x-1,dy+Math.round(dw/2),colW+2,Math.max(2,Math.round(2*u)));c.fillRect(x-1,dy+dh-Math.max(2,Math.round(2*u)),colW+2,Math.max(2,Math.round(2*u)));
  c.fillStyle='#b8b2ea';for(let yy=dy+Math.round(dw/2)+4*u;yy<dy+dh-3*u;yy+=Math.max(3,Math.round(4*u)))c.fillRect(x+Math.round(u),Math.round(yy),1,Math.max(1,Math.round(2*u)))});
 const ar=Math.round(dw/2)+colW-1;for(let a=Math.PI;a<=2*Math.PI+.001;a+=.012){for(let k=0;k<colW;k++){const r=ar-k,x=Math.round(cx+Math.cos(a)*r),y=Math.round(dy+Math.round(dw/2)+Math.sin(a)*r);c.fillStyle=k===0?'#ece9ff':(Math.floor(a*9)%2?'#d6d2f4':'#c4bff0');c.fillRect(x,y,1,1)}}
 doorRect={x:(dx-colW)*S,y:(dy-colW)*S,w:(dw+colW*2)*S,h:(dh+colW+12*u)*S};
 g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.drawImage(lo,0,0,LW*S*dpr,LH*S*dpr);
 // soft glow around the door (smooth, on top)
 const gx=cx*S*dpr,gy=(cy-dh*.5)*S*dpr,rg=g.createRadialGradient(gx,gy,0,gx,gy,dh*S*dpr*1.2);rg.addColorStop(0,'rgba(140,120,255,.18)');rg.addColorStop(1,'rgba(140,120,255,0)');g.fillStyle=rg;g.fillRect(0,0,cv.width,cv.height);
}
/* ---------- the swirling tunnel ---------- */
const TCOL=['#0e0a36','#1a1f7a','#2440c4','#3a6ae0','#5a3ad0','#7a3cd0','#2a2aa0','#3a8ae8','#4a24a8'];
let tStars=null;
function drawTunnel(p){ // p: 0..1
 const w=cv.width,h=cv.height,cx=w/2,cy=h/2,M=Math.hypot(w,h)*.6,N=56;
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#03021a';g.fillRect(0,0,w,h);
 const fly=p*16,rot=p*2.6;
 for(let i=0;i<=N;i++){const k=i-(fly%1),z=Math.max(.015,k/N);const r=M*.05/z;if(r>M*2.6)continue;const id=i+Math.floor(fly),ci=((id%TCOL.length)+TCOL.length)%TCOL.length;
  g.beginPath();const seg=72,ph=id*1.37;
  for(let s=0;s<=seg;s++){const a=s/seg*Math.PI*2;const aa=a+rot*(1+z*.6)+ph*.21;const wob=1+.07*Math.sin(a*3+ph)+.05*Math.sin(a*5-ph*1.3)+.035*Math.sin(a*11+ph*2.1)+.02*Math.sin(a*17-ph);const rr=r*wob;g[s?'lineTo':'moveTo'](cx+Math.cos(aa)*rr*1.12,cy+Math.sin(aa)*rr)}
  g.closePath();
  const gr=g.createRadialGradient(cx,cy,r*.72,cx,cy,r*1.08);gr.addColorStop(0,TCOL[ci]);gr.addColorStop(1,'#05031c');g.fillStyle=gr;g.fill();
  g.fillStyle=`rgba(3,2,20,${Math.min(.92,z*1.05)})`;g.fill(); // farther = darker
  g.lineWidth=Math.max(1,r*.012);g.strokeStyle=`rgba(150,190,255,${.35*(1-z)})`;g.stroke()}
 if(!tStars){tStars=[];for(let i=0;i<700;i++)tStars.push([Math.random()*6.283,Math.random(),Math.random()])}
 for(const [a,d0,b] of tStars){const d=((d0+p*1.8)%1);const r=Math.pow(d,2.2)*M*1.3;g.fillStyle=b<.3?'rgba(255,190,255,.75)':'rgba(190,225,255,.65)';const sz=Math.max(1,d*2.4*dpr);g.fillRect(cx+Math.cos(a+rot)*r*1.12,cy+Math.sin(a+rot)*r,sz,sz)}
 const hh=h*.06*(.35+.65*p*p);
 const hg=g.createRadialGradient(cx,cy,0,cx,cy,hh*2.6);hg.addColorStop(0,'rgba(0,0,0,.95)');hg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=hg;g.fillRect(0,0,w,h);
 roomDoor(cx,cy,hh,0,1);
}
function roomDoor(cx,cy,hh,open,alpha){ // the cream room door with panels and a gold knob; open 0..1
 const dh=hh*2,dw=dh*.44,x=cx-dw/2,y=cy-dh/2;g.save();g.globalAlpha=alpha;
 g.fillStyle='#3a2a1a';g.fillRect(x-dw*.08,y-dw*.08,dw*1.16,dh+dw*.08);
 const lg2=g.createLinearGradient(x,y,x,y+dh);lg2.addColorStop(0,'#fff6d8');lg2.addColorStop(1,'#ffd890');g.fillStyle=lg2;g.fillRect(x,y,dw,dh); // light behind
 const ww=dw*(1-open*.92);g.fillStyle='#e8e2d6';g.beginPath();g.moveTo(x,y);g.lineTo(x+ww,y+dh*.03*open);g.lineTo(x+ww,y+dh*(1-.03*open));g.lineTo(x,y+dh);g.closePath();g.fill();
 g.strokeStyle='rgba(120,100,80,.6)';g.lineWidth=Math.max(1,dw*.02);
 [[.1,.06,.8,.36],[.1,.5,.8,.42]].forEach(([fx,fy,fw,fh])=>{g.strokeRect(x+ww*fx,y+dh*fy,ww*fw,dh*fh)});
 g.fillStyle='#d9b36a';g.beginPath();g.arc(x+ww*.86,y+dh*.52,Math.max(1.5,dw*.05),0,7);g.fill();
 g.restore()}
/* ---------- flow ---------- */
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); // 'reduce motion': no zoom or tunnel, a short door fade
const MSG='Are you ready to come back?';let typed=0,phase='wait',t0=performance.now(),tGo=0,raf=0;
function loop(now){const t=(now-t0)/1000;
 if(phase==='wait'){drawScene(t);const n=Math.min(MSG.length,Math.floor(Math.max(0,t-.6)*18));if(n!==typed){typed=n;msgEl.textContent=MSG.slice(0,n);if(n%2&&n<MSG.length)note(880+n*10,0,.03,'square',.015)}if(window.__roomReady){if(hint.dataset.s!=='ok'){hint.dataset.s='ok';hint.textContent='tap the magic door';hint.style.animation=''}if(t>2.6)hint.classList.add('on')}else{hint.classList.add('on');hint.style.animation='none';const pc=Math.round((window.__roomProgress||0)*100);hint.textContent='loading the room… '+pc+'%';if(t>25&&!hint.dataset.fb){hint.dataset.fb=1;window.SHOW_FALLBACK&&window.SHOW_FALLBACK('The 3D room is taking too long to load on this device.')}}
  btn.style.left=doorRect.x+'px';btn.style.top=doorRect.y+'px';btn.style.width=doorRect.w+'px';btn.style.height=doorRect.h+'px'}
 else if(phase==='zoom'){const u=Math.min(1,(now-tGo)/900);drawScene(t);const s=1+u*u*5;const cx=doorRect.x+doorRect.w/2,cy=doorRect.y+doorRect.h*.45;
  g.setTransform(1,0,0,1,0,0);const img=g.getImageData?null:null; // zoom by redrawing the low-res buffer scaled around the door
  g.fillStyle='#05041a';g.fillRect(0,0,cv.width,cv.height);g.imageSmoothingEnabled=false;
  g.drawImage(lo,0,0,LW,LH,(cx-cx*s)*dpr,(cy-cy*s)*dpr,LW*S*s*dpr,LH*S*s*dpr);
  g.fillStyle=`rgba(120,170,255,${u*u})`;g.fillRect(0,0,cv.width,cv.height);
  if(u>=1){phase='tunnel';tGo=now}}
 else if(phase==='tunnel'){const u=Math.min(1,(now-tGo)/3800);drawTunnel(u);if(u<.12){g.fillStyle=`rgba(120,170,255,${1-u/.12})`;g.fillRect(0,0,cv.width,cv.height)}
  if(u>=1){phase='door';tGo=now}}
 else if(phase==='door'){const u=Math.min(1,(now-tGo)/(RM?900:1700));const w=cv.width,h=cv.height;g.setTransform(1,0,0,1,0,0);g.fillStyle='#05041a';g.fillRect(0,0,w,h);
  const grow=Math.min(1,u/.45),hh=h*.5*(0.12+grow*.85),op=u<.45?0:Math.min(1,(u-.45)/.35);roomDoor(w/2,h/2,hh,op,1);
  if(u>.7){root.style.opacity=String(1-(u-.7)/.3)}
  if(u>=1){finish();return}}
 raf=requestAnimationFrame(loop)}
function go(){if(phase!=='wait')return;if(!window.__roomReady){hint.classList.add('on');return}phase=RM?'door':'zoom';tGo=performance.now();root.classList.add('go');hint.classList.remove('on');btn.disabled=true;
 [523,659,784,1046,1318].forEach((f,i)=>note(f,i*.09,.35,'triangle',.05));if(!RM)whoosh(.6,3.6,.22);
 setTimeout(()=>{note(330,0,.12,'sine',.05);note(247,.12,.2,'sine',.05)},900+3800+500);}
function finish(){cancelAnimationFrame(raf);root.remove();window.__welcomeDone=true;removeEventListener('resize',size);}
btn.onclick=go;
root.addEventListener('click',e=>{if(phase!=='wait')return;const r=doorRect;if(e.clientX>=r.x&&e.clientX<=r.x+r.w&&e.clientY>=r.y&&e.clientY<=r.y+r.h)go()});
addEventListener('keydown',e=>{if(phase==='wait'&&document.getElementById('wel')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go()}});
addEventListener('resize',size);size();
window.__welDraw=(ph,u)=>{if(ph==='scene')drawScene(u);else if(ph==='tunnel')drawTunnel(u);else{const w=cv.width,h=cv.height;g.setTransform(1,0,0,1,0,0);g.fillStyle='#05041a';g.fillRect(0,0,w,h);const grow=Math.min(1,u/.45);roomDoor(w/2,h/2,h*.5*(0.12+grow*.85),u<.45?0:Math.min(1,(u-.45)/.35),1)}return cv.toDataURL('image/jpeg',.8)};
raf=requestAnimationFrame(loop);
})();
