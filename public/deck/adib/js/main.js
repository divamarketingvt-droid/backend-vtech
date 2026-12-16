/* ADIB proposal deck */
{
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const G=window.gsap,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,motion=!!G&&!calm;

/* ---------- Sample reports ---------- */
const R=[['Verifitech Brand','Teal and lime, on-brand and friendly',8,'#19c2c0'],['Corporate Navy','Classic and formal',2,'#0c2a4d'],['Modern Dashboard','Clean and data-led',4,'#2563eb'],['Minimal Editorial','Elegant and understated',6,'#e2531a'],['Executive Dark and Gold','Premium and boardroom',10,'#c9a227'],['Risk Heatmap','Traffic-light, risk-focused',12,'#b3381d'],['Journey Indigo','Modern and process-oriented',14,'#4f46e5']];
const pg=n=>String(n).padStart(2,'0');let sel=0;
$('#pick').innerHTML=R.map((r,i)=>`<button data-i="${i}"><i style="background:${r[3]}"></i><span><b>${r[0]}</b><span>${r[1]}</span></span></button>`).join('');
const pics=$$('#pv img'),V=$('#view');
const choose=(i,first)=>{sel=(i+R.length)%R.length;$$('#pick button').forEach((b,k)=>b.setAttribute('aria-pressed',k===sel));
 pics.forEach((im,k)=>{im.src=`reports/t${pg(R[sel][2]+k)}.webp`;im.alt=`${R[sel][0]} sample report, page ${k+1}`});
 $('#open').textContent=`Open the ${R[sel][0]} report`;
 if(motion&&!first)G.fromTo(pics,{opacity:0},{opacity:1,duration:.4,overwrite:'auto'})};
const fill=()=>{$('#vt').textContent=`${R[sel][0]}, sample with illustrative data`;$('#vp').innerHTML=[0,1].map(k=>`<img src="reports/p${pg(R[sel][2]+k)}.webp" width="1405" height="1988" alt="${R[sel][0]} sample report, page ${k+1}">`).join('');V.scrollTop=0};
choose(0,true);
$('#pick').onclick=e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.i)};
$('#pv').onclick=$('#open').onclick=()=>{fill();V.showModal();document.documentElement.style.overflow='hidden'};
$('#vx').onclick=()=>V.close();V.addEventListener('close',()=>{document.documentElement.style.overflow=''});
$('#vp1').onclick=()=>{choose(sel-1);fill()};$('#vn').onclick=()=>{choose(sel+1);fill()};
addEventListener('load',()=>R.forEach(r=>[0,1].forEach(k=>{new Image().src=`reports/t${pg(r[2]+k)}.webp`})));

/* ---------- Slide positions (summed from heights, since sticky offsets move) ---------- */
const S=$$('.slide');let P=[],stops=[],vh=innerHeight;
if(motion)document.documentElement.classList.add('on');
const layout=()=>{vh=document.documentElement.clientHeight;let y=0;P=[];stops=[];
 S.forEach(s=>{const h=s.offsetHeight,over=h-vh;s.style.top=Math.min(0,-over)+'px';P.push(Math.round(y));stops.push(Math.round(y));
  if(over>16){const n=Math.ceil(over/(vh*.72));for(let k=1;k<=n;k++)stops.push(Math.round(y+over*k/n))}
  y+=h})};
layout();

/* ---------- Navigation ---------- */
$('#nav').innerHTML=S.map((s,i)=>`<a href="#${s.id}" data-go="${i}">${s.dataset.t}</a>`).slice(1).join('');
let moving=false,tw=null,goal=0;
const to=y=>{y=Math.max(0,Math.min(y,document.documentElement.scrollHeight-vh));goal=y;tw?.kill();
 if(!motion){scrollTo(0,y);return}
 const o={y:scrollY};moving=true;
 tw=G.to(o,{y,duration:1.1,ease:'power2.inOut',onUpdate:()=>scrollTo(0,o.y),onComplete:()=>{moving=false}})};
const step=d=>{const y=moving?goal:scrollY,t=d>0?stops.find(s=>s>y+6):stops.filter(s=>s<y-6).pop();if(t!==undefined)to(t)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();to(P[+a.dataset.go])}});
$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1);
addEventListener('keydown',e=>{if(V.open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key,btn=e.target.closest?.('button,a');let d=0;
 if(['ArrowDown','ArrowRight','PageDown'].includes(k)||(k===' '&&!btn&&!e.shiftKey))d=1;else if(['ArrowUp','ArrowLeft','PageUp'].includes(k)||(k===' '&&!btn))d=-1;
 if(d){e.preventDefault();if(!moving)step(d)}else if(k==='Home'){e.preventDefault();to(0)}else if(k==='End'){e.preventDefault();to(P.at(-1))}});
$('#fs').onclick=()=>{const d=document;(d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?.())?.catch?.(()=>{})};

/* One wheel or trackpad gesture moves one step. Momentum after it is ignored,
   so a hard flick can never run through several slides. Touch keeps native scrolling. */
if(motion){let last=0,avg=0,free=0;
 addEventListener('wheel',e=>{if(V.open||e.ctrlKey)return;e.preventDefault();
  const now=performance.now(),v=Math.abs(e.deltaY)*(e.deltaMode===1?32:1),gap=now-last;last=now;
  const fresh=gap>160||(v>avg*1.8&&v>30);avg=gap>160?v:avg*.7+v*.3;
  if(moving||now<free||v<4||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!fresh)return;
  step(e.deltaY>0?1:-1);free=now+1180},{passive:false})}

let cur=-1;const tls=[];
const mark=()=>{const y=scrollY+vh*.5;let i=0;P.forEach((p,k)=>{if(p<=y)i=k});
 $('#prog').style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-vh))})`;
 if(i!==cur){cur=i;$('#count').textContent=`${i+1} / ${S.length}`;$$('#nav a').forEach((a,k)=>a.classList.toggle('cur',k===i-1))}
 /* hand-over: the slide being covered drifts up and fades softly; the next one plays its entrance.
    A slide that has left the screen below is reset, so it plays again next time. */
 if(motion)S.forEach((s,k)=>{const n=P[k+1];if(n===undefined)return;const p=Math.max(0,Math.min(1,(scrollY-n+vh)/vh));
  if(s.p!==p){s.p=p;s.parts??=$$('.in,.mark svg',s);s.parts.forEach(e=>{e.style.transform=p?`translate3d(0,${-70*p}px,0) scale(${1-.05*p})`:'';e.style.opacity=p?1-.75*p:''})}});
 tls.forEach((t,k)=>{if(!t.seen&&P[k]<=scrollY+vh*.62){t.seen=true;t.play()}else if(k&&t.seen&&P[k]>=scrollY+vh-1){t.seen=false;t.pause(0)}})};
addEventListener('scroll',mark,{passive:true});
let wide=innerWidth;const relay=()=>{const i=Math.max(0,cur),keep=innerWidth!==wide;wide=innerWidth;layout();if(keep&&!moving)scrollTo(0,P[i]);mark()};
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(relay,120)});
document.fonts?.ready.then(()=>{layout();mark()});addEventListener('load',()=>{layout();mark()});
document.addEventListener('focusin',e=>{const s=e.target.closest('.slide');if(!s||!motion||moving||!e.target.matches(':focus-visible'))return;const i=S.indexOf(s);if(i!==cur)to(P[i])});

/* ---------- Entrances: play once, then stay ---------- */
if(motion){
 const draw=(s,t)=>{const q=c=>s.querySelector(c);t.fromTo(q('.dr'),{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDashoffset:0,duration:1.4,ease:'power2.inOut'},.1).fromTo(q('.hd'),{scale:0,transformOrigin:'50% 50%'},{scale:1,duration:.5},1).fromTo(q('.dt'),{strokeDasharray:'1 1',strokeDashoffset:1},{strokeDashoffset:0,duration:.7,ease:'power2.inOut'},1.1)};
 const up={y:22,opacity:0,duration:.6};
 /* ADIB logo opens outwards from its globe. Never rotated, tinted or stretched. */
 const shut={clipPath:'inset(0% 60% 0% 40%)',opacity:0},wide0={clipPath:'inset(0% 0% 0% 0%)',opacity:1,duration:1.3,ease:'power3.inOut',clearProps:'clipPath'};
 const globe=(s,t,at)=>t.fromTo(s.querySelector('.globe'),shut,wide0,at).from($$('[data-cl]',s),{y:12,opacity:0,duration:.55,stagger:.12},at+.75);
 const extra={cover:(s,t)=>{draw(s,t);globe(s,t,.35);t.fromTo('.cl img',shut,wide0,.2)},close:(s,t)=>{draw(s,t);globe(s,t,.1)},
  checks:(s,t)=>t.from('#cards li',{...up,stagger:.05},.2).from('#cards li svg',{scale:0,transformOrigin:'50% 50%',duration:.4,stagger:.07,ease:'back.out(1.6)'},.55),
  process:(s,t)=>t.from('#rline',{[innerWidth>1000?'scaleX':'scaleY']:0,duration:1.5,ease:'power1.inOut'},.25).from('#rail .node',{scale:0,duration:.45,stagger:.22},.25).from('#rail li:not(#rline) h3,#rail li p,#rail li em',{opacity:0,y:12,duration:.45,stagger:.08},.4),
  emp:(s,t)=>t.from('.tl .a',{scaleX:0,duration:.8,ease:'power2.inOut'},.45).from('.tl .c',{scaleX:0,duration:.75,ease:'power2.inOut'},.7).from('.tl .g',{scaleX:0,duration:.3},1.4).from('.flag',{opacity:0,y:12,duration:.45},1.5),
  status:(s,t)=>t.from('#stat li',{...up,stagger:.07},.2),
  time:(s,t)=>t.from('#tat .t i',{scaleX:0,duration:.7,stagger:.05,ease:'power2.inOut'},.25).from('#tat .t span',{opacity:0,duration:.3,stagger:.05},.8).from('#lim',{scaleY:0,duration:.7,ease:'power2.inOut'},.5).from('.lim',{opacity:0,duration:.4},1),
  esc:(s,t)=>t.from('#six li',{...up,stagger:.07},.25),
  stop:(s,t)=>t.from('#scale .ln',{[innerWidth>600?'scaleX':'scaleY']:0,duration:.9,ease:'power2.inOut'},.25).from('#scale .pin',{opacity:0,duration:.4},.75).from('#scale .z>h3,#scale .c',{...up,stagger:.09},.6),
  rep:(s,t)=>t.from('#pick button',{...up,y:12,stagger:.04},.2).from('#pv,#open',{...up,y:30,stagger:.12},.2),
  price:(s,t)=>t.from('#rates tr',{opacity:0,y:10,duration:.4,stagger:.045},.35),
  trust:(s,t)=>t.from('#iso li',{...up,stagger:.09},.25)};
 S.forEach((s,i)=>{const t=G.timeline({paused:true,defaults:{ease:'power2.out'}});
  t.from($$('[data-h]',s),{y:26,opacity:0,duration:.7},0);const d=$$('[data-in]',s);if(d.length)t.from(d,{y:18,opacity:0,duration:.6,stagger:.08},.15);
  extra[s.id]?.(s,t);tls.push(t)});
}
mark();
}
