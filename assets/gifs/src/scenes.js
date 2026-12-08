/* One function per GIF. Each gets the art area (640 x 568, right of the headline) and the timeline; the headline has landed by T.
   Labels are the ones the first versions of these GIFs carried. Nothing here states a figure that was not already on the shelf. */
const P='../../photos/',E='../../experts/',O='../../orgs/',F='../../illus/flat/',K='../../kit/',B='../../brand/';
const T=.9;
const el=(A,cls,x,y,w,h,html,st)=>{const e=document.createElement('div');e.className=cls;e.style.cssText=`left:${x}px;top:${y}px;${w!=null?`width:${w}px;`:''}${h!=null?`height:${h}px;`:''}${st||''}`;e.innerHTML=html||'';A.appendChild(e);return e};
const ph=(A,src,x,y,w,h,st)=>el(A,'ph',x,y,w,h,'',`background-image:url('${src}');${st||''}`);
const face=(A,slug,x,y,s,st)=>ph(A,E+slug+'.jpg',x,y,s,s,'border-radius:16px;'+(st||''));
const txt=(A,s,x,y,cls)=>el(A,'t '+(cls||''),x,y,null,null,s);
const lines=(ws,x0,y0,gap,W)=>ws.map((w,i)=>`<i class="sk" style="left:${x0}px;top:${y0+i*(gap||24)}px;width:${Math.round((W||100)*w/100)}px"></i>`).join('');
const sheet=(A,x,y,w,h,ws)=>el(A,'c',x,y,w,h,lines(ws||[60,100,90,96,70],18,22,22,w-36));
const pop={y:26,opacity:0,scale:.92,duration:.6};
const FACES=['laura-b','alessandro-v','nneoma-u','braden-a','meghna-s','ryan-p','claudia-p','theo-m','jiali-y','anant-s','ava-b','spencer-s','susan-l','mia-t','isabela-u','gregory-g'];

const SCENES={
/* A live session: people join one at a time */
cohort(A,tl){const m=ph(A,P+'man-video-call-home-office.jpg',0,0,640,400);m.classList.add('sh');
  const live=el(m,'t abs',22,18,null,null,'<i style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#fff;margin-right:10px"></i>Live','color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.35)');
  const f=FACES.slice(0,5).map((s,i)=>face(A,s,i*131,424,116));
  tl.from(m,{...pop,duration:.9},T-.4).from(live,{opacity:0,duration:.3},T+.4).from(f,{y:30,opacity:0,scale:.7,duration:.6,ease:'back.out(1.6)',stagger:.42},T+.7)
    .to(live.firstChild,{opacity:.25,duration:.5,repeat:5,yoyo:true,ease:'sine.inOut'},T+.5)},

/* Five steps, the top one is where you land */
ladder(A,tl){const cols=[0,1,2,3,4].map(i=>el(A,'',i*130,440-i*92,118,92+i*92,'',`border-radius:14px;background:${i===4?'#4362D0':'#f1f1f1'}`));
  const a=txt(A,'Use AI',0,548,'g'),b=txt(A,'Orchestration layer',0,548,'');b.style.left='auto';b.style.right='0px';
  cols.forEach(c=>c.style.transformOrigin='50% 100%');
  tl.from(cols,{scaleY:0,opacity:0,duration:.7,stagger:.22},T).from(a,{opacity:0,duration:.4},T+.2).from(b,{opacity:0,duration:.4},T+1.3)},

/* Eight hours sweep down to thirty minutes */
'hours-back'(A,tl){const im=ph(A,F+'clock.jpg',0,0,640,400);im.classList.add('sh');
  const bar=el(A,'',0,452,640,22,'','background:#0f0f10;transform-origin:0 50%');const a=txt(A,'<span class="num">8</span> hrs',0,492,''),b=txt(A,'<span class="num">30</span> min',0,492,'b');
  tl.from(im,{...pop,duration:.9},T-.4).from(bar,{scaleX:0,duration:.7},T+.4).from(a,{opacity:0,duration:.3},T+.6)
    .to(bar,{scaleX:.0625,duration:1.6,ease:'power2.inOut'},T+1.8).to(a,{opacity:0,duration:.3},T+2.6).from(b,{opacity:0,duration:.4},T+3)},

/* Your document, your sheet, your inbox, joined in order */
'your-work'(A,tl){const names=['Research','Draft','Send'];const line=el(A,'',90,214,460,3,'','background:#4362D0;transform-origin:0 50%');
  const s=names.map((n,i)=>sheet(A,i*225,110,190,210));const t=names.map((n,i)=>txt(A,n,i*225,340,'g'));
  tl.from(s,{...pop,stagger:.5},T).from(t,{opacity:0,duration:.4,stagger:.5},T+.2).from(line,{scaleX:0,duration:1,ease:'power2.inOut'},T+1.8).to(t,{color:'#0f0f10',duration:.3,stagger:.3},T+1.9)},

/* One comes on. The others follow. */
'builder-mindset'(A,tl){const f=FACES.slice(0,12).map((s,i)=>face(A,s,(i%4)*164,(i/4|0)*164+40,148,'filter:grayscale(1);opacity:.45'));
  tl.from(f,{opacity:0,scale:.9,duration:.5,stagger:.04},T-.2).to(f[5],{filter:'grayscale(0)',opacity:1,duration:.5},T+.9)
    .to(f.filter((_,i)=>i!==5),{filter:'grayscale(0)',opacity:1,duration:.5,stagger:{each:.12,from:5}},T+1.7)},

/* The in-tray empties into the out-tray, one sheet at a time */
'ai-employee'(A,tl){const a=txt(A,'In',0,40,'g'),b=txt(A,'Out',350,40,'g');el(A,'',0,84,290,3,'','background:#ececec');el(A,'',350,84,290,3,'','background:#ececec');
  const s=[0,1,2,3].map(i=>sheet(A,0,110+i*104,290,88,[55,100,80]));
  tl.from([a,b],{opacity:0,duration:.4},T-.2).from(s,{...pop,stagger:.1},T);
  s.forEach((e,i)=>tl.to(e,{x:350,duration:.7,ease:'power2.inOut'},T+1+i*.6).to(e,{borderColor:'#4362D0',duration:.2},T+1.6+i*.6))},

/* Each level lands on the one before it */
'five-levels'(A,tl){const c=[1,2,3,4,5].map(i=>el(A,'c ctr t',60+(i-1)*14,470-(i-1)*98,520-(i-1)*28,84,`<span>Level <span class="num">${i}</span></span>`,i===5?'background:#4362D0;border-color:#4362D0;color:#fff':''));
  tl.from(c,{y:-90,opacity:0,duration:.6,ease:'back.out(1.2)',stagger:.38},T)},

/* By hand, one at a time. Then it runs. */
'before-after'(A,tl){const col=(x,name)=>{txt(A,name,x,20,'g');const card=el(A,'c',x,64,300,440);
    return [0,1,2,3,4].map(i=>{el(card,'sk',64,36+i*84,190,null);el(card,'sk',64,58+i*84,120,null,'','opacity:.6');return el(card,'abs',22,30+i*84,28,28,'','border-radius:50%;border:2px solid #d5d5d5')})};
  const a=col(0,'Before'),b=col(340,'After');
  tl.from(A.children,{opacity:0,y:20,duration:.5,stagger:.08},T-.3)
    .to(a.slice(0,2),{background:'#0f0f10',borderColor:'#0f0f10',duration:.3,stagger:1.5},T+.8)
    .to(b,{background:'#4362D0',borderColor:'#4362D0',duration:.25,stagger:.09},T+2.9)},

/* Their folder, their work. Then the next company. */
'your-use-case'(A,tl){const names=['Research','Communication','Analysis'];
  const s=names.map((n,i)=>el(A,'c',110+i*18,40+i*74,420-i*36,220,`<span class="t abs" style="left:22px;top:18px">${n}</span>`+lines([100,86,94],22,64,22,300-i*36)));
  const fold=el(A,'c ctr',70,300,500,230,'');const logos=['Google','Microsoft','Goldman_Sachs'].map(f=>{const i=document.createElement('img');i.src=O+f+'.png';i.style.cssText='position:absolute;width:96px;height:96px;object-fit:contain;left:202px;top:67px';fold.appendChild(i);return i});
  tl.from(fold,{...pop},T-.3).from(logos[0],{opacity:0,scale:.8,duration:.4},T).from(s,{y:200,opacity:0,duration:.7,stagger:.3},T+.5)
    .set(logos.slice(1),{opacity:0},0).to(logos[0],{opacity:0,duration:.3},T+2.6).to(logos[1],{opacity:1,duration:.3},T+2.8).to(logos[1],{opacity:0,duration:.3},T+3.8).to(logos[2],{opacity:1,duration:.3},T+4)},

/* Three things lying apart become one */
'one-system'(A,tl){const names=['Skills','Agents','Workflows'];const frame=el(A,'',40,150,560,270,'','border:3px solid #4362D0;border-radius:26px;opacity:0');
  const c=names.map((n,i)=>el(A,'c ctr t',i*225,200,190,170,n));
  tl.from(c,{...pop,stagger:.3},T).to(c[0],{x:70,duration:.8,ease:'power2.inOut'},T+1.6).to(c[2],{x:-70,duration:.8,ease:'power2.inOut'},T+1.6)
    .to(c,{boxShadow:'0 0 0 rgba(0,0,0,0)',duration:.4},T+2.2).to(frame,{opacity:1,duration:.5},T+2.3)},

/* Each tile becomes a real person, then their name */
'real-names'(A,tl){const who=[['claudia-p','Claudia P.'],['nneoma-u','Nneoma U.'],['theo-m','Theo M.']];
  who.forEach(([s,n],i)=>{const x=i*220,g=el(A,'',x,120,200,240,'','background:#f1f1f1;border-radius:18px');const f=ph(A,E+s+'.jpg',x,120,200,240,'opacity:0');const t=txt(A,n,x,376,'');
    tl.from(g,{opacity:0,y:20,duration:.5},T-.3+i*.1).to(f,{opacity:1,duration:.6},T+.7+i*.9).from(t,{opacity:0,y:8,duration:.4},T+1+i*.9)})},

/* A question. An answer. Then the sky opens. */
'one-conversation'(A,tl){const d=ph(A,'../../img/sky-1.jpg',0,0,640,360);d.classList.add('sh');
  const q=el(A,'c',0,392,330,76,lines([100,62],76,22,22,220));face(q,'ryan-p',14,14,48,'border-radius:50%;position:absolute');
  const a=el(A,'c',310,484,330,76,lines([100,74],76,22,22,220));ph(a,B+'board-11.webp',14,14,48,48,'border-radius:50%;position:absolute');
  tl.from(q,{...pop},T-.2).from(a,{...pop},T+.8).from(d,{clipPath:'inset(100% 0 0 0 round 18px)',duration:1.1,ease:'power2.inOut'},T+1.7).fromTo(d,{backgroundSize:'112%'},{backgroundSize:'100%',duration:1.6},T+1.7)},

/* The photo wipes up from the bottom */
'get-there'(A,tl){const p=ph(A,B+'board-2.webp',90,0,460,568,'background-position:center 60%');p.classList.add('sh');
  tl.from(p,{clipPath:'inset(100% 0 0 0 round 18px)',duration:1.2,ease:'power2.inOut'},T-.3).fromTo(p,{backgroundSize:'125%'},{backgroundSize:'112%',duration:3.5,ease:'none'},T-.3)},

/* Pick the goal; the feed follows */
'your-feed'(A,tl){const a=txt(A,'MBA',0,10,'g'),b=txt(A,'Consulting',90,10,'g');
  const cards=['card-james','card-sofia'].map((c,i)=>ph(A,K+c+'.jpg',95,56+i*262,450,253));cards.forEach(c=>c.classList.add('sh'));
  tl.from([a,b],{opacity:0,duration:.4,stagger:.1},T-.3).to(a,{color:'#4362D0',duration:.3},T+.5).from(cards,{y:60,opacity:0,duration:.7,stagger:.25},T+.8)},

'own-your-future'(A,tl){const p=ph(A,B+'board-3.webp',90,0,460,568,'background-position:center 70%');p.classList.add('sh');
  tl.from(p,{...pop,duration:1},T-.4).fromTo(p,{backgroundSize:'125%'},{backgroundSize:'110%',duration:3.5,ease:'none'},T-.4)},

/* Every seat is licensed; one is in use. Then the rest come on. */
'licensed-vs-used'(A,tl){const s=[];for(let r=0;r<5;r++)for(let c=0;c<8;c++)s.push(el(A,'',c*82,60+r*92,66,76,'','border:2px solid #cfcfcf;border-radius:12px'));
  tl.from(s,{opacity:0,scale:.8,duration:.35,stagger:{each:.02,from:'start'}},T-.3).to(s[19],{background:'#4362D0',borderColor:'#4362D0',duration:.3},T+1)
    .to(s.filter((_,i)=>i!==19),{background:'#0f0f10',borderColor:'#0f0f10',duration:.3,stagger:{each:.05,from:19}},T+2.3)},

/* Four courses, each named as it is lowered onto the last */
'layered-support'(A,tl){const names=['AI Builder Foundations','AI Builder Program','Matched domain expert','Innovation Sprint'];
  const c=names.map((n,i)=>el(A,'c ctr t',40,420-i*118,560,100,n,i===3?'background:#4362D0;border-color:#4362D0;color:#fff':''));
  tl.from(c,{y:-80,opacity:0,duration:.6,ease:'back.out(1.2)',stagger:.5},T)},

/* The days fill from the first of October and stop where the holidays are blocked out */
'why-october'(A,tl){const months=[['October',31],['November',30],['December',31]],all=[],hol=[];
  months.forEach(([n,d],m)=>{txt(A,n,m*220,60,'g');for(let i=0;i<d;i++){const e=el(A,'',m*220+(i%7)*28,104+(i/7|0)*28,22,22,'','background:#ececec;border-radius:5px');(m===2&&i>=19?hol:all).push(e)}});
  tl.from(A.children,{opacity:0,duration:.4,stagger:.004},T-.3).to(hol,{background:'#c9d8f5',duration:.4},T+.5).to(all,{background:'#0f0f10',duration:.2,stagger:.028},T+.9)},

/* Leadership, then squads, then company-wide */
waves(A,tl){const f=FACES.slice(0,15).map((s,i)=>face(A,s,(i%5)*131,(i/5|0)*131+30,116,'filter:grayscale(1);opacity:.35'));
  const t=['Leadership','Squads','Company-wide'].map(n=>txt(A,n,0,440,''));const grp=[[7],[2,6,8,12,1,3],[0,4,5,9,10,11,13,14]];
  tl.from(f,{opacity:0,scale:.9,duration:.4,stagger:.03},T-.3).set(t,{opacity:0},0);
  grp.forEach((g,i)=>{const at=T+.8+i*1.3;tl.to(g.map(k=>f[k]),{filter:'grayscale(0)',opacity:1,duration:.5,stagger:.06},at).to(t[i],{opacity:1,duration:.3},at);if(i<2)tl.to(t[i],{opacity:0,duration:.25},at+1.05)})},

/* One person. The piles keep growing. */
'manager-of-agents'(A,tl){const f=face(A,'mia-t',0,200,150);f.classList.add('sh');
  ['Research','Outreach','Reporting'].forEach((n,c)=>{const x=200+c*150;txt(A,n,x,500,'g');
    for(let i=0;i<5;i++){const s=sheet(A,x,410-i*62,130,70,[60,100]);tl.from(s,{y:-40,opacity:0,duration:.45},T+.6+i*.55+c*.18)}});
  tl.from(f,{...pop},T-.3)},

/* The first level unlocks on day one */
'foundation-gate'(A,tl){const d=ph(A,F+'keys.jpg',0,0,640,400);d.classList.add('sh');
  const l=[1,2,3,4,5].map(i=>txt(A,`Level <span class="num">${i}</span>`,(i-1)*131,440,'g'));const bar=el(A,'',0,484,640,3,'','background:#ececec');const on=el(A,'',0,484,110,3,'','background:#4362D0;transform-origin:0 50%');
  tl.from([...l,bar],{opacity:0,duration:.4,stagger:.06},T-.3).from(on,{scaleX:0,duration:.6},T+.5).to(l[0],{color:'#4362D0',duration:.3},T+.6)
    .from(d,{clipPath:'inset(0 100% 0 0 round 18px)',duration:1.1,ease:'power2.inOut'},T+.9).fromTo(d,{backgroundSize:'112%'},{backgroundSize:'100%',duration:1.8},T+.9)},

/* Meetings fill every day. The one block that matters is handed to an expert. */
'day-jobs'(A,tl){const days=['Mon','Tue','Wed','Thu','Fri'],blocks=[];
  days.forEach((d,i)=>{txt(A,d,i*98,0,'g');[[40,70],[120,110],[240,60],[310,90]].forEach(([y,h],k)=>{if(i===2&&k===1)return;blocks.push(el(A,'',i*98,y+((i*37+k*11)%20),86,h-8,'','background:#ececec;border-radius:10px'))})});
  const key=el(A,'ctr t',196,140,86,102,'','background:#4362D0;border-radius:10px');const who=el(A,'c',300,430,340,110,'<span class="t abs" style="left:112px;top:24px">Claudia P.</span><span class="t g abs" style="left:112px;top:56px">Teach the team</span>');face(who,'claudia-p',16,15,80,'position:absolute');
  tl.from(blocks,{opacity:0,scaleY:.4,duration:.35,stagger:.06},T-.2).from(key,{opacity:0,scale:.8,duration:.4},T+1.4).from(who,{...pop},T+2)
    .to(key,{x:120,y:290,scale:.5,opacity:0,duration:.8,ease:'power2.inOut'},T+2.6).to(who,{borderColor:'#4362D0',duration:.3},T+3.2)},

/* Pulled out from the baseline mark to the follow-up mark */
measured(A,tl){const a=txt(A,'Baseline',0,330,'g'),b=txt(A,'Follow-up',0,330,'');b.style.left='auto';b.style.right='0px';
  el(A,'',0,250,640,3,'','background:#ececec');const t1=el(A,'',0,230,3,60,'','background:#0f0f10'),t2=el(A,'',637,230,3,60,'','background:#0f0f10');
  const bar=el(A,'',0,240,640,22,'','background:#0f0f10;transform-origin:0 50%');
  tl.from([a,t1],{opacity:0,duration:.4},T-.2).from(bar,{scaleX:0,duration:2,ease:'power2.inOut'},T+.5).from([b,t2],{opacity:0,duration:.4},T+2.3)},

/* The wall lifts. The two tables slide into one. */
silos(A,tl){const a=el(A,'c ctr t',0,180,280,210,'Sales'),b=el(A,'c ctr t',360,180,280,210,'Ops');const wall=el(A,'',318,120,4,330,'','background:#0f0f10');
  const frame=el(A,'',36,160,568,250,'','border:3px solid #4362D0;border-radius:26px;opacity:0');
  tl.from([a,b],{...pop,stagger:.15},T-.2).from(wall,{scaleY:0,duration:.4},T+.3).to(wall,{y:-380,opacity:0,duration:.8,ease:'power2.in'},T+1.5)
    .to(a,{x:46,duration:.8,ease:'power2.inOut'},T+2.2).to(b,{x:-46,duration:.8,ease:'power2.inOut'},T+2.2).to(frame,{opacity:1,duration:.5},T+2.9)},

/* The expert is already there. The trail lights down to you. */
'been-there'(A,tl){const top=el(A,'c',150,0,340,130,'<span class="t abs" style="left:126px;top:48px">Spencer S.</span>');face(top,'spencer-s',18,18,92,'position:absolute');
  const dots=[...Array(9)].map((_,i)=>el(A,'',316,160+i*30,8,8,'','border-radius:50%;background:#dcdcdc'));
  const you=el(A,'c',150,438,340,130,'<span class="t abs" style="left:126px;top:48px">You</span><i class="abs" style="left:18px;top:18px;width:92px;height:92px;border-radius:16px;background:#f1f1f1"></i>');
  tl.from(top,{...pop},T-.2).from(dots,{opacity:0,duration:.2,stagger:.03},T+.3).from(you,{...pop},T+.6).to(dots,{background:'#4362D0',duration:.2,stagger:.14},T+1.4).to(you,{borderColor:'#4362D0',duration:.3},T+2.7)},
};
