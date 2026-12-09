/* Home: one question and one thing to look at.
   A line to type or speak into, and below it the kinds of thing LE holds, turning past one at a time.
   Typing or speaking searches the whole library. Clicking the front card opens its shelf. */
(()=>{
const $=id=>document.getElementById(id),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* one of each kind, in the order they turn: still, chart, film, illustration, GIF, graphic, background, intro */
const PICK=[['hero-ask','Launch kit','kit'],['tpl-chart-lines-compared','Charts','chart'],['film-leland-jobs-film-v31','Films','film'],['flat-keys','Illustrations','flat'],
  ['gif-one-conversation','GIFs','gif'],['gfx-goal-success','Graphics','graphic'],['bg-sky-1','Backgrounds','bg'],['tpl-logo-bounce','Intros and outros','io']];
let cards=[],at=0,turn=0,timer=null,on=false,built=false,MAN=null,bw=0;

function build(){const M=MAN,ring=$('hring'),n=PICK.length;if(!M)return;const w=ring.parentNode.clientWidth;if(!w)return;bw=w;const by=Object.fromEntries(M.assets.map(a=>[a.id,a]));
  const cw=Math.min(560,w*.46),R=Math.round(cw/2/Math.tan(Math.PI/n)+cw*.16);
  ring.style.setProperty('--r',R+'px');ring.style.setProperty('--cw',cw+'px');
  ring.innerHTML=PICK.map(([id,name,tab],i)=>{const a=by[id]||{},mov=a.type==='video'?a.src:a.mp4,img=a.poster||(a.type==='image'?a.src:a.thumb)||'';
    return `<a class="hc${a.group==='graphic'?' fit':''}" href="#lib/${tab}" style="transform:rotateY(${i*360/n}deg) translateZ(${R}px);background-image:url('${img}')" data-name="${name}" data-tab="${tab}" tabindex="-1">${mov?`<video muted loop playsinline preload="none" data-src="${mov}"></video>`:''}</a>`}).join('');
  cards=[...ring.children];built=true;show()}
function show(){const n=cards.length;if(!n)return;const i=((at%n)+n)%n;$('hring').style.transform=`translateZ(calc(var(--r) * -1)) rotateY(${-turn*360/n}deg)`;
  cards.forEach((c,k)=>{const d=Math.min((k-i+n)%n,(i-k+n)%n);c.classList.toggle('front',d===0);c.classList.toggle('near',d===1);c.tabIndex=d?-1:0;
    const v=c.querySelector('video');if(v){if(d===0&&on){if(!v.src)v.src=v.dataset.src;v.currentTime=0;v.play().catch(()=>{})}else v.pause()}});
  const l=$('hlabel'),c=cards[i];l.classList.add('out');setTimeout(()=>{l.textContent=c.dataset.name;l.href='#lib/'+c.dataset.tab;l.classList.remove('out')},360)}
function step(){if(!cards.length){build();return}at++;turn++;show()}
window.homeShow=v=>{on=v;clearInterval(timer);if(!v){cards.forEach(c=>{const x=c.querySelector('video');if(x)x.pause()});return}
  requestAnimationFrame(()=>{if(!built||bw!==$('hstage').clientWidth)build();else show()});if(!calm())timer=setInterval(step,3200);setTimeout(()=>$('hq').focus(),50)};

/* the line: a caret, examples that type themselves until you do, Enter to search */
const inp=$('hq'),ph=$('hph'),box=$('hqbox');
const run=q=>{q=q.trim();if(!q)return;$('q').value=q;$('search').classList.add('has');inp.value='';box.classList.remove('has');searchAll(q)};
inp.addEventListener('input',()=>box.classList.toggle('has',!!inp.value));
inp.addEventListener('keydown',e=>{if(e.key==='Enter')run(inp.value)});
(async()=>{const ex=['Stanford Law School','clouds','a line chart','logo intro','people talking','Own your future'];if(calm()){ph.textContent=ex[0];return}
  for(let i=0;;i++){const w=ex[i%ex.length];for(let k=1;k<=w.length;k++){ph.textContent=w.slice(0,k);await sleep(55+Math.random()*55)}await sleep(1900);for(let k=w.length-1;k>=0;k--){ph.textContent=w.slice(0,k);await sleep(22)}await sleep(420)}})();

/* the microphone: speak, see the words land, search. Hidden where the browser cannot listen. */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,mic=$('hmic');
if(!SR)mic.hidden=true;else{let rec=null;
  mic.addEventListener('click',()=>{if(rec){rec.stop();return}rec=new SR();rec.lang='en-US';rec.interimResults=true;let said='';
    rec.onresult=e=>{said=[...e.results].map(r=>r[0].transcript).join('');inp.value=said;box.classList.add('has')};
    rec.onend=()=>{box.classList.remove('hear');rec=null;if(said)run(said)};rec.onerror=()=>{box.classList.remove('hear');rec=null};
    box.classList.add('hear');rec.start()})}

fetch('data/manifest.json').then(r=>r.json()).then(M=>{MAN=M;if(on)build()});
addEventListener('resize',()=>{if(on)build()});
})();
