/* The 90s - simple non-3D version, shown when the device cannot run the 3D room */
(function(){
const has3d=(()=>{try{const c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')))}catch(e){return false}})();
const css=`#fb90{position:fixed;inset:0;z-index:200;overflow:auto;background:#0c0b0e;color:#f1ecff;font:16px/1.6 Arial,Helvetica,sans-serif;-webkit-overflow-scrolling:touch}
#fb90 .in{max-width:980px;margin:0 auto;padding:28px 20px 60px}
#fb90 h1{font:900 clamp(40px,9vw,88px)/1 Impact,Arial Black,sans-serif;letter-spacing:1px;margin:8px 0}
#fb90 h1 span{color:#e8342a}
#fb90 h2{font:700 22px Arial;margin:28px 0 10px;color:#8dff3a}
#fb90 .why{background:#2a1416;border-left:4px solid #e8342a;padding:10px 14px;margin:14px 0}
#fb90 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
#fb90 figure{margin:0;background:#17151c;border:1px solid #2e2a36}
#fb90 img{display:block;width:100%;height:auto}
#fb90 figcaption{padding:8px 10px;font-size:14px;color:#cfc8dc}
#fb90 video{width:100%;background:#000}
#fb90 button{font:700 16px Arial;min-height:48px;padding:10px 18px;border-radius:10px;border:0;background:#ff2bd6;color:#fff;cursor:pointer;margin-top:10px}
#fb90 button:focus-visible{outline:3px solid #8dff3a;outline-offset:3px}
#fb90 ul{padding-left:20px}`;
window.SHOW_FALLBACK=function(reason){
 if(document.getElementById('fb90'))return;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 const d=document.createElement('div');d.id='fb90';d.setAttribute('role','main');
 const shots=[['welcome','The welcome page: a magic door asks "Are you ready to come back?"'],['room','The 90s bedroom: TV with old Egyptian ads, posters, toys'],['computer','The old computer with MyTube, a 2007-style video page'],['phone','The old phone on the bed with 19 funny messages'],['shelf','The bookcase and the TV: fishing game, stamps, story books, CDs'],['shop','The corner shop at night with Am Sayed']];
 d.innerHTML=`<div class="in"><div style="font:12px monospace;letter-spacing:2px;color:#a9a3b5">SIMPLE VERSION (NO 3D)</div><h1>THE <span>90s</span></h1><p>A time machine to an Egyptian childhood: old TV ads, an old computer, a Nokia-style phone, toys, CDs and the corner shop at night.</p>
 <div class="why">${reason} Here is a simple version you can read and watch.</div>
 ${has3d?'<button id="fbTry">Try the 3D room again</button>':''}
 <h2>What is inside</h2><div class="grid">${shots.map(([f,c])=>`<figure><img src="fb/${f}.jpg" alt="${c}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('')}</div>
 <h2>Watch two old ads</h2><div class="grid"><figure><video src="ads/kids.mp4" controls preload="none" playsinline></video><figcaption>Candy Shop (Melody)</figcaption></figure><figure><video src="ads/hossam.mp4" controls preload="none" playsinline></video><figcaption>Hossam Hassan – Mirinda</figcaption></figure></div>
 <h2>Things you can do in the 3D version</h2><ul><li>Turn on the TV with the remote and change between 34 old ads</li><li>Use an old Windows-style computer with photos and music videos</li><li>Read messages on an old phone</li><li>Open drawers, books and play with toys</li><li>Ride a tuk-tuk to the corner shop and "eat" old snacks</li></ul></div>`;
 document.body.appendChild(d);
 const w=document.getElementById('wel');if(w)w.style.display='none';
 const b=d.querySelector('#fbTry');if(b){b.onclick=()=>{location.reload()};b.focus({preventScroll:true})}
};
if(!has3d){window.__no3d=true;const go=()=>window.SHOW_FALLBACK('Your browser or device cannot show 3D graphics (WebGL is off or not supported).');if(document.body)go();else addEventListener('DOMContentLoaded',go)}
addEventListener('error',e=>{if(!window.__roomReady&&e&&e.message&&/three|import|module/i.test(e.message))window.SHOW_FALLBACK('The 3D part of the website could not load.')});
})();
