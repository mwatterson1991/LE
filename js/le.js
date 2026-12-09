/* LE — Leland's repository of work, and the one skill that draws on it. */
const $=id=>document.getElementById(id);
let M={brand:{},assets:[],posts:[]},COPY={voice:{},items:[]},BRIEF='',GUIDE=null;
let state={kind:null,tab:'bg',q:'',chip:'all'};
const A=id=>M.assets.find(a=>a.id===id);
const byGroup=(...g)=>M.assets.filter(a=>g.includes(a.group));
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const js=v=>esc(JSON.stringify(v));                     // a JS literal that is safe inside a double-quoted attribute
const plain=s=>String(s||'').replace(/[\[\]]/g,'');
const base=()=>location.href.replace(/[#?].*$/,'').replace(/[^/]*$/,'');
const SCREENS=['home','make','pick','lib','editor','projects','skill','motion','brand'];
const PAL={yellow:'#FFD96F',blue:'#80ACED',slate:'#869AA6',beige:'#F3F1E6',tan:'#EBD4B5',paper:'#F9F8F3',ink:'#010101',neutral:'#222222',white:'#fff'};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- boot ---------- */
async function boot(){
  mountLogo();
  try{M=await (await fetch('data/manifest.json')).json()}catch(e){toast('Could not load data/manifest.json. Serve the folder rather than opening the file.')}
  try{COPY=await (await fetch('data/copy.json')).json()}catch(e){}
  try{BRIEF=await (await fetch('BRAND-BRIEF.md')).text()}catch(e){}
  renderPicks();restoreProjects();initSearch();
  route();window.addEventListener('hashchange',route);
}
document.addEventListener('DOMContentLoaded',boot);

/* ---------- routing (hash = back button works everywhere) ---------- */
const once={};
function route(){
  const h=location.hash.slice(1)||'home';const [scr,arg]=h.split('/');
  if(['make','pick','editor','projects'].includes(scr)){location.replace('#lib');return} /* Make and Projects are retired: LE is the library and the rules */
  if(scr==='asset'&&arg){showPreview(arg,true);return}
  if(scr==='present'&&window.openPresent){openPresent(arg);return}
  if(window.closePresent)closePresent(true);
  closePreview(true);
  const id=SCREENS.includes(scr)?scr:'lib';document.body.classList.toggle('at-home',id==='home');if(window.homeShow)homeShow(id==='home');
  document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));
  document.querySelectorAll('.side>a').forEach(a=>a.classList.toggle('on',a.id==='s-'+id));renderTabs();
  $('main').scrollTop=0;
  if(id==='lib'){if(arg){state.tab=arg;state.chip='all';state.q='';$('q').value='';$('search').classList.remove('has')}renderLib()}
  if(id==='pick')renderPick(arg);
  if(id==='editor'&&!state.kind){location.replace('#make');return}
  if(id==='projects')renderProjects();
  if(['skill','motion','brand'].includes(id)&&!once[id]){once[id]=1;({skill:renderSkill,motion:renderMotion,brand:renderBrand})[id]()}
}
function go(id,arg){location.hash=id+(arg?'/'+arg:'')}
const isOn=id=>$(id).classList.contains('on');
document.addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if(e.key==='Escape'){closeSugg();closeDrawer();if($('pv').classList.contains('on'))closePreview();$('ov').classList.remove('on');document.activeElement.blur()}
  if($('pv').classList.contains('on')&&!typing){if(e.key==='ArrowRight')stepPreview(1);if(e.key==='ArrowLeft')stepPreview(-1)}
  if((e.metaKey||e.ctrlKey)&&e.key==='Enter'&&isOn('editor'))exportCurrent()});
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2600)}
function copyText(s,msg){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>toast(msg||'Copied')).catch(()=>{prompt('Copy:',s)})}
function busy(on,msg){$('ov').classList.toggle('on',!!on);if(msg)$('ovp').textContent=msg}

/* ---------- the mark (js/mark.js, from the chat interface guidelines) ---------- */
let lmN=0;
function mountMark(host,opts){const id='_lm'+(lmN++);host.innerHTML=LM_SVG.replace(/__S/g,id);return LelandIntro(host,id,opts||{})}
/* top-left: the // bars paint down and sweep into the curves once, then it rests as the mark. Hover plays it again. */
function mountLogo(){const host=$('lemark');if(!host||!window.LelandIntro)return;const api=mountMark(host,{phase:'draw'});const end=api.T.hold[0]+.3;let raf=0;
  const play=()=>{cancelAnimationFrame(raf);if(calm()){api.render(end);return}const t0=performance.now();const f=now=>{const t=(now-t0)/1000;api.render(Math.min(end,t));if(t<end)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
  api.render(0);play();host.parentNode.addEventListener('mouseenter',play)}

/* ---------- Make: three illustrations (generated, flat style), one per thing you can make ---------- */
const PICKS=[['image','Image'],['deck','Deck'],['video','Video']];
function renderPicks(){
  $('picks').innerHTML=PICKS.map(([k,n])=>{const art=`<div class="art"><img src="assets/make/${k}.jpg" alt=""></div><b>${n}</b>`;return k==='video'?`<div class="pick soon" id="pk-${k}">${art}<span>Coming soon</span></div>`:`<button class="pick" id="pk-${k}" onclick="go('pick','${k}')">${art}</button>`}).join('')}

/* ---------- Pick a type ---------- */
function renderPick(kind){
  if(kind==='image'){$('pickTitle').textContent='Which kind of image?';
    $('pickBody').innerHTML=`<div class="types">${(window.TEMPLATES||[]).map(t=>`<button class="type" onclick="startImage('${t.id}')"><div class="th r45"><img src="assets/templates/${t.id}.jpg" alt=""></div><b>${esc(t.name)}</b></button>`).join('')}</div>`}
  else if(kind==='deck'){$('pickTitle').textContent='Which kind of deck?';
    $('pickBody').innerHTML=`<div class="types wide">${DECK.types.map(t=>`<button class="type" onclick="startDeck('${t.id}')"><div class="th r169"><img src="assets/templates/deck-${t.id}.jpg" alt=""></div><b>${esc(t.name)}</b></button>`).join('')}</div>`}
  else go('make')}

/* ---------- Editor shell ---------- */
let ED={};
function openEditor(kind,title,saved){let from=location.hash;if(/^#asset/.test(from)){history.replaceState(null,'','#lib/'+state.tab);from='#lib/'+state.tab}state.kind=kind;ED={pid:saved&&saved.id||null};$('etitle').value=title;const name=/^#pick/.test(from)?'Types':/^#lib|^#asset/.test(from)?'Library':/^#projects/.test(from)?'Projects':'Make';$('eback').lastChild.textContent=name;$('eback').onclick=()=>{if(from&&from!=='#editor')history.back();else go('make')};
  $('prbtn').style.display=kind==='deck'?'':'none';$('canvasImg').removeAttribute('src');$('slides').innerHTML='';$('stagebar').innerHTML='';$('stage').className='stage';
  if(location.hash!=='#editor')history.pushState(null,'','#editor');route()}
const SW_CONTAIN=['graphic','illustration','icon','org'];
const swBtn=(a,on,fn)=>`<button class="${on?'on':''}" style="background-image:url('${a.thumb||a.poster||a.src}');${SW_CONTAIN.includes(a.group)?'background-size:contain;background-repeat:no-repeat;background-color:#fff':''}" title="${esc(a.title)}" onclick="${fn}"></button>`;
function field(f,v,on){
  if(f.type==='text')return `<div class="f"><label>${esc(f.label)}</label>${(f.max||0)>70?`<textarea ${f.tall?'class="tall" ':''}oninput="${on}">${esc(v)}</textarea>`:`<input value="${esc(v)}" oninput="${on}" placeholder="${f.optional?'Optional':''}">`}</div>`;
  if(f.type==='color')return `<div class="f"><label>${esc(f.label)}</label><div class="pal">${(f.options||Object.keys(PAL)).map(c=>`<button class="${v===c?'on':''}" style="background:${PAL[c]}" title="${c}" onclick="${on.replace('this.value',`'${c}'`)}"></button>`).join('')}</div></div>`;
  if(f.type==='choice')return `<div class="f"><label>${esc(f.label)}</label><div class="seg">${f.options.map(o=>`<button class="${v===o?'on':''}" onclick="${on.replace('this.value',`'${o}'`)}">${esc(o[0].toUpperCase()+o.slice(1))}</button>`).join('')}</div></div>`;
  if(f.type==='asset'){const cur=A(v);let items=byGroup(...f.groups).slice(0,f.optional?6:7);if(cur&&!items.includes(cur))items=[cur].concat(items.slice(0,f.optional?5:6));return `<div class="f"><label>${esc(f.label)}<button class="link" onclick='openDrawer(${JSON.stringify(f.groups)},"${f.key}")'>Browse</button></label><div class="sw">${items.map(a=>swBtn(a,v===a.id,on.replace('this.value',`'${a.id}'`))).join('')}${f.optional?`<button class="more ${!v?'on':''}" onclick="${on.replace('this.value','null')}">×</button>`:''}</div></div>`}
  return ''}
function helpers(){const T=window.TPL_HELPERS||{};return {A,byGroup,loadImg,wrapText,drawRich,roundRect,PAL,logo:T.logo,mark:T.mark,cover:T.cover}}
const SIZES={'':[1920,1080],r11:[1080,1080],r45:[1080,1350],r916:[1080,1920]};
const RNAME={'':'16:9',r11:'1:1',r45:'4:5',r916:'9:16'};

/* ---------- Image: a template, its fields, a canvas ---------- */
/* types that left the picker reopen as the type that replaced them */
const TPL_ALIAS={'photo-lockup':'photo-headline','three-illustrations':'illustration-headline','field-headline':'photo-headline'};
function startImage(tid,saved){tid=TPL_ALIAS[tid]||tid;const t=TEMPLATES.find(x=>x.id===tid);if(!t)return;openEditor('image',saved?saved.t:t.name,saved);
  ED={pid:ED.pid,t,d:{...t.defaults,...(saved&&saved.d||{})},ratio:saved?saved.ratio:t.ratios[0]};
  $('stagebar').innerHTML=`<div class="seg" id="ratio">${t.ratios.map(r=>`<button class="${ED.ratio===r?'on':''}" onclick="ED.ratio='${r}';imageSync();renderStagebar()">${RNAME[r]}</button>`).join('')}</div>`;
  renderImagePanel();imageSync()}
function renderStagebar(){document.querySelectorAll('#ratio button').forEach(b=>b.classList.toggle('on',b.textContent===RNAME[ED.ratio]))}
function renderImagePanel(){const t=ED.t;const first=t.fields.find(f=>f.key==='head');
  $('panel').innerHTML=`<div class="sec"><h3>${esc(t.name)} <button class="link" onclick="history.replaceState(null,'','#pick/image');route()">Change</button></h3>${t.fields.map(f=>field(f,ED.d[f.key],`setField('${f.key}',this.value,true)`)).join('')}</div>
  ${first?`<div class="sec"><h3>Taglines</h3><div class="copylist">${copyItems('tagline').slice(0,6).map(c=>`<button onclick="setField('${first.key}',${js(c.text)})">${esc(plain(c.text))}</button>`).join('')}</div></div>`:''}`}
function setField(k,v,fromInput){ED.d[k]=v;const f=ED.t.fields.find(x=>x.key===k);if(k==='expert'&&A(v)){ED.d.name=A(v).title;ED.d.role='Leland expert'}if(!fromInput||(f&&f.type!=='text'))renderImagePanel();imageSync()}
let imgT=null,saveT=null;
function autosave(fn){clearTimeout(saveT);saveT=setTimeout(()=>{try{const p=fn();if(!p)return;p.id=ED.pid=ED.pid||(crypto.randomUUID?crypto.randomUUID():String(Date.now()));const i=projects.findIndex(q=>q.id===p.id);if(i>=0)projects[i]={...projects[i],...p,at:new Date().toISOString()};else projects.unshift({...p,at:new Date().toISOString()});localStorage.setItem('le-projects',JSON.stringify(projects.slice(0,60)));renderProjects()}catch(e){}},1500)}
function imageSync(){clearTimeout(imgT);imgT=setTimeout(async()=>{const [W,H]=SIZES[ED.ratio];const s=Math.min(1,1000/W);const c=document.createElement('canvas');c.width=W*s;c.height=H*s;const x=c.getContext('2d');x.scale(s,s);await fontsReady();try{await ED.t.render(x,W,H,ED.d,helpers())}catch(e){console.error(e);toast('Render error: '+e.message)}$('canvasImg').src=c.toDataURL('image/jpeg',.92);$('stage').className='stage '+ED.ratio;autosave(()=>({t:$('etitle').value,m:ED.t.name+' · '+SIZES[ED.ratio].join('×'),th:$('canvasImg').src,kind:'image',tid:ED.t.id,d:ED.d,ratio:ED.ratio}))},40)}
async function renderImageFull(){const [W,H]=SIZES[ED.ratio];const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');await fontsReady();await ED.t.render(x,W,H,ED.d,helpers());return new Promise(r=>c.toBlob(r,'image/png'))}

/* ---------- Deck: a type, pasted text, slides ---------- */
function startDeck(tid,saved){const t=DECK.types.find(x=>x.id===tid)||DECK.types[0];openEditor('deck',saved?saved.t:t.name+' deck',saved);ED={pid:ED.pid,type:t,text:saved?saved.deck.text:DECK.sample(t.id),slides:[],i:0};buildDeck();
  if(!saved&&DECK.ready)DECK.ready(t.id).then(txt=>{if(ED.type===t&&txt&&ED.text!==txt&&!ED.slides.some(s=>s.edited)){ED.text=txt;buildDeck()}})}
function buildDeck(){const prev=ED.slides||[];ED.slides=DECK.parse(ED.text,ED.type.id);ED.slides.forEach((s,i)=>{const p=prev[i];if(p&&p.kind===s.kind&&p.edited)Object.assign(s.data,p.edited),s.edited=p.edited});ED.i=Math.min(ED.i,ED.slides.length-1);renderDeckPanel();deckSync(true)}
function renderDeckPanel(){const s=ED.slides[ED.i];const k=s?DECK.kinds[s.kind]:null;
  $('panel').innerHTML=`<div class="sec"><h3>${esc(ED.type.name)} deck <button class="link" onclick="history.replaceState(null,'','#pick/deck');route()">Change</button></h3><div class="f"><textarea id="deckText" style="min-height:160px;font-size:.8125rem" oninput="ED.text=this.value">${esc(ED.text)}</textarea></div><button class="btn sm" onclick="buildDeck()">Rebuild slides</button></div>
  ${s?`<div class="sec"><h3>Slide ${ED.i+1} · ${esc(k.name||s.kind)}</h3>${(k.fields||[]).map(f=>field(f,s.data[f.key]??'',`ED.slides[${ED.i}].data['${f.key}']=this.value;(ED.slides[${ED.i}].edited=ED.slides[${ED.i}].edited||{})['${f.key}']=this.value;deckSync(true)`)).join('')}</div>`:''}
  <div class="sec"><button class="link" onclick="exportDeck('png')">Download as PNGs instead</button></div>`}
let deckT=null;
function deckSync(thumbs){clearTimeout(deckT);deckT=setTimeout(async()=>{const h=helpers();await fontsReady();const s=ED.slides[ED.i];if(!s)return;const c=document.createElement('canvas');c.width=1280;c.height=720;const x=c.getContext('2d');await DECK.render(x,1280,720,{...s,index:ED.i,total:ED.slides.length},h);$('canvasImg').src=c.toDataURL('image/jpeg',.9);$('stage').className='stage r169';
    if(thumbs||!ED.thumbs){const out=[];for(let i=0;i<ED.slides.length;i++){const t=document.createElement('canvas');t.width=320;t.height=180;const tx=t.getContext('2d');await DECK.render(tx,320,180,{...ED.slides[i],index:i,total:ED.slides.length},h);out.push(t.toDataURL('image/jpeg',.8))}ED.thumbs=out}
    $('slides').innerHTML=ED.thumbs.map((src,i)=>`<div class="slide ${i===ED.i?'on':''}" style="background-image:url('${src}')" onclick="ED.i=${i};renderDeckPanel();deckSync()"><span class="n">${i+1}</span></div>`).join('');autosave(()=>({t:$('etitle').value,m:'Deck · '+ED.slides.length+' slides',th:ED.thumbs[0],kind:'deck',deck:{type:ED.type.id,text:ED.text}}))},30)}
async function exportDeck(kind){const name=slug($('etitle').value);const h=helpers();await fontsReady();busy(true,'Rendering '+ED.slides.length+' slides');
  const cs=[];for(let i=0;i<ED.slides.length;i++){const c=document.createElement('canvas');c.width=1920;c.height=1080;await DECK.render(c.getContext('2d'),1920,1080,{...ED.slides[i],index:i,total:ED.slides.length},h);cs.push(c)}
  if(kind==='png'){for(let i=0;i<cs.length;i++){await new Promise(r=>cs[i].toBlob(b=>{dl(b,`${name}-${String(i+1).padStart(2,'0')}.png`);setTimeout(r,250)},'image/png'))}}
  else{try{await loadJsPDF();const {jsPDF}=window.jspdf;const pdf=new jsPDF({unit:'px',format:[1920,1080],orientation:'landscape',hotfixes:['px_scaling']});cs.forEach((c,i)=>{if(i)pdf.addPage([1920,1080],'landscape');pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,1920,1080)});pdf.save(`${name}.pdf`)}catch(e){busy(false);await exportDeck('png');toast('PDF library unreachable, so the slides came down as PNGs');return}}
  busy(false);addProject({t:$('etitle').value,m:'Deck · '+ED.slides.length+' slides',th:ED.thumbs&&ED.thumbs[0],kind:'deck',deck:{type:ED.type.id,text:ED.text}});toast(kind==='png'?ED.slides.length+' slides downloaded':'Deck downloaded')}
function loadJsPDF(){if(window.jspdf)return Promise.resolve();const load=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});return load('js/vendor/jspdf.umd.min.js').catch(()=>load('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'))}

/* ---------- drawer (asset picker inside the editor) ---------- */
let dgroups=[],dkey='',dtab='';
const DNAMES={background:'Backgrounds',photo:'Photos',hero:'Launch kit',header:'Launch kit',card:'Launch kit',aipost:'Launch kit',aibp:'Launch kit',expert:'Experts',illustration:'Line illustrations',flat:'Illustrations',org:'Logos',graphic:'Graphics',icon:'Icons',gif:'GIFs',scene:'Scenes'};
function openDrawer(groups,key){dgroups=groups;dkey=key;dtab=DNAMES[groups[0]]||groups[0];$('dq').value='';renderDrawer();$('drawer').classList.add('on')}
function closeDrawer(){$('drawer').classList.remove('on')}
function renderDrawer(){const tabs=[...new Set(dgroups.map(g=>DNAMES[g]||g))];$('dtabs').innerHTML=tabs.map(t=>`<button class="${dtab===t?'on':''}" onclick="dtab='${t}';renderDrawer()">${t}</button>`).join('');
  const gs=dgroups.filter(g=>(DNAMES[g]||g)===dtab);const q=$('dq').value.toLowerCase();const items=byGroup(...gs).filter(a=>!q||((a.title||'')+' '+(a.tags||[]).join(' ')).toLowerCase().includes(q));
  if(gs.includes('flat')){$('dgrid').className='rows';$('dgrid').innerHTML=photoRows(items,6,a=>`pickAsset('${a.id}')`)||'<div class="empty">Nothing matches.</div>';return}
  $('dgrid').className='grid'+(gs.includes('icon')?' icons':gs.includes('illustration')?' ills':gs.includes('org')?' orgs':'');
  $('dgrid').innerHTML=items.map(a=>card(a,`pickAsset('${a.id}')`)).join('')||'<div class="empty">Nothing matches.</div>'}
function pickAsset(id){if(state.kind==='image'){setField(dkey,id)}else if(state.kind==='deck'){const s=ED.slides[ED.i];s.data[dkey]=id;(s.edited=s.edited||{})[dkey]=id;renderDeckPanel();deckSync(true)}closeDrawer()}

/* ---------- library: shelves, sub-shelves beneath. Nothing carries a count; nothing moves when you switch. ---------- */
const LIB=[
 ['images','Images',[['bg','Backgrounds',['background'],a=>!a.ai],['kit','Launch kit',['hero','header','card']],['photo','Photos',['photo']],['expert','Experts',['expert']],['flat','Illustrations',['flat']],['illustration','Line illustrations',['illustration']],['graphic','Graphics',['graphic']],['chart','Charts',['chart']],['org','Logos',['org']],['icon','Icons',['icon']],['ai','AI',['background','aibp','aipost'],a=>a.ai]],'image'],
 ['gifs','GIFs',[['gif','Sales and marketing',['gif']]],'recurring'],
 ['videos','Videos',[['film','Films',['launch','film','kit']],['io','Intros and outros',['io']],['scene','Scene templates',['scene']],['music','Music',['music']]],'video'],
 ['mascot','Mascot',[['leo','Mascot',['leo','orb']]],'mark'],
 ['copy','Copy',[['tagline','Taglines',[]],['voice','Voice',[]],['post','Posts',[]]],'quote'],
 ['fonts','Fonts',[['font','Fonts',['font']]],'text']];
/* the fifth entry is the shelf's icon: a file in assets/icons, or 'mark' for the Leland mark (the mascot is the mark come alive) */
const tabIcon=k=>{const u=`url('${k==='mark'?'assets/brand/mark.svg':'assets/icons/'+k+'.svg'}')`;return `<i class="ti" style="-webkit-mask-image:${u};mask-image:${u}"></i>`};
const COPY_SHOWN=['tagline','post'];                    // the rest of data/copy.json stays in the file, off the shelves
/* what a shelf holds, in shelf order: films before the kit's cuts (newest film first in the manifest); openings before closings */
function shelfItems(s){let l=COPY_SHOWN.includes(s[0])?copyItems(s[0]):byGroup(...s[2]);if(s[3])l=l.filter(s[3]);
  if(s[0]==='film')l=[...l].sort((a,b)=>s[2].indexOf(a.group)-s[2].indexOf(b.group));
    return l}
const subOf=k=>{for(const t of LIB)for(const s of t[2])if(s[0]===k)return {tab:t,sub:s};return {tab:LIB[0],sub:LIB[0][2][0]}};
const CHIPS={ai:[['all','All'],['bg','Backgrounds'],['kit','Launch kit']],org:[['all','All'],['school','Schools'],['company','Companies']],illustration:[['all','All'],['social','Communication'],['work','Work'],['growth','Growth']],post:[['all','All'],['community','Community'],['aibp','AI Builder'],['coaching','Coaching'],['jobs','Jobs']]};
function renderTabs(){const on=isOn('lib'),cur=state.q||!on?null:subOf(state.tab).tab[0];
  /* the library's sections are the left-hand menu */
  $('navlib').innerHTML=LIB.map(([k,n,subs])=>`<a class="${cur===k?'on':''}" href="#lib/${subs[0][0]}">${n}</a>`).join('');
  $('libh').textContent=state.q?'Search':subOf(state.tab).tab[1]}
function renderChips(){const {tab,sub}=subOf(state.tab);const el=$('chips');if(state.q){el.innerHTML='';return}
  let h=tab[2].length>1?tab[2].map(s=>`<button class="${s[0]===sub[0]?'on':''}" onclick="go('lib','${s[0]}')">${s[1]}</button>`).join(''):'';
  const c=CHIPS[sub[0]];if(c)h+=`<span class="filters">${c.map(([k,n])=>`<button class="${state.chip===k?'on':''}" onclick="state.chip='${k}';renderLib()">${n}</button>`).join('')}</span>`;
  el.innerHTML=h}
const hay=a=>((a.title||'')+' '+(a.tags||[]).join(' ')+' '+(a.text||'')).toLowerCase();
function chipMatch(a){const c=state.chip;if(!c||c==='all')return true;if(a.group==='scene')return a.style===c;if(a.group==='org')return a.kind===c;if(a.group==='illustration')return a.set===c;if(a.group==='copy')return a.for===c;if(a.ai)return (c==='bg')===(a.group==='background');return true}
const tip=a=>`title="${esc(plain(a.title))}"`;
/* a card is the thing itself. A name sits under it only where the picture cannot identify it: logos, people, music. */
function card(a,act){
  const on=`onclick="${act||`openAsset('${a.id}')`}" ${tip(a)}`;
  if(a.type==='copy')return `<button class="line ${a.kind}" onclick="copyText(${js(a.text)},'Copied')">${esc(plain(a.text))}</button>`;
  if(a.type==='font')return fontRow(a);
  if(a.type==='pack')return `<div class="card pack" ${on}><div class="th"><iframe src="${a.preview}" title="" tabindex="-1" loading="lazy"></iframe></div></div>`;
  if(a.type==='video')return `<div class="card vid" ${on} onmouseenter="hoverPlay(this,1)" onmouseleave="hoverPlay(this,0)"><div class="th" style="background-image:url('${a.poster}');aspect-ratio:${a.ratio||'16/9'}"><video muted loop playsinline preload="none" data-src="${a.src}" data-at="${a.at||0}"></video></div><div class="cap">${esc(a.title)}</div></div>`;
  if(a.type==='gif')return `<div class="card gif" ${on} onmouseenter="this.querySelector('img').src='${a.src}'" onmouseleave="this.querySelector('img').src='${a.poster}'"><div class="th"><img loading="lazy" src="${a.poster}" alt=""></div></div>`;
  if(a.type==='audio')return `<div class="card" ${on}><div class="th" style="background-image:url('${a.thumb}')"></div><div class="t">${esc(a.title)}</div></div>`;
  if(a.type==='icon')return `<div class="card" ${on}><div class="th icon"><img loading="lazy" src="${a.src}" alt=""></div></div>`;
  if(a.group==='org')return `<div class="card org" ${on}><div class="th"><img loading="lazy" src="${a.src}" alt=""></div><div class="t">${esc(a.title)}</div></div>`;
  if(a.group==='illustration')return `<div class="card" ${on}><div class="th ill"><img loading="lazy" src="${a.src}" alt=""></div></div>`;
  if(a.group==='graphic')return `<div class="card" ${on}><div class="th contain flush ${a.dark?'dark':''}"><img loading="lazy" src="${a.thumb||a.src}" alt=""></div></div>`;
  if(a.group==='expert')return `<div class="card" ${on}><div class="th sq" style="background-image:url('${a.thumb}')"></div><div class="t">${esc(a.title)}</div></div>`;
  return `<div class="card" ${on}><div class="th ${a.group==='photo'?'r32':''}" style="background-image:url('${a.thumb||a.src}')"></div></div>`}
/* photos at their true shape: rows of three, every photo in a row the same height, nothing cropped */
function photoRows(items,per=3,act){let h='';for(let i=0;i<items.length;i+=per){const row=items.slice(i,i+per);const ars=row.map(a=>(a.w&&a.h)?a.w/a.h:1.5);
    const fill=row.length<per?`<i style="flex:${(ars.reduce((s,v)=>s+v,0)/row.length*(per-row.length)).toFixed(3)} 1 0"></i>`:'';
    h+=`<div class="prow">${row.map((a,k)=>`<div class="card" onclick="${act?act(a):`openAsset('${a.id}')`}" ${tip(a)} style="flex:${ars[k].toFixed(4)} 1 0;aspect-ratio:${ars[k].toFixed(4)}"><img loading="lazy" src="${a.thumb||a.src}" alt=""></div>`).join('')}${fill}</div>`}return h}
function hoverPlay(el,on){const v=el.querySelector('video');if(!v)return;if(on){if(!v.src)v.src=v.dataset.src;v.currentTime=+v.dataset.at||0;v.play().catch(()=>{})}else{v.pause()}} /* the preview picks up at the thumbnail's own frame */
function copyItems(kind){const items=(COPY.items||[]).filter(c=>COPY_SHOWN.includes(c.kind)).map(c=>({id:c.id,type:'copy',group:'copy',kind:c.kind,for:c.for,title:c.kind==='post'?c.text.split('\n')[0].slice(0,60):plain(c.text),text:c.text,tags:[c.kind,c.for]}));
  const tags=(M.brand.taglines||[]).map((t,i)=>({id:'tag-'+i,type:'copy',group:'copy',kind:'tagline',for:'brand',title:t,text:t,tags:['tagline']}));
  const norm=s=>plain(s).replace(/’/g,"'");
  const all=items.concat(tags.filter(t=>!items.some(i=>norm(i.text)===norm(t.text))));return kind?all.filter(c=>c.kind===kind):all}
function allItems(){return M.assets.concat(copyItems())}
const fontsLoaded={};
function fontRow(a){const fam='lef-'+a.id;if(!fontsLoaded[fam]){fontsLoaded[fam]=1;new FontFace(fam,`url(${a.src})`).load().then(f=>document.fonts.add(f)).catch(()=>{})}
  const line=(kind,re)=>((COPY.items||[]).find(c=>c.kind===kind&&re.test(c.text))||{}).text;
  /* Season says a tagline; Macan says a longer one; the plain-question-mark cuts say a real line that ends in one */
  const say=/season/i.test(a.family||a.title)?line('tagline',/./):a.plainQuestionMark?line('hook',/\?$/):line('tagline',/,/);
  return `<div class="font"><p style="font-family:'${fam}'">${esc(say||a.title)}</p><div><b>${esc(a.title)}</b><a class="link" href="${a.src}" download>Download</a></div></div>`}
const rules=list=>`<ul class="rules">${(list||[]).map((r,i)=>`<li><span>${i+1}</span><div>${esc(r)}</div></li>`).join('')}</ul>`;
function voiceHTML(){const v=COPY.voice||{};return `<p class="lead">${esc(v.summary)}</p>${rules(v.rules)}<div class="examples">${(v.examples||[]).map(e=>`<div class="${e.bad?'bad':''}"><p>${esc(e.good||e.bad)}</p><span>${esc(e.why)}</span></div>`).join('')}</div>`}
function renderLib(){
  const {sub}=subOf(state.tab);const t=sub[0];renderTabs();renderChips();const g=$('grid');
  if(state.q){const q=state.q;g.className='grid';g.innerHTML=allItems().filter(a=>hay(a).includes(q)).slice(0,300).map(a=>card(a)).join('')||'<div class="empty">Nothing matches.</div>';return}
  if(t==='voice'){g.className='voice';g.innerHTML=voiceHTML();return}
  let items=shelfItems(sub).filter(chipMatch);
  /* backgrounds: clouds first, then the motion blurs, each run ordered by colour (blue, green, gold, orange), then the rest */
  if(t==='bg'){const o=['bg-sky-1','bg-sky-2','photo-board-1','photo-nature-clouds','photo-nature-water','bg-traveler','photo-nature-trees','photo-nature-flowers','photo-nature-wheat','photo-nature-clay','bg-crosswalk','bg-halftone'];const k=a=>{const i=o.indexOf(a.id);return i<0?99:i};items=items.slice().sort((a,b)=>k(a)-k(b))}
  if(t==='photo'||t==='flat'){g.className='rows';g.innerHTML=photoRows(items);return}
  g.className=({icon:'grid icons',film:'grid two',bg:'grid three',kit:'grid three',io:'grid three',scene:'grid three',chart:'grid three',gif:'grid three',leo:'grid three',orb:'grid three',graphic:'grid three',org:'grid orgs',illustration:'grid ills',expert:'grid people',tagline:'lines',post:'posts',font:'fonts'})[t]||'grid';
  g.innerHTML=items.map(a=>card(a)).join('')||'<div class="empty">Nothing matches.</div>'}

/* ---------- search: a typed-through placeholder, suggestions as you type ---------- */
function searchExamples(){const t=(g,re)=>(byGroup(g).find(a=>re.test(a.title))||{}).title;
  return [t('org',/stanford/i),'photos',t('film',/jobs/i),t('org',/mckinsey/i),'taglines',t('photo',/crosswalk|stairs/i),t('org',/harvard/i),t('illustration',/./)].filter(Boolean)}
let sg=[],sgi=-1;
function initSearch(){const inp=$('q'),ph=$('qph'),box=$('search');const ex=searchExamples();
  (async()=>{if(!ex.length)return;if(calm()){ph.textContent=ex[0];return}
    for(let i=0;;i++){const w=ex[i%ex.length];for(let k=1;k<=w.length;k++){ph.textContent=w.slice(0,k);await sleep(48+Math.random()*50)}await sleep(1800);for(let k=w.length-1;k>=0;k--){ph.textContent=w.slice(0,k);await sleep(20)}await sleep(380)}})();
  inp.addEventListener('input',()=>{box.classList.toggle('has',!!inp.value);suggest(inp.value);if(!inp.value&&state.q){state.q='';renderLib()}});
  inp.addEventListener('focus',()=>suggest(inp.value));
  inp.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!sg.length)return;e.preventDefault();sgi=(sgi+(e.key==='ArrowDown'?1:-1)+sg.length+(sgi<0&&e.key==='ArrowUp'?1:0))%sg.length;paintSugg()}
    else if(e.key==='Enter'){e.preventDefault();if(sgi>=0)pickSugg(sgi);else searchAll(inp.value)}});
  document.addEventListener('mousedown',e=>{if(!e.target.closest('#search'))closeSugg()})}
function closeSugg(){sg=[];sgi=-1;const el=$('sugg');if(el){el.classList.remove('on');el.innerHTML=''}}
function suggest(raw){const q=raw.trim().toLowerCase();if(!q){closeSugg();return}
  const rank=a=>{const t=plain(a.title||'').toLowerCase();return t.startsWith(q)?0:t.includes(q)?1:2};
  const groups=[];const shelves=[];
  LIB.forEach(t=>t[2].forEach(s=>{const name=t[2].length>1?s[1]:t[1];if(name.toLowerCase().includes(q)||(t[1].toLowerCase().startsWith(q)&&s===t[2][0]))shelves.push({shelf:s[0],title:name})}));
  if(shelves.length)groups.push(['Library',shelves.slice(0,3),-1]);
  LIB.forEach(t=>t[2].forEach(s=>{if(s[0]==='voice')return;const hits=shelfItems(s).filter(a=>hay(a).includes(q)).sort((a,b)=>rank(a)-rank(b));if(hits.length)groups.push([s[1],hits.slice(0,3),rank(hits[0])])}));
  const top=groups.sort((a,b)=>a[2]-b[2]).slice(0,5);
  sg=[];sgi=-1;const el=$('sugg');
  el.innerHTML=top.map(([name,items])=>`<div class="sgroup"><h4>${name}</h4>${items.map(a=>{const i=sg.push(a)-1;const im=a.shelf||a.type==='copy'||a.type==='font'||a.type==='pack'?'':`<img src="${a.poster||a.thumb||a.src}" alt="">`;return `<button data-i="${i}" onmousedown="event.preventDefault()" onclick="pickSugg(${i})">${im}<span>${esc(plain(a.title))}</span></button>`}).join('')}</div>`).join('')||'<div class="none">Nothing matches.</div>';
  el.classList.add('on')}
function paintSugg(){document.querySelectorAll('#sugg button').forEach(b=>{const on=+b.dataset.i===sgi;b.classList.toggle('on',on);if(on)b.scrollIntoView({block:'nearest'})})}
function pickSugg(i){const a=sg[i];if(!a)return;closeSugg();$('q').blur();
  if(a.shelf)go('lib',a.shelf);else if(a.type==='copy')copyText(a.text,'Copied');else if(a.type==='font')go('lib','font');else openAsset(a.id)}
function searchAll(raw){const q=raw.trim().toLowerCase();closeSugg();$('q').blur();if(!q)return;state.q=q;if(isOn('lib')){history.replaceState(null,'','#lib');renderLib()}else{history.pushState(null,'','#lib');route()}}

/* ---------- preview (in place, back route) ---------- */
let pvList=[],pvIdx=-1,pvPushed=false;
function openAsset(id){pvList=[...document.querySelectorAll('.screen.on .card')].map(el=>{const m=(el.getAttribute('onclick')||'').match(/openAsset\('([^']+)'\)/);return m?m[1]:null}).filter(Boolean);if(!pvList.length)pvList=[id];pvIdx=pvList.indexOf(id);if(pvIdx<0){pvList=[id];pvIdx=0}pvPushed=true;location.hash='asset/'+id}
function stepPreview(d){if(!pvList.length)return;pvIdx=(pvIdx+d+pvList.length)%pvList.length;history.replaceState(null,'','#asset/'+pvList[pvIdx]);showPreview(pvList[pvIdx])}
function showPreview(id){
  const a=allItems().find(x=>x.id===id);if(!a)return;const st=$('pvstage'),sd=$('pvside');st.className='stage';
  if(a.type==='video')st.innerHTML=`<video src="${a.src}" poster="${a.poster}" controls autoplay playsinline ${a.source?'loop muted':''}></video>`;
  else if(a.type==='pack'){st.classList.add('pack');st.innerHTML=`<iframe src="${a.preview}" title="${esc(a.title)}"></iframe>`}
  else if(a.type==='audio')st.innerHTML=`<div style="width:100%"><img src="${a.art||a.thumb}" style="width:100%;margin-bottom:14px" alt=""><audio src="${a.src}" controls autoplay></audio></div>`;
  else if(a.type==='icon'){st.classList.add('icon');st.innerHTML=`<img src="${a.src}" alt="">`}
  else if(a.group==='org')st.innerHTML=`<div class="logo3"><div><img src="${a.src}" alt=""></div><div><img src="${a.mono?a.mono.black:a.src}" alt=""></div><div class="dark"><img src="${a.mono?a.mono.white:a.src}" alt=""></div></div>`;
  else if(a.group==='illustration'){st.classList.add('ill');st.innerHTML=`<img src="${a.src}" alt="">`}
  else{if(a.dark)st.classList.add('dark');st.innerHTML=`<img src="${a.src}" alt="">`}
  const useIn=()=>'';
  const down=(src,label,black)=>`<a class="btn ${black?'black':''}" href="${src}" download>${label||'Download'}</a>`;
  let actions;
  if(a.type==='gif')actions=down(a.src,'Download GIF',1)+down(a.mp4,'Download MP4')+`<a class="btn" href="${base()}assets/gifs/src/gif.html?g=${a.src.split('/').pop().replace('.gif','')}" target="_blank">Open the source</a>`;
  else if(a.type==='pack')actions=down(a.src,'Download the pack',1)+(a.files||[]).map(f=>down(f,f.split('/').pop())).join('');
  else if(a.type==='icon')actions=`<button class="btn black" onclick="copySvg('${a.src}')">Copy SVG</button>`+down(a.src);
  else if(a.group==='org')actions=down(a.src,'Download color',1)+(a.mono?`<div class="two">${down(a.mono.black,'Black')}${down(a.mono.white,'White')}</div>`:'');
  else if(a.group==='illustration')actions=`<button class="btn black" onclick="copySvg('${a.src}')">Copy SVG</button>`+down(a.src);
  else if(a.group==='flat')actions=useIn('illustration-headline','ill','Use in an image')+down(a.src);
  else if(a.group==='expert')actions=useIn('expert-spotlight','expert','Use in an image')+down(a.src);
  else if(['background','photo','hero','header','aibp'].includes(a.group))actions=useIn('photo-headline','photo','Use as the photo')+down(a.src);
  else if(['card','aipost'].includes(a.group))actions=useIn('product-moment','shot','Use as the product shot')+down(a.src);
  else if(a.source)actions=down(a.src,'Download MP4',1)+`<a class="btn" href="${base()}${a.source}" target="_blank">Open the source</a>`;
  else actions=down(a.src,'Download',1);
  /* a template says how it moves: that line is the thing being taught */
  sd.innerHTML=`<h2>${esc(plain(a.title))}</h2>${a.use?`<dl class="facts">${[['Use it for',a.use],['Not for',a.avoid],['How it comes in',a.sub],['Key',a.key],['Logos',a.logos],['Colour',a.colour]].filter(r=>r[1]).map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>`:a.source&&a.sub?`<p class="how">${esc(a.sub)}</p>`:''}${actions}`;
  $('pv').classList.add('on');
}
function closePreview(silent){const pv=$('pv');if(!pv.classList.contains('on'))return;pv.classList.remove('on');pv.querySelectorAll('video,audio').forEach(v=>v.pause());$('pvstage').innerHTML='';if(!silent&&location.hash.startsWith('#asset/')){if(pvPushed)history.back();else location.hash=state.tab?'lib/'+state.tab:'lib'}pvPushed=false}
async function copySvg(src){try{const t=await (await fetch(src)).text();copyText(t,'SVG copied')}catch(e){copyText(base()+src,'Link copied')}}

/* ---------- export helpers ---------- */
function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}
function wrapText(ctx,text,maxW){const words=String(text||'').split(' '),lines=[];let line='';for(const w of words){const t=line?line+' '+w:w;if(ctx.measureText(t.replace(/[\[\]]/g,'')).width>maxW&&line){lines.push(line);line=w}else line=t}if(line)lines.push(line);if(lines.length>1&&lines[lines.length-1].split(' ').length===1){const prev=lines[lines.length-2].split(' ');if(prev.length>1){lines[lines.length-1]=prev.pop()+' '+lines[lines.length-1];lines[lines.length-2]=prev.join(' ')}}return lines}
function roundRect(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function drawRich(x,line,ax,y,align,ink,accent){const parts=line.split(/(\[[^\]]+\])/).filter(Boolean);const widths=parts.map(p=>x.measureText(p.replace(/[\[\]]/g,'')).width);const tw=widths.reduce((a,b)=>a+b,0);let cx=align==='center'?ax-tw/2:align==='right'?ax-tw:ax;x.textAlign='left';parts.forEach((p,i)=>{const b=p.startsWith('[');x.fillStyle=b?(accent||PAL.blue):ink;x.fillText(p.replace(/[\[\]]/g,''),cx,y);cx+=widths[i]})}
async function fontsReady(){try{await document.fonts.load('500 100px Season');await document.fonts.load('500 100px "Season Mix"');await document.fonts.load('400 40px Macan');await document.fonts.load('600 40px Macan')}catch(e){}}
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')||'le';
async function exportCurrent(){const name=slug($('etitle').value);
  if(state.kind==='image'){const b=await renderImageFull();dl(b,`${name}-${SIZES[ED.ratio].join('x')}.png`);addProject({t:$('etitle').value,m:ED.t.name+' · '+SIZES[ED.ratio].join('×'),th:$('canvasImg').src,kind:'image',tid:ED.t.id,d:ED.d,ratio:ED.ratio});toast('Downloaded')}
  else if(state.kind==='deck')exportDeck('pdf')}

/* ---------- projects ---------- */
let projects=[],delAsk=null;
const saveProjects=()=>{try{localStorage.setItem('le-projects',JSON.stringify(projects))}catch(e){}};
function restoreProjects(){try{projects=JSON.parse(localStorage.getItem('le-projects')||'[]')}catch(e){projects=[]}renderProjects()}
function addProject(p){const id=ED.pid||p.id||(crypto.randomUUID?crypto.randomUUID():String(Date.now()));projects=projects.filter(q=>q.id!==id);projects.unshift({...p,id,at:new Date().toISOString()});projects=projects.slice(0,60);saveProjects();renderProjects()}
function renderProjects(){$('projnew').style.visibility=projects.length?'visible':'hidden';
  $('projlist').innerHTML=projects.length?`<div class="pgrid">${projects.map((p,i)=>`<div class="proj"><div class="th" onclick="openProject(${i})" style="background-image:url('${p.th||''}')"></div><div class="prow2"><span class="t" onclick="openProject(${i})">${esc(p.t)}</span>${delAsk===p.id?`<span class="ask"><button onclick="deleteProject('${p.id}')">Confirm</button><button onclick="delAsk=null;renderProjects()">Cancel</button></span>`:`<button class="del" onclick="delAsk='${p.id}';renderProjects()">Delete</button>`}</div></div>`).join('')}</div>`:`<div class="empty big"><button class="btn black" onclick="go('make')">Make something</button></div>`}
function deleteProject(id){projects=projects.filter(p=>p.id!==id);delAsk=null;saveProjects();renderProjects();toast('Deleted')}
function openProject(i){const p=projects[i];if(p.kind==='image'&&p.tid&&TEMPLATES.find(t=>t.id===(TPL_ALIAS[p.tid]||p.tid)))startImage(p.tid,p);else if(p.kind==='deck'&&p.deck)startDeck(p.deck.type,p);else toast('Coming soon')}

/* ---------- what the brief and the guidelines say, read from the files themselves ---------- */
function brief(name){const s=('\n'+BRIEF).split(/\n## /).find(x=>x.toLowerCase().startsWith(name.toLowerCase()));if(!s)return [];
  return s.split('\n').slice(1).map(l=>l.trim()).filter(l=>/^(\d+\.|-)\s/.test(l)).map(l=>l.replace(/^(\d+\.|-)\s+/,'').replace(/`/g,''))}
const briefPaletteRules=()=>((BRIEF.match(/\nRules: (.*)/)||[])[1]||'').split(/(?<=\.)\s+/).filter(Boolean).map(s=>s[0].toUpperCase()+s.slice(1));
async function guide(){if(GUIDE)return GUIDE;try{GUIDE=new DOMParser().parseFromString(await (await fetch('brand/chat-guidelines.html')).text(),'text/html')}catch(e){GUIDE=document.implementation.createHTMLDocument('')}return GUIDE}
const guideRules=(doc,id)=>[...doc.querySelectorAll(`#${id} .rules li`)].map(li=>{const c=li.cloneNode(true);const n=c.querySelector('span');if(n)n.remove();return c.textContent.trim()});

/* ---------- motion: how Leland moves. One rule a line, each with a demo that plays when it comes into view and again on hover or click.
   Sentences come from the chat interface guidelines (read from the file), the film presets below, or state a number plainly.
   Numbers come from data/motion-ref.json (measured from the films) and the guidelines' own CSS. ---------- */
const FILM={
  typed:'Typed. Characters arrive left to right from where the finished line sits. Fast, about 45 characters a second; the rhythm comes from pauses, not slow letters.',
  words:'Words. Each word fades up from below with a touch of blur, a tenth of a second apart. The house treatment for taglines and end cards.',
  rise:'Rise. A whole line or card rises and fades in. Used for UI cards and stacked status lines, never a hero headline.',
  dissolve:'Dissolve. A 0.35s cross-dissolve between scenes. Lockups and typed headlines leave on a hard cut.',
  draw:'The mark draws on stroke by stroke, holds a beat, then the wordmark types in while the lockup re-centres. This is what the films do.',
  fade:'On dark end cards the finished lockup fades in over a quarter second above a headline that already landed.'};
const CHECK='<svg class="ck" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>';
let WM=null;
/* the lockup's wordmark, split into its letters so it can type in */
async function wordmark(){if(WM)return WM;const t=await (await fetch('assets/brand/logo.svg')).text();const d=[...t.matchAll(/<path d="([^"]+)"/g)].map(m=>m[1]);
  const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg');s.style.cssText='position:absolute;width:0;height:0;visibility:hidden';document.body.appendChild(s);
  const bb=(d[3]||'').split(/(?=M)/).filter(Boolean).map(p=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',p);s.appendChild(e);const b=e.getBBox();return {p,x0:b.x,x1:b.x+b.width}}).sort((a,b)=>a.x0-b.x0);s.remove();
  const L=[];bb.forEach(b=>{const c=L[L.length-1];if(c&&b.x0<c.x1-.3){c.p+=b.p;c.x1=Math.max(c.x1,b.x1)}else L.push({...b})});
  return WM={letters:L,x0:L[0].x0,x1:L[L.length-1].x1}}
async function renderMotion(){
  const g=await guide();let R={};try{R=await (await fetch('data/motion-ref.json')).json()}catch(e){}
  const G=(id,i)=>guideRules(g,id)[i]||'';
  const tx=R.text||{},lg=R.logo||{},hd=R.hold||{},v=(o,k,d)=>(o&&o[k])||d;
  const D={cps:v(tx.typed,'chars_per_s',45),word:v(tx.words,'per_word',.25),wgap:v(tx.words,'stagger',.1),lgap:v(tx.words,'line_stagger',.5),rise:v(tx.rise,'speed',.4),rgap:v(tx.rise,'stagger',.1),
    fade:v((R.transition||{}).fade,'dur',.35),lfade:v(lg.fade,'dur',.25),draw:v(lg.leo,'mark_only',.55),lock:v(lg.leo,'dur',1.5),hold:v(hd,'headline_after_settle',1),end:v(hd,'end_card',2.2)};
  const tag=re=>plain((copyItems('tagline').find(c=>re.test(c.text))||{}).text||'');
  const T={own:tag(/^Own/),home:tag(/^The home/),there:tag(/^Get there/),goals:tag(/^Accomplish/)};
  const WM_=await wordmark().catch(()=>null);
  const scenes=byGroup('scene').filter(a=>a.from==='film-get-there-with-the-people-whove-been-there').slice(0,2);   // two full-frame scenes that follow each other
  /* the guidelines' own widget and chat demo lines */
  const ONE=['Individual contributor','Manager','Director or above'],MANY=['Research synthesis','Concepts and mockups','Design QA','Presentations','Email','Data'];
  const ASK=['Which tasks take up most of your week?','What would you hand to AI this quarter?'];
  const opts=l=>`<div class="opts">${l.map(o=>`<div class="opt">${esc(o)}</div>`).join('')}</div>`;
  const btn=(label,cls)=>`<button class="btn black mb ${cls||''}"><span class="lb">${label}</span>${CHECK}</button>`;
  const s=x=>+(+x).toFixed(2)+'s';
  const row=(n,text,id,html,h)=>`<div class="mrule" data-demo="${id}"><div class="mline"><span>${n}</span><div>${esc(text)}</div></div><div class="mdemo" style="height:${h}px">${html}</div></div>`;
  const sec=(title,rows)=>`<section><h2>${title}</h2>${rows.map((r,i)=>row(i+1,...r)).join('')}</section>`;
  $('motionbody').innerHTML=
    sec('Text',[
      [G('voice',0),'speak','<p class="say"></p>',40],
      [G('voice',1),'beat','<p class="say"></p>',40],
      [FILM.typed,'typed','<p class="head"></p>',44],
      [FILM.words,'words','<p class="head"></p>',44],
      [FILM.rise,'rise',`<p class="say mr">${esc(T.goals)}</p>`,40]])
   +sec('Buttons',[
      ['Press scales to 0.97 over 120ms. Release returns over 200ms.','press',btn('Continue'),36],
      ['Hover drops to 85% opacity over 200ms. Nothing moves.','hover',btn('Continue'),36],
      ['Keyboard focus draws a 2px ink ring, 2px outside the button. It does not animate.','focus',btn('Continue'),40],
      ['Disabled is 28% opacity. It fades to full over 200ms.','off',btn('Continue'),36],
      [G('widgets',2),'one',opts(ONE),48],
      [G('widgets',0),'many',`${opts(MANY)}<div class="macts">${btn('Continue','off')}</div>`,152],
      ['Loading shimmers the label and holds the width. Done swaps the label for a check over 200ms.','load',btn('Download'),36]])
   +sec('Transitions',[
      [`Fade. Text leaves on a ${s(D.fade)} blur-fade.`,'fade',`<p class="head mf">${esc(T.own)}</p>`,44],
      [FILM.dissolve,'dissolve',`<div class="mfr">${scenes.map((a,i)=>`<img src="${a.poster}" class="${i?'':'on'}" alt="">`).join('')}</div>`,180],
      [G('motion',2),'slide',`<p class="say ms on">${esc(ASK[0])}</p>`,40]])
   +sec('Logo',[
      [G('logo',0),'mark','<div class="lmw"></div>',96],
      [FILM.draw,'lockup',`<div class="mfr"><div class="lock"><div class="lmw"></div><div class="wm">${WM_?`<svg viewBox="${WM_.x0} 0 ${WM_.x1-WM_.x0} 24">${WM_.letters.map(l=>`<path d="${l.p}"/>`).join('')}</svg>`:''}</div></div></div>`,180],
      [FILM.fade,'outro',`<div class="mfr dark"><img class="lk" src="assets/brand/logo-white.svg" alt=""><p class="head">${esc(T.home)}</p></div>`,180]])
   +`<section><h2>Timing and easing</h2><div class="mtime"><table>${[
      ['Typed',`${D.cps} characters a second`],['Words',`${s(D.word)} a word, ${s(D.wgap)} apart`],['Lines',`${s(D.lgap)} apart`],['Rise',`${s(D.rise)}, ${s(D.rgap)} apart`],
      ['Dissolve',s(D.fade)],['Lockup fade',s(D.lfade)],['Mark draws on',s(D.draw)],['Lockup, first motion to settled',s(D.lock)],['Headline holds',s(D.hold)],['End card holds',s(D.end)],
      ['Selection','0.2s'],['Disabled to enabled','0.2s'],['Press','0.12s down, 0.2s up'],['Curve','cubic-bezier(.2,.8,.2,1)']
     ].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>
     <div class="mcurve" data-demo="curve"><svg viewBox="0 0 120 120"><path class="ax" d="M0 0V120H120"/><path class="cv" d="M0 120C24 24 24 0 120 0"/></svg><i></i></div></div></section>`;

  /* ----- the demos. `w` waits, or returns at once when the demo is only being set to its finished state ----- */
  const marks=new Map();const markOf=h=>{if(!marks.has(h))marks.set(h,mountMark(h,{phase:'draw'}));return marks.get(h)};
  const still=(els,fn)=>{els.forEach(e=>e.style.transition='none');fn();void document.body.offsetWidth;els.forEach(e=>e.style.transition='')};
  async function speak(p,text,w){p.textContent='';const ws=text.split(' ');for(let i=0;i<ws.length;i++){let x=ws[i];const em=/^\*.*\*$/.test(x);if(em){x=x.replace(/\*/g,'');await w(260)}
    const sp=document.createElement('span');sp.className='w';sp.textContent=x;p.appendChild(sp);if(i<ws.length-1)p.append(' ');void sp.offsetWidth;sp.classList.add('on');
    let d=58+Math.min(x.length,10)*8;if(/[,;]$/.test(x))d+=170;else if(/[.?!]$/.test(x))d+=340;if(em)d+=200;await w(d)}}
  const draw=(api,dur,w,live)=>{const d1=api.T.draw[1]-.5;if(!live){api.render(d1+.2);return Promise.resolve()}
    return new Promise(res=>{const t0=performance.now();const f=now=>{const t=(now-t0)/1000;if(!w.alive()){res();return}api.render(t<dur?d1*t/dur:d1+.2);if(t<dur)requestAnimationFrame(f);else res()};requestAnimationFrame(f)})};
  const DEMO={
    speak:(e,w)=>speak(e.querySelector('p'),T.there,w),
    beat:(e,w)=>speak(e.querySelector('p'),T.own.replace(/(\S+)$/,'*$1*'),w),
    async typed(e,w){const p=e.querySelector('p');for(let k=0;k<=T.home.length;k++){p.textContent=T.home.slice(0,k);await w(1000/D.cps)}},
    async words(e,w){const p=e.querySelector('p');p.innerHTML=T.there.split(' ').map(x=>`<span class="mw">${esc(x)}</span>`).join(' ');void p.offsetWidth;for(const x of p.children){x.classList.add('on');await w(D.wgap*1000)}},
    async rise(e,w){const p=e.querySelector('p');still([p],()=>p.classList.remove('on'));await w(120);p.classList.add('on')},
    async press(e,w){const b=e.querySelector('.mb');await w(300);b.classList.add('dn');await w(220);b.classList.remove('dn')},
    async hover(e,w,live){const b=e.querySelector('.mb');b.classList.remove('hv');if(!live)return;await w(300);b.classList.add('hv');await w(1100);b.classList.remove('hv')},
    async focus(e,w,live){const b=e.querySelector('.mb');b.classList.remove('fc');if(!live)return;await w(300);b.classList.add('fc');await w(1600);b.classList.remove('fc')},
    async off(e,w){const b=e.querySelector('.mb');still([b],()=>b.classList.add('off'));await w(900);b.classList.remove('off')},
    async one(e,w){const o=e.querySelector('.opts');still([...o.children],()=>{o.classList.remove('locked');[...o.children].forEach(c=>c.classList.remove('sel'))});await w(800);o.children[1].classList.add('sel');await w(400);o.classList.add('locked')},
    async many(e,w){const o=e.querySelector('.opts'),b=e.querySelector('.mb');still([...o.children,b],()=>{[...o.children].forEach(c=>c.classList.remove('sel'));b.classList.add('off')});await w(800);for(const i of [0,1,3]){o.children[i].classList.add('sel');b.classList.remove('off');await w(650)}},
    async load(e,w,live){const b=e.querySelector('.mb');still([...b.children],()=>b.classList.remove('ld','ok'));if(!live)return;await w(400);b.classList.add('ld');await w(1600);b.classList.remove('ld');b.classList.add('ok');await w(1800);b.classList.remove('ok')},
    async fade(e,w,live){const p=e.querySelector('p');still([p],()=>p.classList.remove('out'));if(!live)return;await w(400);p.classList.add('out');await w(D.fade*1000+500);still([p],()=>p.classList.remove('out'))},
    async dissolve(e,w,live){if(!live)return;const im=[...e.querySelectorAll('img')];if(im.length<2)return;await w(300);const on=im.findIndex(i=>i.classList.contains('on'));im.forEach((i,k)=>i.classList.toggle('on',k!==on))},
    async slide(e,w,live){const p=e.querySelector('p');if(!live)return;const next=ASK[(ASK.indexOf(p.textContent)+1)%ASK.length];still([p],()=>{p.classList.remove('on');p.textContent=next});await w(120);p.classList.add('on')},
    mark:(e,w,live)=>{const a=markOf(e.querySelector('.lmw'));return draw(a,a.T.draw[1]-.5,w,live)},
    async lockup(e,w,live){const a=markOf(e.querySelector('.lmw')),wm=e.querySelector('.wm'),L=[...wm.querySelectorAll('path')];if(!WM_)return draw(a,D.draw,w,live);
      const u=wm.querySelector('svg').getBoundingClientRect().height/24,full=(WM_.x1-WM_.x0)*u;
      if(!live){a.render(a.T.draw[1]-.3);L.forEach(l=>l.style.opacity=1);wm.style.width=full+'px';return}
      still([wm],()=>{L.forEach(l=>l.style.opacity=0);wm.style.width='0px'});a.render(0);await w(200);await draw(a,D.draw,w,true);await w(250);
      const per=Math.min(.6,D.lock-D.draw-.25)*1000/L.length;for(let i=0;i<L.length;i++){L[i].style.opacity=1;wm.style.width=((WM_.letters[i].x1-WM_.x0)*u)+'px';await w(per)}wm.style.width=full+'px'},
    async outro(e,w,live){const k=e.querySelector('.lk');if(!live){k.classList.add('on');return}still([k],()=>k.classList.remove('on'));await w(700);k.classList.add('on')},
    async curve(e,w,live){const d=e.querySelector('i');still([d],()=>d.classList.remove('on'));if(!live)return;await w(200);d.classList.add('on')}};
  const play=(el,live)=>{live=live&&!calm();const tok=el._tok=(el._tok||0)+1;const w=async ms=>{if(live)await sleep(ms);if(el._tok!==tok)throw 0};w.alive=()=>el._tok===tok&&el.isConnected;
    Promise.resolve().then(()=>DEMO[el.dataset.demo](el,w,live)).catch(e=>{if(e!==0)console.error(e)})};
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);play(x.target,true)}}),{threshold:.6});
  document.querySelectorAll('#motionbody [data-demo]').forEach(el=>{play(el,false);io.observe(el);el.addEventListener('mouseenter',()=>play(el,true));el.addEventListener('click',()=>play(el,true))})}

/* ---------- brand: the board and the brief, then the chat interface guidelines whole ---------- */
function renderBrand(){
  /* Brand is what Leland looks like: the things themselves. The rules about using them are on the Skill page; how things move is on Motion. */
  const sw=(n,hex,dark)=>`<div style="background:${hex}${dark?';color:#fff':''}"><b>${n}</b><span>${hex}</span></div>`;
  const board=byGroup('photo').filter(a=>/^photo-board-([1-9]|10)$/.test(a.id));
  const sec=(title,body)=>`<section><h2>${title}</h2>${body}</section>`;
  $('brandbody').innerHTML=`
  <div class="board"><iframe src="brand/board.html" title="Leland 2.0 brand board"></iframe></div>
  ${sec('Colour',`<div class="sw">${sw('White','#FFFFFF')}${sw('Ink','#010101',1)}${sw('Body','#222222',1)}${sw('Blue','#4362D0',1)}${sw('Blue fill','#89ABE8')}${sw('Yellow','#F9DA7F')}${sw('Slate','#8A99A5',1)}${sw('Beige','#F3F1E6')}</div>`)}
  ${sec('Lockup',`<div class="lockups"><div><img src="assets/brand/logo.svg" alt=""></div><div style="background:#010101"><img src="assets/brand/logo-white.svg" alt=""></div><div style="background:#89ABE8"><img src="assets/brand/logo-white.svg" alt=""></div><div><img src="assets/brand/mark.svg" class="mk" alt=""></div></div>`)}
  ${sec('Type',`<div class="typebox"><div><span class="s">${esc(((M.brand.taglines||[])[3])||'')}</span><small>Season Mix 500</small></div><div><span class="m">${esc((M.brand.pitch||{}).oneliner||'')}</span><small>Macan 400 / 500 / 600</small></div></div>`)}
  ${sec('Photography',`<div class="rows">${photoRows(board)}</div>`)}
  ${sec('Illustration',`<div class="illrow">${byGroup('illustration').filter((a,i)=>i%37===0).slice(0,8).map(a=>`<div onclick="openAsset('${a.id}')" ${tip(a)}><img src="${a.src}" alt=""></div>`).join('')}</div>`)}
  <iframe id="guide" src="brand/chat-guidelines.html" title="Chat interface guidelines" scrolling="no"></iframe>`}

/* ---------- the skill: Leonardo 3. Its rules are the only rules; they are read from the skill's own files so the page never drifts from what Claude follows ---------- */
const SKILLDIR='skills/leonardo-3/';let RULES='';
function ruleBlocks(md){ /* -> [{title, rules:[{n,text,sub:[]}]}] : headings and numbered rules only */
  const out=[];let cur=null,last=null;md.split('\n').forEach(l=>{let m;
    if((m=l.match(/^## (.+)/))){cur={title:m[1].replace(/\s*\(.*\)\s*$/,''),rules:[]};out.push(cur);last=null}
    else if(cur&&(m=l.match(/^(\d+)\. (.+)/))){last={n:+m[1],text:m[2],sub:[]};cur.rules.push(last)}
    else if(last&&(m=l.match(/^\s+- (.+)/)))last.sub.push(m[1])});
  return out.filter(b=>b.rules.length)}
const ruleHTML=r=>`<li id="rule-${r.n}"><span>${r.n}</span><div>${inlineMd(r.text)}${r.sub.length?`<ul class="sub">${r.sub.map(x=>`<li>${inlineMd(x)}</li>`).join('')}</ul>`:''}${window.DODONT&&DODONT[r.n]?ddHTML(r.n):''}</div></li>`;
const inlineMd=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
async function renderSkill(){
  const get=async f=>{try{return await (await fetch(SKILLDIR+'references/'+f)).text()}catch(e){return ''}};
  const [r,v]=await Promise.all([get('rules.md'),get('video.md')]);RULES=r;
  const part=(name,md)=>`<h2 class="part">${name}</h2>`+ruleBlocks(md).map(b=>`<section><h3>${esc(b.title)}</h3><ul class="rules num">${b.rules.map(ruleHTML).join('')}</ul></section>`).join('');
  $('skillbody').innerHTML=ADD+part('Rules',r)+part('Video rules',v)}
/* how to add the skill, in Claude's own menu names (support.claude.com, Use skills in Claude) */
const ADD=`<h2 class="part">Add it to Claude</h2><ol class="steps">
<li>Download Leonardo 3 with the button above. Keep it as a zip.</li>
<li>In Claude, open Settings, then Capabilities, and turn on Code execution and file creation. It may be called Create and edit files.</li>
<li>Open Customize, then Skills.</li>
<li>Click +, then Create skill, then Upload a skill.</li>
<li>Choose the zip. Leonardo 3 appears in your list. Switch it on.</li>
<li>Remove any older Leonardo skill from the same list, so Claude does not pick it.</li>
</ol>
<h2 class="part">Use it</h2><ol class="steps">
<li>Start a chat and type /leonardo, or ask for anything to be made on brand for Leland.</li>
<li>Give it your own words. Leonardo does not write headlines.</li>
<li>It hands back one file you can open, share or present.</li>
</ol>`;
