/* The 90s - story books on the shelf (my own short retellings of old public-domain tales) */
(function(){
const fl=document.createElement('link');fl.rel='stylesheet';
fl.href='https://fonts.googleapis.com/css2?family=Lalezar&family=Tajawal:wght@500;700;800&family=Rubik:wght@500;700&display=swap';document.head.appendChild(fl);

/* ---------- little illustration kit (flat cut-paper style SVG) ---------- */
const sky=(c1,c2)=>`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="300" height="220" fill="url(#sk)"/>`;
const ground=(c,y=170)=>`<path d="M0 ${y}Q75 ${y-14} 150 ${y}T300 ${y}V220H0z" fill="${c}"/>`;
const sun=(x,y,r=18,c='#ffcf3a')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const moon=(x,y)=>`<circle cx="${x}" cy="${y}" r="16" fill="#fff6d0"/><circle cx="${x+7}" cy="${y-4}" r="14" fill="#1d2550"/>`;
const stars=()=>[...Array(14)].map((_,i)=>`<circle cx="${(i*67)%300}" cy="${(i*37)%90+8}" r="1.6" fill="#fff"/>`).join('');
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff"><circle cx="0" cy="0" r="12"/><circle cx="14" cy="-6" r="14"/><circle cx="30" cy="0" r="11"/><rect x="0" y="0" width="30" height="11"/></g>`;
const palm=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0Q2 -40 -2 -78" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#2f9a4a"><path d="M-2 -78Q-30 -86 -44 -66Q-24 -78 -2 -74z"/><path d="M-2 -78Q26 -90 42 -68Q20 -80 -2 -74z"/><path d="M-2 -78Q-14 -100 -34 -100Q-12 -92 -2 -76z"/><path d="M-2 -78Q12 -102 32 -100Q10 -92 -2 -76z"/></g></g>`;
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-34" width="8" height="34" fill="#8a5a2b"/><circle cx="0" cy="-46" r="22" fill="#3fa34d"/><circle cx="-14" cy="-36" r="14" fill="#2f8f3f"/><circle cx="14" cy="-38" r="14" fill="#47b356"/></g>`;
const person=(x,y,s,shirt,head='#c98a5a',hat='',flip=1)=>`<g transform="translate(${x} ${y}) scale(${s*flip} ${s})"><rect x="-4" y="-16" width="3" height="16" fill="#4a3324"/><rect x="2" y="-16" width="3" height="16" fill="#4a3324"/><path d="M-9 -16L-7 -44H8L10 -16z" fill="${shirt}"/><circle cx="0" cy="-52" r="9" fill="${head}"/>${hat}<circle cx="3" cy="-53" r="1.3" fill="#222"/></g>`;
const turban=`<path d="M-10 -56Q0 -70 10 -56Q0 -60 -10 -56z" fill="#fff"/><rect x="-10" y="-60" width="20" height="6" rx="3" fill="#f4efe0"/>`;
const beard=`<path d="M-6 -48Q0 -36 7 -48z" fill="#6b4a33"/>`;
const donkey=(x,y,s=1,flip=1)=>`<g transform="translate(${x} ${y}) scale(${s*flip} ${s})" fill="#9a8c80"><rect x="-26" y="-34" width="48" height="22" rx="10"/><rect x="-22" y="-14" width="5" height="14"/><rect x="-12" y="-14" width="5" height="14"/><rect x="8" y="-14" width="5" height="14"/><rect x="16" y="-14" width="5" height="14"/><path d="M16 -30L30 -50L40 -44L26 -24z"/><ellipse cx="36" cy="-44" rx="9" ry="6"/><path d="M28 -50L26 -64L32 -52zM33 -50L35 -64L37 -50z"/><circle cx="36" cy="-46" r="1.3" fill="#222"/><path d="M-26 -28Q-34 -24 -32 -14" stroke="#9a8c80" stroke-width="3" fill="none"/></g>`;
const hare=(x,y,s=1,flip=1,run=0)=>`<g transform="translate(${x} ${y}) scale(${s*flip} ${s})" fill="#d9cbb7"><ellipse cx="0" cy="-12" rx="16" ry="10"/><circle cx="14" cy="-22" r="8"/><ellipse cx="12" cy="-38" rx="3" ry="11" transform="rotate(${run?-30:-8} 12 -30)"/><ellipse cx="18" cy="-38" rx="3" ry="11" transform="rotate(${run?-20:6} 18 -30)"/><circle cx="17" cy="-23" r="1.4" fill="#222"/><circle cx="-16" cy="-14" r="4" fill="#fff"/><ellipse cx="${run?-10:-6}" cy="-2" rx="6" ry="3"/><ellipse cx="${run?12:8}" cy="-2" rx="5" ry="3"/></g>`;
const tortoise=(x,y,s=1,flip=1)=>`<g transform="translate(${x} ${y}) scale(${s*flip} ${s})"><ellipse cx="0" cy="-10" rx="20" ry="12" fill="#5c8a3a"/><path d="M-14 -12h28M-8 -20l-4 14M8 -20l4 14" stroke="#3f6626" stroke-width="2"/><circle cx="22" cy="-8" r="6" fill="#a9c47a"/><circle cx="24" cy="-9" r="1.2" fill="#222"/><rect x="-14" y="-3" width="6" height="5" fill="#a9c47a"/><rect x="8" y="-3" width="6" height="5" fill="#a9c47a"/></g>`;
const dove=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#f4f4f8"><ellipse cx="0" cy="0" rx="14" ry="8"/><circle cx="12" cy="-6" r="6"/><path d="M15 -6l6 2-6 1z" fill="#f2a33a"/><path d="M-4 -4Q-16 -22 -26 -16Q-14 -10 -4 2z" fill="#e3e3ee"/><path d="M-14 2l-10 4 4-8z"/><circle cx="13" cy="-7" r="1.1" fill="#222"/></g>`;
const ant=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#2a1a12"><circle cx="-6" cy="0" r="4"/><circle cx="0" cy="-1" r="3"/><circle cx="6" cy="-2" r="3.5"/><path d="M-6 3l-4 5M0 2l0 6M4 2l4 5M8 -5l4 -5" stroke="#2a1a12" stroke-width="1.2"/></g>`;
const waves=(y,c='#2f74c9')=>`<path d="M0 ${y}Q25 ${y-8} 50 ${y}T100 ${y}T150 ${y}T200 ${y}T250 ${y}T300 ${y}V220H0z" fill="${c}"/><path d="M0 ${y+18}Q25 ${y+10} 50 ${y+18}T100 ${y+18}T150 ${y+18}T200 ${y+18}T250 ${y+18}T300 ${y+18}V220H0z" fill="#245ea8"/>`;
const ship=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 -10H40L28 10H-28z" fill="#8a4a24"/><rect x="-2" y="-62" width="4" height="52" fill="#5a3418"/><path d="M2 -60Q30 -40 2 -16z" fill="#fff7e6"/><path d="M-2 -56Q-24 -40 -2 -22z" fill="#f2d3a0"/></g>`;
const cave=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-90 0Q-80 -110 0 -118Q80 -110 90 0z" fill="#a8774a"/><path d="M-36 0Q-34 -60 0 -64Q34 -60 36 0z" fill="#2a1a12"/></g>`;
const gold=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-22" y="-16" width="44" height="18" rx="3" fill="#8a4a24"/><path d="M-22 -16Q0 -34 22 -16z" fill="#a85e2c"/>${[...Array(9)].map((_,i)=>`<circle cx="${-18+i*4.5}" cy="${-18-(i%3)*3}" r="3.2" fill="#ffcf3a" stroke="#c9961a"/>`).join('')}</g>`;
const bigbird=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-60 -50 -120 -30Q-60 -20 -10 10z" fill="#7a5ab8"/><path d="M0 0Q60 -50 120 -30Q60 -20 10 10z" fill="#6a4aa8"/><ellipse cx="0" cy="6" rx="22" ry="14" fill="#8a6ac8"/><circle cx="18" cy="-4" r="9" fill="#8a6ac8"/><path d="M26 -4l12 3-12 4z" fill="#f2a33a"/><circle cx="20" cy="-6" r="1.6" fill="#fff"/></g>`;
const svg=inner=>`<svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${inner}</svg>`;

/* ---------- the stories ---------- */
const STORIES=[
{title:'\u062C\u062D\u0627 \u0648\u062D\u0645\u0627\u0631\u0647',en:'Goha and His Donkey',col:'#c23a2e',
 cover:svg(sky('#ffd98a','#ffeec2')+sun(250,40)+ground('#e2b56a')+palm(40,175,.9)+donkey(170,175,1.4)+person(120,175,1.4,'#2f6fb5','#c98a5a',turban+beard)),
 pages:[
 {ar:'\u0643\u0627\u0646 \u064A\u0627 \u0645\u0627 \u0643\u0627\u0646\u060C \u0643\u0627\u0646 \u0641\u064A\u0647 \u0631\u0627\u062C\u0644 \u0637\u064A\u0628 \u0627\u0633\u0645\u0647 \u062C\u062D\u0627. \u062E\u0631\u062C \u062C\u062D\u0627 \u0648\u0627\u0628\u0646\u0647 \u0627\u0644\u0635\u063A\u064A\u0631 \u0645\u0646 \u0627\u0644\u0628\u064A\u062A\u060C \u0648\u0645\u0639\u0627\u0647\u0645 \u062D\u0645\u0627\u0631\u0647\u0645 \u0627\u0644\u0631\u0645\u0627\u062F\u064A\u060C \u0631\u0627\u064A\u062D\u064A\u0646 \u0627\u0644\u0633\u0648\u0642.',en:'Once upon a time there was a kind man called Goha. One morning Goha and his little son went to the market with their grey donkey.',
  img:svg(sky('#9fd8ff','#e4f6ff')+sun(260,36)+cloud(40,40)+ground('#e2b56a')+donkey(175,180,1.1)+person(110,180,1.1,'#2f6fb5','#c98a5a',turban+beard)+person(140,180,.8,'#e0a20e'))},
 {ar:'\u0631\u0643\u0628 \u062C\u062D\u0627 \u0627\u0644\u062D\u0645\u0627\u0631 \u0648\u0645\u0634\u064A \u0627\u0628\u0646\u0647 \u062C\u0646\u0628\u0647. \u0642\u0627\u0644 \u0627\u0644\u0646\u0627\u0633: \u00AB\u064A\u0627 \u062E\u0633\u0627\u0631\u0629! \u0627\u0644\u0631\u0627\u062C\u0644 \u0627\u0644\u0643\u0628\u064A\u0631 \u0631\u0627\u0643\u0628 \u0648\u0627\u0644\u0648\u0644\u062F \u0627\u0644\u0635\u063A\u064A\u0631 \u0645\u0627\u0634\u064A!\u00BB \u0641\u0646\u0632\u0644 \u062C\u062D\u0627 \u0648\u0631\u0643\u0651\u0628 \u0627\u0628\u0646\u0647.',en:'Goha rode the donkey and his son walked. People said, "What a shame! The man rides and the little boy walks!" So Goha got down and let his son ride.',
  img:svg(sky('#9fd8ff','#e4f6ff')+ground('#e2b56a')+donkey(150,180,1.2)+person(150,152,.8,'#2f6fb5','#c98a5a',turban+beard)+person(70,180,.9,'#7a3b1e')+person(250,180,.9,'#3aa36b','#c98a5a','',-1))},
 {ar:'\u0642\u0627\u0644 \u0627\u0644\u0646\u0627\u0633: \u00AB\u064A\u0627 \u0639\u064A\u0628! \u0627\u0644\u0648\u0644\u062F \u0631\u0627\u0643\u0628 \u0648\u0623\u0628\u0648\u0647 \u0627\u0644\u0643\u0628\u064A\u0631 \u0645\u0627\u0634\u064A!\u00BB \u0641\u0631\u0643\u0628\u0648\u0627 \u0627\u0644\u0627\u062A\u0646\u064A\u0646. \u0642\u0627\u0644\u0648\u0627: \u00AB\u064A\u0627 \u062D\u0631\u0627\u0645! \u0627\u0644\u062D\u0645\u0627\u0631 \u0627\u0644\u063A\u0644\u0628\u0627\u0646 \u0634\u0627\u064A\u0644 \u0627\u062A\u0646\u064A\u0646!\u00BB',en:'People said, "How rude! The boy rides and his old father walks!" So they both rode. People said, "Poor donkey! It carries two!"',
  img:svg(sky('#9fd8ff','#e4f6ff')+ground('#e2b56a')+donkey(150,180,1.2)+person(140,152,.8,'#2f6fb5','#c98a5a',turban+beard)+person(162,152,.6,'#e0a20e')+person(250,180,.9,'#d64fa0','#c98a5a','',-1))},
 {ar:'\u0641\u0634\u0627\u0644 \u062C\u062D\u0627 \u0648\u0627\u0628\u0646\u0647 \u0627\u0644\u062D\u0645\u0627\u0631 \u0639\u0644\u0649 \u0643\u062A\u0627\u0641\u0647\u0645! \u0636\u062D\u0643 \u0627\u0644\u0646\u0627\u0633 \u0643\u0644\u0647\u0645. \u0642\u0627\u0644 \u062C\u062D\u0627: \u00AB\u0631\u0636\u0627 \u0627\u0644\u0646\u0627\u0633 \u063A\u0627\u064A\u0629 \u0644\u0627 \u062A\u064F\u062F\u0631\u0643.\u00BB \u0648\u0639\u0631\u0641 \u0625\u0646 \u0627\u0644\u0648\u0627\u062D\u062F \u064A\u0639\u0645\u0644 \u0627\u0644\u0635\u062D \u0648\u0645\u0627\u064A\u0633\u0645\u0639\u0634 \u0643\u0644\u0627\u0645 \u0643\u0644 \u0627\u0644\u0646\u0627\u0633.',en:'So Goha and his son carried the donkey! Everyone laughed. Goha said, "You can never please everyone." He learned to do what is right, not what everyone says.',
  img:svg(sky('#ffd98a','#fff1cc')+ground('#e2b56a')+person(110,180,1.1,'#2f6fb5','#c98a5a',turban+beard)+person(200,180,1,'#e0a20e')+`<g transform="rotate(180 155 120)">${donkey(155,120,1)}</g>`)}
 ]},
{title:'\u0627\u0644\u0623\u0631\u0646\u0628 \u0648\u0627\u0644\u0633\u0644\u062D\u0641\u0627\u0629',en:'The Hare and the Tortoise',col:'#2a4c8a',
 cover:svg(sky('#bfe7ff','#effaff')+sun(40,40)+ground('#7cc46a')+tree(260,175)+hare(110,178,1.8,1,1)+tortoise(200,178,1.6,-1)),
 pages:[
 {ar:'\u0641\u064A \u063A\u0627\u0628\u0629 \u062E\u0636\u0631\u0627\u060C \u0643\u0627\u0646 \u0641\u064A\u0647 \u0623\u0631\u0646\u0628 \u0633\u0631\u064A\u0639 \u0628\u064A\u062A\u0641\u0627\u062E\u0631 \u0637\u0648\u0644 \u0627\u0644\u0648\u0642\u062A: \u00AB\u0623\u0646\u0627 \u0623\u0633\u0631\u0639 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u063A\u0627\u0628\u0629!\u00BB \u0648\u0643\u0627\u0646 \u0641\u064A\u0647 \u0633\u0644\u062D\u0641\u0627\u0629 \u0647\u0627\u062F\u064A\u0629 \u0648\u0628\u0637\u064A\u0626\u0629.',en:'In a green forest lived a fast hare who always boasted, "I am the fastest in the forest!" There was also a calm, slow tortoise.',
  img:svg(sky('#bfe7ff','#effaff')+ground('#7cc46a')+tree(50,180)+tree(260,178,.8)+hare(140,182,1.6,1,1)+tortoise(210,182,1.2,-1))},
 {ar:'\u0642\u0627\u0644\u062A \u0627\u0644\u0633\u0644\u062D\u0641\u0627\u0629: \u00AB\u062A\u0639\u0627\u0644\u0649 \u0646\u062A\u0633\u0627\u0628\u0642!\u00BB \u0636\u062D\u0643 \u0627\u0644\u0623\u0631\u0646\u0628 \u062C\u0627\u0645\u062F \u0648\u0642\u0627\u0644: \u00AB\u0625\u0646\u062A\u064A\u061F \u0645\u0627\u0634\u064A!\u00BB \u0648\u0628\u062F\u0623 \u0627\u0644\u0633\u0628\u0627\u0642\u060C \u0648\u062C\u0631\u064A \u0627\u0644\u0623\u0631\u0646\u0628 \u0628\u0639\u064A\u062F \u0628\u0639\u064A\u062F.',en:'The tortoise said, "Let us race!" The hare laughed and said, "You? Fine!" The race began and the hare ran far, far away.',
  img:svg(sky('#bfe7ff','#effaff')+ground('#7cc46a')+`<rect x="20" y="150" width="4" height="30" fill="#fff"/><rect x="20" y="150" width="30" height="14" fill="#d8362b"/>`+hare(230,180,1.4,1,1)+tortoise(80,184,1.1))},
 {ar:'\u0641\u064A \u0646\u0635 \u0627\u0644\u0637\u0631\u064A\u0642\u060C \u0642\u0639\u062F \u0627\u0644\u0623\u0631\u0646\u0628 \u062A\u062D\u062A \u0634\u062C\u0631\u0629 \u0648\u0642\u0627\u0644: \u00AB\u0627\u0644\u0633\u0644\u062D\u0641\u0627\u0629 \u0644\u0633\u0647 \u0628\u0639\u064A\u062F\u060C \u0623\u0646\u0627\u0645 \u0634\u0648\u064A\u0629.\u00BB \u0648\u0646\u0627\u0645. \u0623\u0645\u0627 \u0627\u0644\u0633\u0644\u062D\u0641\u0627\u0629 \u0641\u0643\u0645\u0644\u062A \u062A\u0645\u0634\u064A\u060C \u062E\u0637\u0648\u0629 \u062E\u0637\u0648\u0629\u060C \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u062A\u0648\u0642\u0641.',en:'Halfway, the hare sat under a tree. "The tortoise is far behind, I will nap a little." He slept. The tortoise kept walking, step by step, without stopping.',
  img:svg(sky('#ffd2a6','#fff0dc')+ground('#7cc46a')+tree(200,178,1.4)+hare(200,182,1.3)+`<text x="228" y="130" font-size="18" fill="#2a4c8a" font-family="Rubik">z z z</text>`+tortoise(70,184,1.1))},
 {ar:'\u0635\u062D\u064A \u0627\u0644\u0623\u0631\u0646\u0628 \u0648\u062C\u0631\u064A \u0628\u0633\u0631\u0639\u0629\u060C \u0628\u0633 \u0644\u0642\u0649 \u0627\u0644\u0633\u0644\u062D\u0641\u0627\u0629 \u0639\u0646\u062F \u062E\u0637 \u0627\u0644\u0646\u0647\u0627\u064A\u0629! \u0643\u0633\u0628\u062A \u0627\u0644\u0633\u0644\u062D\u0641\u0627\u0629 \u0627\u0644\u0633\u0628\u0627\u0642. \u0648\u0639\u0631\u0641 \u0627\u0644\u0623\u0631\u0646\u0628 \u0625\u0646 \u0627\u0644\u0635\u0628\u0631 \u0648\u0627\u0644\u0634\u063A\u0644 \u0643\u0644 \u064A\u0648\u0645 \u0623\u062D\u0633\u0646 \u0645\u0646 \u0627\u0644\u062A\u0641\u0627\u062E\u0631.',en:'The hare woke and ran fast, but the tortoise was already at the finish line! The tortoise won. The hare learned that patience beats boasting.',
  img:svg(sky('#bfe7ff','#effaff')+ground('#7cc46a')+`<rect x="236" y="140" width="4" height="40" fill="#fff"/><rect x="236" y="140" width="34" height="16" fill="#d8362b"/><text x="242" y="152" font-size="10" fill="#fff" font-family="Rubik">END</text>`+tortoise(240,184,1.3)+hare(90,182,1.3,1,1))}
 ]},
{title:'\u0639\u0644\u064A \u0628\u0627\u0628\u0627',en:'Ali Baba',col:'#b0552a',
 cover:svg(sky('#ffb36b','#ffe2b8')+sun(250,46,22,'#fff1b0')+ground('#d9a560',178)+cave(150,180)+gold(150,180)+person(70,180,1.3,'#3b3f9e','#c98a5a',turban)),
 pages:[
 {ar:'\u0643\u0627\u0646 \u0641\u064A\u0647 \u062D\u0637\u0651\u0627\u0628 \u0641\u0642\u064A\u0631 \u0627\u0633\u0645\u0647 \u0639\u0644\u064A \u0628\u0627\u0628\u0627. \u0641\u064A \u064A\u0648\u0645 \u0648\u0647\u0648 \u0641\u064A \u0627\u0644\u062C\u0628\u0644\u060C \u0634\u0627\u0641 \u0623\u0631\u0628\u0639\u064A\u0646 \u062D\u0631\u0627\u0645\u064A \u0648\u0627\u0642\u0641\u064A\u0646 \u0642\u062F\u0627\u0645 \u0635\u062E\u0631\u0629 \u0643\u0628\u064A\u0631\u0629.',en:'There was a poor woodcutter named Ali Baba. One day in the mountains he saw forty thieves standing in front of a big rock.',
  img:svg(sky('#ffb36b','#ffe2b8')+ground('#d9a560',178)+cave(200,180)+tree(40,180,.9)+person(70,180,1,'#3b3f9e','#c98a5a',turban)+person(170,180,.9,'#222')+person(195,180,.9,'#333')+person(220,180,.9,'#222'))},
 {ar:'\u0642\u0627\u0644 \u0643\u0628\u064A\u0631 \u0627\u0644\u062D\u0631\u0627\u0645\u064A\u0629: \u00AB\u0627\u0641\u062A\u062D \u064A\u0627 \u0633\u0645\u0633\u0645!\u00BB \u0641\u0627\u062A\u0641\u062A\u062D\u062A \u0627\u0644\u0635\u062E\u0631\u0629. \u062F\u062E\u0644\u0648\u0627 \u0648\u062E\u0631\u062C\u0648\u0627\u060C \u0648\u0642\u0627\u0644: \u00AB\u0627\u0642\u0641\u0644 \u064A\u0627 \u0633\u0645\u0633\u0645!\u00BB \u0641\u0627\u062A\u0642\u0641\u0644\u062A \u062A\u0627\u0646\u064A.',en:'The chief thief said, "Open, Sesame!" and the rock opened. They went in and came out, and he said, "Close, Sesame!" and it closed again.',
  img:svg(sky('#ffb36b','#ffe2b8')+ground('#d9a560',178)+cave(150,180)+`<text x="150" y="40" text-anchor="middle" font-size="22" fill="#7a2c10" font-family="Lalezar">\u0627\u0641\u062A\u062D \u064A\u0627 \u0633\u0645\u0633\u0645!</text>`+person(80,180,1.1,'#222','#c98a5a',beard))},
 {ar:'\u0644\u0645\u0627 \u0645\u0634\u064A\u0648\u0627\u060C \u0642\u0631\u0651\u0628 \u0639\u0644\u064A \u0628\u0627\u0628\u0627 \u0648\u0642\u0627\u0644: \u00AB\u0627\u0641\u062A\u062D \u064A\u0627 \u0633\u0645\u0633\u0645!\u00BB \u0648\u062F\u062E\u0644\u060C \u0648\u0644\u0642\u0649 \u062C\u0648\u0647 \u062F\u0647\u0628 \u0648\u0644\u0648\u0644\u064A \u0648\u062D\u0627\u062C\u0627\u062A \u062A\u0644\u0645\u0639 \u0641\u064A \u0643\u0644 \u062D\u062A\u0629.',en:'When they left, Ali Baba came close and said, "Open, Sesame!" Inside he found gold and pearls shining everywhere.',
  img:svg(`<rect width="300" height="220" fill="#3a2414"/>`+gold(80,190)+gold(150,196)+gold(220,190)+`<circle cx="40" cy="60" r="20" fill="#ffcf3a" opacity=".25"/><circle cx="260" cy="50" r="26" fill="#ffcf3a" opacity=".2"/>`+person(150,170,1.1,'#3b3f9e','#c98a5a',turban))},
 {ar:'\u062E\u062F \u0639\u0644\u064A \u0628\u0627\u0628\u0627 \u062D\u0627\u062C\u0629 \u0635\u063A\u064A\u0631\u0629 \u0628\u0633\u060C \u0648\u0633\u0627\u0639\u062F \u0628\u064A\u0647\u0627 \u0627\u0644\u0646\u0627\u0633 \u0627\u0644\u0641\u0642\u0631\u0627 \u0641\u064A \u0628\u0644\u062F\u0647. \u0648\u0628\u0641\u0636\u0644 \u0630\u0643\u0627\u0621 \u0627\u0644\u062E\u062F\u0627\u0645\u0629 \u0627\u0644\u0634\u0627\u0637\u0631\u0629 \u0645\u0631\u062C\u0627\u0646\u0629\u060C \u0627\u062A\u063A\u0644\u0628\u0648\u0627 \u0639\u0644\u0649 \u0627\u0644\u062D\u0631\u0627\u0645\u064A\u0629 \u0648\u0639\u0627\u0634\u0648\u0627 \u0641\u064A \u0623\u0645\u0627\u0646.',en:'Ali Baba took only a little and used it to help the poor people of his town. Thanks to the clever servant Morgiana, the thieves were beaten and everyone lived safely.',
  img:svg(sky('#9fd8ff','#e4f6ff')+ground('#e2b56a')+palm(260,180,.8)+person(100,180,1.1,'#3b3f9e','#c98a5a',turban)+person(150,180,1,'#d64fa0','#c98a5a',`<path d="M-11 -54Q0 -70 11 -54V-40H-11z" fill="#7a2c6a"/>`)+person(200,180,.8,'#e0a20e'))}
 ]},
{title:'\u0627\u0644\u062D\u0645\u0627\u0645\u0629 \u0648\u0627\u0644\u0646\u0645\u0644\u0629',en:'The Dove and the Ant',col:'#e0a20e',
 cover:svg(sky('#c7f0ff','#f2fbff')+sun(250,40)+ground('#7cc46a',182)+tree(70,184,1.6)+dove(170,80,2)+ant(200,186,2.4)),
 pages:[
 {ar:'\u0641\u064A \u064A\u0648\u0645 \u062D\u0631\u060C \u0646\u0632\u0644\u062A \u0646\u0645\u0644\u0629 \u0635\u063A\u064A\u0631\u0629 \u062A\u0634\u0631\u0628 \u0645\u0646 \u0627\u0644\u0646\u0647\u0631. \u0641\u062C\u0623\u0629 \u062C\u062A \u0645\u0648\u062C\u0629 \u0648\u0634\u0627\u0644\u062A\u0647\u0627\u060C \u0648\u0628\u0642\u062A \u0627\u0644\u0646\u0645\u0644\u0629 \u062A\u0642\u0648\u0644: \u00AB\u0627\u0644\u062D\u0642\u0648\u0646\u064A! \u0627\u0644\u062D\u0642\u0648\u0646\u064A!\u00BB',en:'On a hot day, a little ant went to drink from the river. Suddenly a wave carried her away. "Help! Help!" she cried.',
  img:svg(sky('#c7f0ff','#f2fbff')+ground('#7cc46a',120)+waves(140,'#4fa3e0')+ant(150,150,2.2)+tree(260,124,1))},
 {ar:'\u0634\u0627\u0641\u062A\u0647\u0627 \u062D\u0645\u0627\u0645\u0629 \u0628\u064A\u0636\u0627 \u0641\u0648\u0642 \u0627\u0644\u0634\u062C\u0631\u0629. \u0642\u0637\u0641\u062A \u0648\u0631\u0642\u0629 \u0634\u062C\u0631 \u0648\u0631\u0645\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u064A\u0629. \u0637\u0644\u0639\u062A \u0627\u0644\u0646\u0645\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0648\u0631\u0642\u0629 \u0648\u0648\u0635\u0644\u062A \u0627\u0644\u0634\u0637 \u0628\u0627\u0644\u0633\u0644\u0627\u0645\u0629.',en:'A white dove in a tree saw her. She picked a leaf and dropped it in the water. The ant climbed on the leaf and reached the bank safely.',
  img:svg(sky('#c7f0ff','#f2fbff')+ground('#7cc46a',120)+waves(140,'#4fa3e0')+`<ellipse cx="150" cy="146" rx="22" ry="7" fill="#3fa34d"/>`+ant(150,142,1.8)+tree(250,124,1.2)+dove(240,60,1.3))},
 {ar:'\u0628\u0639\u062F \u0623\u064A\u0627\u0645\u060C \u062C\u0647 \u0635\u064A\u0627\u062F \u0648\u0645\u0639\u0627\u0647 \u0634\u0628\u0643\u0629 \u0639\u0627\u064A\u0632 \u064A\u0635\u0637\u0627\u062F \u0627\u0644\u062D\u0645\u0627\u0645\u0629. \u0634\u0627\u0641\u062A\u0647 \u0627\u0644\u0646\u0645\u0644\u0629 \u0648\u0642\u0627\u0644\u062A: \u00AB\u0644\u0627\u0632\u0645 \u0623\u0633\u0627\u0639\u062F \u0635\u0627\u062D\u0628\u062A\u064A!\u00BB',en:'Days later, a hunter came with a net to catch the dove. The ant saw him and said, "I must help my friend!"',
  img:svg(sky('#c7f0ff','#f2fbff')+ground('#7cc46a',182)+tree(220,184,1.5)+dove(222,100,1.2)+person(110,184,1.3,'#5a4a3a','#c98a5a')+`<path d="M120 120l40 -30l10 14l-40 30z" fill="none" stroke="#6b4a33" stroke-width="2" stroke-dasharray="4 3"/>`+ant(100,190,1.8))},
 {ar:'\u0642\u0631\u0635\u062A \u0627\u0644\u0646\u0645\u0644\u0629 \u0627\u0644\u0635\u064A\u0627\u062F \u0641\u064A \u0631\u062C\u0644\u0647! \u0635\u0631\u062E \u00AB\u0622\u064A!\u00BB \u0648\u0648\u0642\u0639\u062A \u0627\u0644\u0634\u0628\u0643\u0629\u060C \u0648\u0637\u0627\u0631\u062A \u0627\u0644\u062D\u0645\u0627\u0645\u0629 \u0628\u0639\u064A\u062F. \u0648\u0627\u0644\u062E\u064A\u0631 \u0627\u0644\u0644\u064A \u0628\u062A\u0639\u0645\u0644\u0647 \u0639\u0645\u0631\u0647 \u0645\u0627 \u0628\u064A\u0636\u064A\u0639.',en:'The ant bit the hunter\u2019s foot! "Ouch!" he shouted and dropped the net, and the dove flew away. A good deed is never lost.',
  img:svg(sky('#c7f0ff','#f2fbff')+ground('#7cc46a',182)+person(120,184,1.3,'#5a4a3a','#c98a5a')+`<text x="140" y="100" font-size="22" fill="#d8362b" font-family="Rubik">!</text>`+dove(230,50,1.4)+ant(112,188,1.8))}
 ]},
{title:'\u0627\u0644\u0633\u0646\u062F\u0628\u0627\u062F \u0627\u0644\u0628\u062D\u0631\u064A',en:'Sinbad the Sailor',col:'#1aa39a',
 cover:svg(sky('#1d2550','#3a4a8a')+moon(250,46)+stars()+waves(160)+ship(140,162,1.6)),
 pages:[
 {ar:'\u0643\u0627\u0646 \u0627\u0644\u0633\u0646\u062F\u0628\u0627\u062F \u0628\u062D\u0651\u0627\u0631 \u0634\u062C\u0627\u0639 \u0628\u064A\u062D\u0628 \u0627\u0644\u0633\u0641\u0631. \u0631\u0643\u0628 \u0645\u0631\u0643\u0628 \u0643\u0628\u064A\u0631\u0629 \u0648\u0637\u0644\u0639 \u0641\u064A \u0627\u0644\u0628\u062D\u0631 \u064A\u062F\u0648\u0651\u0631 \u0639\u0644\u0649 \u0645\u063A\u0627\u0645\u0631\u0627\u062A \u062C\u062F\u064A\u062F\u0629.',en:'Sinbad was a brave sailor who loved to travel. He sailed a big ship out to sea, looking for new adventures.',
  img:svg(sky('#8fd3ff','#dff4ff')+sun(50,40)+cloud(200,40)+waves(150)+ship(160,152,1.3))},
 {ar:'\u0648\u0642\u0641\u0648\u0627 \u0639\u0646\u062F \u062C\u0632\u064A\u0631\u0629 \u0635\u063A\u064A\u0631\u0629 \u062E\u0636\u0631\u0627 \u0648\u0648\u0644\u0651\u0639\u0648\u0627 \u0646\u0627\u0631. \u0641\u062C\u0623\u0629 \u0627\u0644\u062C\u0632\u064A\u0631\u0629 \u0627\u062A\u0647\u0632\u0651\u062A! \u0637\u0644\u0639\u062A \u0645\u0634 \u062C\u0632\u064A\u0631\u0629\u060C \u062F\u064A \u062D\u0648\u062A \u0643\u0628\u064A\u0631 \u0642\u0648\u064A!',en:'They stopped at a small green island and lit a fire. Suddenly the island shook! It was not an island, it was a huge whale!',
  img:svg(sky('#8fd3ff','#dff4ff')+waves(150)+`<ellipse cx="150" cy="150" rx="110" ry="34" fill="#4a5a7a"/><circle cx="220" cy="140" r="4" fill="#fff"/><path d="M60 118q-10 -30 6 -40q2 18 -6 40z" fill="#9fe3ff"/>`+palm(130,132,.6)+`<path d="M160 128l6 -14l6 14z" fill="#ff8a1f"/>`+person(110,134,.7,'#1aa39a'))},
 {ar:'\u0627\u062A\u0634\u062F \u0627\u0644\u0633\u0646\u062F\u0628\u0627\u062F \u0644\u062C\u0632\u064A\u0631\u0629 \u062A\u0627\u0646\u064A\u0629\u060C \u0648\u0644\u0642\u0649 \u0637\u064A\u0631 \u0639\u0645\u0644\u0627\u0642 \u0627\u0633\u0645\u0647 \u0627\u0644\u0631\u064F\u0651\u062E. \u0645\u0633\u0643 \u0631\u062C\u0644\u0647\u060C \u0648\u0637\u0627\u0631 \u0628\u064A\u0647 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0627\u0628!',en:'Sinbad reached another island and found a giant bird called the Rukh. He held on to its leg, and it flew him above the clouds!',
  img:svg(sky('#9fd8ff','#e9f7ff')+cloud(30,160,1.2)+cloud(220,180,1.4)+bigbird(150,80,1.1)+person(150,140,.8,'#1aa39a'))},
 {ar:'\u0628\u0639\u062F \u0645\u063A\u0627\u0645\u0631\u0627\u062A \u0643\u062A\u064A\u0631\u060C \u0631\u062C\u0639 \u0627\u0644\u0633\u0646\u062F\u0628\u0627\u062F \u0628\u064A\u062A\u0647 \u0641\u064A \u0628\u063A\u062F\u0627\u062F\u060C \u0648\u062D\u0643\u0649 \u0644\u0635\u062D\u0627\u0628\u0647 \u0643\u0644 \u0627\u0644\u0644\u064A \u0634\u0627\u0641\u0647.',en:'After many adventures, Sinbad came home to Baghdad and told his friends everything he saw. And that is the end of our story!',
  img:svg(sky('#ffb36b','#ffe2b8')+ground('#e2b56a')+`<g fill="#c98a5a"><rect x="30" y="110" width="60" height="70"/><path d="M30 110Q60 70 90 110z"/><rect x="210" y="100" width="70" height="80"/><circle cx="245" cy="100" r="22"/></g>`+person(130,182,1.1,'#1aa39a')+person(165,182,.9,'#e0a20e','#c98a5a','',-1)+person(190,182,.9,'#d64fa0','#c98a5a','',-1))}
 ]}
];

/* ---------- UI ---------- */
const css=document.createElement('style');css.textContent=`
#bookX{position:fixed;inset:0;z-index:100001;display:none;align-items:center;justify-content:center;background:rgba(20,12,8,.72);backdrop-filter:blur(3px);font-family:Tajawal,sans-serif}
#bookX.on{display:flex}
#bookX .bk{position:relative;width:min(94vw,980px,calc((100vh - 150px)*1.515));aspect-ratio:2/1.32;perspective:2200px}
#bookX .spread{position:absolute;inset:0;display:flex;flex-direction:row-reverse;border-radius:10px;background:var(--bc);padding:12px;box-shadow:0 30px 60px rgba(0,0,0,.5);transform-style:preserve-3d}
#bookX .pg{flex:1;min-width:0;background:#fbf3df;position:relative;overflow:hidden;background-image:linear-gradient(90deg,rgba(0,0,0,.08),transparent 8%,transparent 92%,rgba(0,0,0,.06))}
#bookX .pg.r{border-radius:2px 8px 8px 2px}#bookX .pg.l{border-radius:8px 2px 2px 8px}
#bookX .pg svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#bookX .pg.l .frame{position:absolute;left:18px;right:18px;top:50%;transform:translateY(-50%);aspect-ratio:300/220;max-height:calc(100% - 36px);margin:auto;border-radius:6px;overflow:hidden;box-shadow:0 0 0 4px #fff,0 3px 10px rgba(0,0,0,.25)}
#bookX .txt{position:absolute;inset:0;padding:clamp(18px,4vw,48px);display:flex;flex-direction:column;justify-content:center;gap:16px;color:#3a2414}
#bookX .txt p{margin:0;font-weight:700;font-size:clamp(17px,2.2vw,27px);line-height:1.85}
#bookX .txt[dir=ltr] p{font-family:Rubik,sans-serif;font-weight:500;line-height:1.6;font-size:clamp(16px,2vw,24px)}
#bookX .pn{position:absolute;bottom:10px;left:0;right:0;text-align:center;font:700 14px Rubik;color:#a08a6a}
#bookX .cov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;padding:20px;gap:10px;background:var(--bc)}
#bookX .cov h2{margin:0;font:400 clamp(40px,6vw,76px)/1.1 Lalezar,sans-serif;text-shadow:0 4px 0 rgba(0,0,0,.25)}
#bookX .cov .ser{font:700 clamp(13px,1.4vw,16px) Rubik;letter-spacing:.12em;background:#fff;color:var(--bc);padding:6px 14px;border-radius:20px}
#bookX .cov .en{font:700 clamp(15px,1.6vw,19px) Rubik;opacity:.9}
#bookX .end{font:400 clamp(26px,3.4vw,40px) Lalezar;color:#c23a2e;text-align:center}
#bookX .ctr{position:absolute;left:0;right:0;bottom:-64px;display:flex;justify-content:center;gap:12px}
#bookX button{min-height:48px;min-width:48px;border:0;border-radius:26px;padding:0 20px;font:700 16px Rubik,Tajawal,sans-serif;background:#fbf3df;color:#3a2414;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.35)}
#bookX button:disabled{opacity:.4;cursor:default}
#bookX button:focus-visible{outline:3px solid #ffd23f;outline-offset:3px}
#bookX .x{position:absolute;top:-58px;right:0}
#bookX .lang{position:absolute;top:-58px;left:0}
#bookX .flip{animation:flip .5s ease-in-out}
#bookX .flipb{animation:flipb .5s ease-in-out}
@keyframes flip{0%{transform:rotateY(0)}49%{transform:rotateY(-88deg)}51%{transform:rotateY(88deg)}100%{transform:rotateY(0)}}
@keyframes flipb{0%{transform:rotateY(0)}49%{transform:rotateY(88deg)}51%{transform:rotateY(-88deg)}100%{transform:rotateY(0)}}
@media (max-width:720px),(max-aspect-ratio:1/1){
 #bookX .bk{width:min(92vw,520px);aspect-ratio:auto;height:min(72vh,820px)}
 #bookX .spread{flex-direction:column-reverse}
 #bookX .pg.l{flex:0 0 44%;border-radius:8px 8px 2px 2px}#bookX .pg.r{border-radius:2px 2px 8px 8px}
 #bookX .pg.l .frame{left:12px;right:12px;height:calc(100% - 24px);aspect-ratio:auto}
 #bookX .txt{padding:18px 20px 34px;justify-content:flex-start}
}
@media (prefers-reduced-motion:reduce){#bookX .flip,#bookX .flipb{animation:none}}
`;document.head.appendChild(css);
const root=document.createElement('div');root.id='bookX';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
root.innerHTML=`<div class="bk"><button class="lang" id="bkLang">English</button><button class="x" id="bkX" aria-label="Close the book">\u2715</button>
<div class="spread" id="bkS"><div class="pg r" id="bkR"></div><div class="pg l" id="bkL"></div></div>
<div class="ctr"><button id="bkPrev" aria-label="Previous page">\u25B6 \u0627\u0644\u0633\u0627\u0628\u0642</button><button id="bkNext" aria-label="Next page">\u0627\u0644\u062A\u0627\u0644\u064A \u25C0</button></div></div>`;
document.body.appendChild(root);
const $=id=>root.querySelector('#'+id);
let cur=0,page=0,en=false,lastFocus=null;
function render(){
 const s=STORIES[cur],n=s.pages.length;root.querySelector('.bk').style.setProperty('--bc',s.col);root.setAttribute('aria-label',s.en);
 const R=$('bkR'),Lp=$('bkL');
 $('bkLang').textContent=en?'\u0639\u0631\u0628\u064A':'English';
 if(page===0){
  R.innerHTML=`<div class="cov"><span class="ser">${en?'OLD STORIES':'\u062D\u0648\u0627\u062F\u064A\u062A \u0632\u0645\u0627\u0646'}</span><h2 ${en?'':'lang="ar"'}>${en?s.en:s.title}</h2><span class="en">${en?s.title:s.en}</span></div>`;
  Lp.innerHTML=`<div class="frame">${s.cover}</div>`;
 }else{
  const p=s.pages[page-1],last=page===n;
  R.innerHTML=`<div class="txt" dir="${en?'ltr':'rtl'}" ${en?'lang="en"':'lang="ar"'}><p>${en?p.en:p.ar}</p>${last?`<div class="end" lang="ar">\u0648\u0627\u0644\u062A\u0648\u062A\u0629 \u0627\u0644\u062A\u0648\u062A\u0629\u2026 \u062E\u0644\u0635\u062A \u0627\u0644\u062D\u062F\u0648\u062A\u0629</div>`:''}</div><div class="pn">${page} / ${n}</div>`;
  Lp.innerHTML=`<div class="frame">${p.img}</div>`;
 }
 $('bkPrev').disabled=page===0;$('bkNext').disabled=page===n;
}
function rustle(){try{const a=window.__bookAC||(window.__bookAC=new (window.AudioContext||window.webkitAudioContext)());a.resume();const b=a.createBuffer(1,a.sampleRate*.25,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length)*.5;
 const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=2500;f.Q.value=.7;g.gain.value=.35;s.connect(f).connect(g).connect(a.destination);s.start()}catch(e){}}
function go(d){const n=STORIES[cur].pages.length,np=Math.max(0,Math.min(n,page+d));if(np===page)return;
 const S=$('bkS');S.classList.remove('flip','flipb');void S.offsetWidth;S.classList.add(d>0?'flip':'flipb');rustle();
 setTimeout(()=>{page=np;render()},matchMedia('(prefers-reduced-motion: reduce)').matches?0:250)}
$('bkNext').onclick=()=>go(1);$('bkPrev').onclick=()=>go(-1);
$('bkLang').onclick=()=>{en=!en;render()};
$('bkX').onclick=close;
root.addEventListener('click',e=>{if(e.target===root)close()});
let sx=null;root.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
root.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)go(en?(dx<0?1:-1):(dx>0?1:-1))}); // Arabic book: swipe right = next page
addEventListener('keydown',e=>{if(!root.classList.contains('on'))return;
 if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();go(en?-1:1)}
 else if(e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();go(en?1:-1)}
 else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
 else if(e.key==='Tab'){const f=[...root.querySelectorAll('button:not(:disabled)')];const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}},true);
function open(i){cur=((i%STORIES.length)+STORIES.length)%STORIES.length;page=0;lastFocus=document.activeElement;render();root.classList.add('on');rustle();setTimeout(()=>$('bkNext').focus({preventScroll:true}),30)}
function close(){root.classList.remove('on');if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
window.BOOKS={open,close,titles:STORIES.map(s=>s.en)};
})();
