/* The do and the don't for every rule, 1 to 60 (build) and the video rules 61 on (buildVideo), drawn as two small frames under the rule on the Leonardo Skill page.
   build() returns { ruleNumber: [don't, do] }. Each side is plain HTML inside a 16:9 frame. Sizes are in cqw (1cqw = 1% of the frame's width),
   so a frame reads the same at any size. Styles are at the end of css/le.css (".dd").
   Headlines in the frames are approved lines from LE's copy, never new ones. The few "don't" lines that are invented are there to show the mistake.
   To change a pair, edit its entry. To add one for a new rule, add an entry under the rule's number: the page picks it up. */
(function(){
  let D=null;
  function build(){
    const S='Own your future.',H='Get there, with the people who’ve been there.',AI='Level up with AI';
    const one=((typeof M!=='undefined'&&M.brand&&M.brand.pitch&&M.brand.pitch.oneliner)||'').split(/(?<=\.)\s/)[0]; /* an approved line, first sentence, as body text */
    const P='assets/brand/board-2.webp',P2='assets/brand/board-3.webp',RAYS='assets/img/godrays-03.jpg',DOOR='assets/illus/flat/keys.jpg',FACE='assets/experts/laura-b.jpg';
    const h=(t,st)=>`<div class="h" style="${st||''}">${t}</div>`;
    const bars=(n,w,st)=>`<div class="bars" style="${st||''}">${Array.from({length:n},(_,i)=>`<i style="width:${w?w[i%w.length]:[92,100,84,96,70][i%5]}%"></i>`).join('')}</div>`;
    const pad=(inner,st)=>`<div class="pad" style="${st||''}">${inner}</div>`;
    const ctr=(inner,st)=>`<div class="ctr" style="${st||''}">${inner}</div>`;
    const b=t=>`<em class="b">${t}</em>`;
    const mark=(c,cls,st)=>`<i class="mk ${cls||''}" style="${st||''};background:${c};-webkit-mask:url(assets/brand/mark.svg) center/contain no-repeat;mask:url(assets/brand/mark.svg) center/contain no-repeat"></i>`;
    const logo=w=>`<img class="lg" style="width:${w}cqw" src="assets/brand/logo.svg" alt="">`;
    const card=(st,inner)=>`<div class="cd" style="${st||''}">${inner==null?bars(3):inner}</div>`;
    const ph=(src,st)=>`<div class="ph" style="background-image:url(${src});${st||''}"></div>`;
    const split=(l,r)=>`<div class="split">${l}${r}</div>`;
    const t=(s,st)=>`<div class="t" style="${st||''}">${s}</div>`;
    const mono=(s,st)=>`<div class="mono" style="${st||''}">${s}</div>`;
    const say=(s,st)=>`<div class="say" style="${st||''}">${s}</div>`;
    const sw=(c,st)=>`<i class="swb" style="background:${c};${st||''}"></i>`;
    const expert=st=>`<div class="cd ex" style="${st||''}">${ph(FACE,'')}<div>${bars(2,[70,45])}</div></div>`;
    const row=(inner)=>`<div class="rowi">${inner}</div>`;
    return {
    /* Restraint */
    1:[`<div class="pad" style="padding:4cqw;justify-content:flex-start">${h(S,'font-size:5cqw')}${bars(2,[90,60])}<div class="two">${card('')}${card('')}</div><div class="two" style="align-items:center">${ph(P,'height:9cqw;border-radius:1cqw')}<div style="display:flex;gap:2cqw;align-items:center">${sw('#F9DA7F','width:5cqw;height:5cqw;border-radius:50%')}${sw('#89ABE8','width:9cqw;height:3cqw')}${mark('#010101','sm')}</div></div></div>`,pad(h(S))],
    2:[pad([0,1,2].map(i=>`<div class="li" style="background:${['#E4ECFA','#FDF5DF','#E6F5EF'][i]}"><i class="star"></i>${bars(1,[[70,82,58][i]])}</div>`).join('')),pad([0,1,2].map(i=>`<div class="li">${bars(1,[[70,82,58][i]])}</div>`).join(''))],
    3:[pad(`<div style="border:.4cqw solid #010101;padding:4cqw;border-left:1.6cqw solid #4362D0">${h(S)}</div><i class="ln"></i>`),pad(h(S))],
    4:[`<div class="ui"><div class="tabs">${'<i></i>'.repeat(5)}</div><div class="two" style="margin:0">${[0,1,2,3].map(()=>`<div class="tog"><i></i>${bars(1,[60])}</div>`).join('')}</div>${bars(3)}<div class="btns">${'<i></i>'.repeat(3)}</div></div>`,pad(`<div class="h words">${S.split(' ').map((w,i)=>`<span style="animation-delay:${.3+i*.35}s">${w}</span>`).join(' ')}</div>`)],
    /* Text */
    5:[pad(`<div class="eb">About Leland</div>${h(S)}${bars(2,[70,48])}`),pad(h(S))],
    6:[pad(h('Get there, with the people who’ve been<br>there.')),pad(h('Get there, with the people<br>who’ve been there.'))],
    7:[pad(h('Unlock your limitless potential today!')+mono('written on the spot','margin-top:3cqw')),pad(h(S)+mono('from copy.json','margin-top:3cqw'))],
    8:[pad(h(H,'font-size:4.6cqw')+bars(6,[100,96,100,92,98,60],'margin-top:2.4cqw')+`<div class="two" style="margin-top:2.4cqw">${bars(4)}${bars(4)}</div>`,'padding:5cqw'),split(pad(h(S,'font-size:5.4cqw')),ph(P))],
    /* Colour */
    9:[`<div class="row5">${'<i style="background:#F3F1E6"></i>'.repeat(5)}</div>`,`<div class="row5">${'<i></i>'.repeat(3)}<i style="background:#F3F1E6"></i><i></i></div>`],
    10:[pad(h(S,'color:#8A99A5')+t(one,'color:#4362D0;margin-top:3cqw')),pad(h(S)+t(one,'color:#222;margin-top:3cqw'))],
    11:[pad(h(S),'background:#F9DA7F'),pad(`<div class="rank"><span>1</span>${h(S,'font-size:6cqw')}</div>`)],
    12:[pad(h(`${b('Get there')}, with the people ${b('who’ve been there')}.`)),pad(h(`Get there, with the people ${b('who’ve been there')}.`))],
    13:[pad(h(`Get there, with the people <em style="font-style:normal;color:#89ABE8">who’ve been there</em>.`)),split(pad(h(`Own ${b('your future')}.`,'font-size:5.4cqw')),`<div style="background:#89ABE8"></div>`)],
    14:[pad(h(S,'color:#8A99A5')),split(pad(h(S,'font-size:5.4cqw')),`<div style="background:#8A99A5;display:grid;place-items:center">${mark('#fff','md')}</div>`)],
    15:[pad(`<div class="rank"><span>1</span>${h(`Own ${b('your future')}.`,'font-size:6cqw')}</div>`),pad(h(`Own ${b('your future')}.`))],
    16:[pad(h(S),'background:#89ABE8'),pad(h(S,'color:#fff'),'background:#89ABE8')],
    17:[`<div class="blocks">${['#4362D0','#F9DA7F','#C83E2E','#306E54','#E7D5B9'].map(c=>sw(c)).join('')}</div>`,`<div class="blocks">${['#fff','#010101','#4362D0','#8A99A5'].map(c=>sw(c,c==='#fff'?'border:1px solid #e4e4e4':'')).join('')}</div>`],
    18:[pad(h(S),'background:linear-gradient(135deg,#E4ECFA,#89ABE8)'),pad(h(S))],
    19:[pad(h(S,'color:#c9c9c9')+t(one,'color:#d0d0d0;margin-top:3cqw')),pad(h(S)+t(one,'color:#222;margin-top:3cqw'))],
    20:[ctr(mark('#F9DA7F')),split(ctr(mark('#010101','md'),'position:relative'),ctr(mark('#fff','md'),'position:relative;background:#010101'))],
    /* Type */
    21:[pad(`<div class="h" style="font-family:Georgia,'Times New Roman',serif;letter-spacing:0">${S}</div>`+t(one,'font-family:Arial,sans-serif;margin-top:3cqw')),pad(h(S)+t(one,'margin-top:3cqw'))],
    22:[ctr(`<span style="font-family:MacanRaw,Macan;font-size:6.6cqw;font-weight:500">How good are you at AI?</span>`),ctr(`<span style="font-size:6.6cqw;font-weight:500">How good are you at AI?</span>`)],
    23:[ctr(`<div style="display:flex;align-items:baseline;gap:1.5cqw"><b style="font-size:24cqw;font-weight:500;line-height:1">3.6</b><span style="font-size:3.4cqw">out of 5</span></div>`),ctr(`<span style="font-size:8cqw;font-weight:500">3.6 out of 5</span>`)],
    /* Logo */
    24:[ctr(`<div style="display:flex;align-items:center;gap:4cqw">${mark('#4362D0','md','transform:scaleX(1.5) rotate(-8deg)')}<span style="font-family:Georgia,serif;font-size:10cqw;font-style:italic">Leland</span></div>`),ctr(logo(40))],
    /* Imagery */
    25:[pad(`<div class="slot"><i></i></div>`+mono('images.example.com/student-smiling.jpg','margin-top:3cqw')),pad(ph(P,'height:58%;border-radius:1.4cqw')+mono('assets/brand/board-2.webp','margin-top:3cqw'))],
    26:[`<div class="ph full" style="background-image:url(${P2})"></div>`,`<div class="ph full" style="background-image:url(${P2})">${expert('position:absolute;left:8%;bottom:12%;width:50%')}</div>`],
    27:[`<div class="ph full" style="background-image:url(${RAYS})">${pad(h(S,'color:#fff'))}</div>`,`<div class="ph full" style="background-image:url(${RAYS})">${pad(h(AI,'color:#fff'))}</div>`],
    /* Illustration */
    28:[ctr(`<svg viewBox="0 0 100 60" style="width:46%"><rect x="30" y="8" width="40" height="48" fill="none" stroke="#010101" stroke-width="2"/><circle cx="62" cy="33" r="2.5" fill="#010101"/><path d="M30 56 L18 60 M70 56 L82 60" stroke="#010101" stroke-width="2"/></svg>`),`<div class="ph full" style="background-image:url(${DOOR})"></div>`],
    29:[ctr(`<svg viewBox="0 0 100 56" style="width:60%"><defs><filter id="ddw"><feTurbulence baseFrequency=".06" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs><g filter="url(#ddw)" fill="none" stroke="#010101" stroke-width="1.6"><rect x="12" y="8" width="76" height="40" rx="4"/><path d="M24 22h40M24 32h28"/></g></svg>`),ctr(`<svg viewBox="0 0 100 56" style="width:60%"><g fill="none" stroke="#010101" stroke-width="1.6"><rect x="12" y="8" width="76" height="40" rx="4"/><path d="M24 22h40M24 32h28"/></g></svg>`)],
    30:[`<div class="mock"><div class="mt"></div><div class="ms">${bars(6,[80,60,70,50,75,55])}</div><div class="mm">${'<i></i>'.repeat(9)}</div></div>`,ctr(`<div class="cd ex press" style="width:56%">${ph(FACE,'')}<div>${bars(2,[70,45])}</div><b class="btn"></b></div>`)],
    /* Decks */
    31:[pad(h(S,'font-size:5.4cqw')+bars(2,[80,60])+h('Get there, with the people who’ve been there.','font-size:5.4cqw;margin-top:4cqw')+bars(2,[70,50])),pad(h(S))],
    32:[pad(h(S,'font-size:5cqw')+`<div style="margin-top:auto">${logo(52)}</div>`,'justify-content:flex-start'),pad(h(S)+`<div style="position:absolute;left:7cqw;bottom:6cqw">${logo(11)}</div>`)],
    /* Delivery */
    33:[ctr(`<div class="files">${['index.html','style.css','app.js','fonts/','images/'].map(f=>`<div><i></i>${f}</div>`).join('')}</div>`),ctr(`<div class="files"><div><i></i>leland.html</div></div>`)],
    /* Design basics */
    34:[`${split(ph(P),ph(P2))}<div class="over">${h(S,'color:#fff;font-size:9cqw')}</div>`,split(pad(h(S,'font-size:5.4cqw')),ph(P))],
    35:[pad([4.4,3.9,3.4,3,2.6].map(s=>`<div style="font-size:${s}cqw;line-height:1.25">${S}</div>`).join('')),pad(h(S,'font-size:9cqw')+`<div style="font-size:4cqw;margin-top:3cqw">${S}</div><div style="font-size:2.4cqw;margin-top:2cqw;color:#555">${S}</div>`)],
    36:[pad([1.2,4.6,2.1,6.3].map((g,i)=>`<div class="blk" style="margin-top:${i?g:0}cqw"></div>`).join('')),pad([0,2.5,2.5,2.5].map((g,i)=>`<div class="blk" style="margin-top:${i?g:0}cqw"></div>`).join(''))],
    37:[`<div class="inset" style="inset:1cqw 22cqw 14cqw 2cqw">${h(S,'font-size:6cqw')}</div>`,`<div class="inset" style="inset:7cqw">${h(S,'font-size:6cqw')}</div>`],
    38:[pad(`${h(S)}<div style="width:60%;margin:4cqw auto 0">${bars(3)}</div><div style="text-align:right;margin-top:4cqw">${mark('#010101','sm')}</div>`),pad(`${h(S)}<div style="width:60%;margin-top:4cqw">${bars(3)}</div><div style="margin-top:4cqw">${mark('#010101','sm')}</div>`)],
    39:[pad(bars(6,[60,90,80,55,88,76],'gap:3cqw;margin:0')),pad(bars(3,[60,90,80],'margin:0')+bars(3,[55,88,76],'margin-top:7cqw'))],
    40:[`<div class="pad" style="padding:3cqw;justify-content:flex-start">${h(S,'font-size:5cqw')}<div class="two">${card('')}${card('')}</div><div class="two">${card('')}${card('')}</div></div>`,pad(`${h(S)}<div style="width:44%;margin-top:5cqw">${card('')}</div>`)],
    41:[pad(h('Get there,<br>with the<br>people<br>who’ve<br>been there.','font-size:4.4cqw')+bars(3,[100,100,100],'margin-top:3cqw'),'padding:5cqw 3cqw'),pad(h('Get there, with the people<br>who’ve been there.','font-size:5.6cqw')+bars(3,[62,58,40],'margin-top:4cqw'))],
    42:[pad(h('Get there, with the people<br>who’ve been there.','line-height:1.7;font-size:5.6cqw')+t(one,'line-height:1;margin-top:2cqw')),pad(h('Get there, with the people<br>who’ve been there.','font-size:5.6cqw')+t(one,'line-height:1.45;margin-top:4cqw'))],
    43:[ctr(ph(P,'width:70%;height:34%;background-size:100% 100%')),ctr(ph(P,'width:36%;aspect-ratio:3/4'))],
    44:[`<div class="ctr three">${card('border-radius:0')}${card('border-radius:3cqw')}${card('border-radius:8cqw')}</div>`,`<div class="ctr three">${card('')}${card('')}${card('')}</div>`],
    45:[ctr(`<div class="phone"><div class="scr">${h(H,'font-size:1.5cqw')}${bars(4,[90,80,95,60],'gap:.5cqw;margin-top:1cqw')}</div></div>`),ctr(`<div class="phone"><div class="scr">${ph(P2,'height:16cqw;border-radius:1.2cqw')}<div class="big">${bars(2,[90,60],'gap:1.6cqw;margin-top:2.4cqw')}</div></div></div>`)],
    /* Motion basics: these frames move */
    46:[ctr(card('width:40%;animation:dd-wiggle 1s linear infinite')),ctr(card('width:40%;animation:dd-rise 3.2s var(--ease) infinite'))],
    47:[`<div class="track"><i style="animation:dd-bounce 2.6s linear infinite"></i></div>`,`<div class="track"><i style="animation:dd-there 3.2s cubic-bezier(.45,0,.2,1) infinite alternate"></i></div>`],
    48:[pad([0,1,2].map(i=>`<div class="blk" style="margin-top:${i?2.5:0}cqw;animation:dd-in3 4.2s var(--ease) ${i*1.1}s infinite both"></div>`).join('')),pad([0,1,2].map(i=>`<div class="blk" style="margin-top:${i?2.5:0}cqw;animation:dd-in 3.2s var(--ease) ${i*.1}s infinite both"></div>`).join(''))],
    49:[ctr(card('width:40%;animation:dd-slowfade 5s linear infinite')),ctr(card('width:40%;animation:dd-rise 3.2s var(--ease) infinite'))],
    50:[ctr(card('width:40%;animation:dd-fly 3.2s var(--ease) infinite')),ctr(card('width:40%;animation:dd-rise 3.2s var(--ease) infinite'))],
    51:[`<div class="ctr three">${['dd-fromL','dd-fromT','dd-fromR'].map((a,i)=>card(`animation:${a} 3.2s var(--ease) ${i*.1}s infinite both`)).join('')}</div>`,`<div class="ctr three">${[0,1,2].map(i=>card(`animation:dd-rise 3.2s var(--ease) ${i*.1}s infinite both`)).join('')}</div>`],
    52:[pad(h(H,'animation:dd-blink 2.4s linear infinite')),pad(h(H,'animation:dd-hold 6s linear infinite'))],
    53:[`<div class="ph full" style="background-image:url(${P2});animation:dd-zoompan 5s ease-in-out infinite alternate"></div>`,`<div class="ph full" style="background-image:url(${P2});animation:dd-zoom 5s ease-in-out infinite alternate"></div>`],
    54:[`<div class="track"><i style="animation:dd-jump 2.4s cubic-bezier(.45,0,.2,1) infinite"></i></div>`,`<div class="track"><i style="animation:dd-there 3.2s cubic-bezier(.45,0,.2,1) infinite alternate"></i></div>`],
    55:[pad(t('1 second')+`<div class="ticks">${'<i></i>'.repeat(8)}</div>`),pad(t('1 second')+`<div class="ticks">${'<i></i>'.repeat(2)}</div>`)],
    56:[`<div class="track"><i style="animation:dd-slide 2.6s steps(5,end) infinite"></i></div>`,`<div class="track"><i style="animation:dd-there 3.2s cubic-bezier(.45,0,.2,1) infinite alternate"></i></div>`],
    /* Cleaning */
    57:[pad(say('The colours feel a bit off.')),pad(say('Rule 11: yellow sits behind the headline.'))],
    58:[pad(say('The footer could be better.')),pad(say('New rule: the footer lockup is at most 12% of the width.'))],
    59:[pad(row(`<span>61</span>${bars(1,[80])}`)+row(`<span>62</span>${bars(1,[64])}`)+row(`<span>63</span>${bars(1,[72])}`)),pad(row(`<span>61</span>${bars(1,[80])}<em>Approved, Dec 3</em>`))],
    60:[pad(row(`<span>9</span><div>White is the field.</div>`)+row(`<span>61</span><div>Beige is the field.</div>`)),pad(row(`<span>9</span><div>White is the field.</div>`)+say('A new rule says beige is the field. Which one stays?','margin-top:4cqw'))],
    };
  }

  /* ---------- video rules, 61 on ---------- */
  function buildVideo(){
    const TREES='assets/brand/nature-trees.jpg',SKY='assets/img/sky-2.jpg',FACES=['laura-b','ryan-p','nneoma-u','theo-m'].map(f=>`assets/experts/${f}.jpg`);
    const h=(t,st)=>`<div class="h" style="${st||''}">${t}</div>`;
    const bars=(n,w,st)=>`<div class="bars" style="${st||''}">${Array.from({length:n},(_,i)=>`<i style="width:${w?w[i%w.length]:[92,100,84,96,70][i%5]}%"></i>`).join('')}</div>`;
    const pad=(inner,st)=>`<div class="pad" style="${st||''}">${inner}</div>`;
    const ctr=(inner,st)=>`<div class="ctr" style="${st||''}">${inner}</div>`;
    const say=(s,st)=>`<div class="say" style="${st||''}">${s}</div>`;
    const mono=(s,st)=>`<div class="mono" style="${st||''}">${s}</div>`;
    const logo=(w,white)=>`<img class="lg" style="width:${w}cqw" src="assets/brand/logo${white?'-white':''}.svg" alt="">`;
    const face=(i,st)=>`<i class="vf" style="background-image:url(${FACES[i%4]});${st||''}"></i>`;
    const fld=(inner,bg,st)=>`<div class="ph full" style="background-image:url(${bg||TREES});${st||''}">${inner}</div>`;
    const vc=(i,st,cls)=>`<div class="vc ${cls||''}" style="${st||''}">${face(i)}${bars(2,[70,45])}</div>`;
    const cards=(n,f)=>Array.from({length:n==null?3:n},(_,i)=>f?f(i):vc(i)).join('');
    const rows=(n,on)=>Array.from({length:n||5},(_,i)=>`<i class="${i===on?'on':''}"></i>`).join('');
    const icons=(st)=>`<b></b>${'<i></i>'.repeat(4)}`;
    /* the product window: top bar, sidebar, main. o: {st, cls, main, side, top, bar} */
    const win=(o)=>{o=o||{};return `<div class="vw ${o.cls||''}" style="${o.st||''}"><div class="vt ${o.topcls||''}">${o.top==null?icons():o.top}</div>${o.bar?`<div class="vbar">${'<i></i>'.repeat(6)}</div>`:''}<div class="vb"><div class="vs ${o.sidecls||''}">${o.side==null?rows(5,1):o.side}</div><div class="vm ${o.maincls||''}">${o.main==null?cards():o.main}</div></div></div>`};
    const cap=(t,st,cls)=>`<div class="vcap ${cls||''}" style="${st||''}">${t}</div>`;
    const tour=(o,c,bg)=>fld(win(o)+(c?cap(c):''),bg);
    const ptr=(st,cls)=>`<svg class="vp ${cls||''}" style="${st||''}" viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.2 3 6.6 2.7-1.2-3-6.5h6.2z" fill="#010101" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
    const btn=(st,cls)=>`<i class="vbtn ${cls||''}" style="${st||''}"></i>`;
    const strip=(n,f)=>`<div class="vstrip">${Array.from({length:n},(_,i)=>`<i class="${f?f(i):''}"></i>`).join('')}</div>`;
    const tl=(segs)=>`<div class="vtl">${segs.map(([l,w,c])=>`<i style="left:${l}%;width:${w}%;${c?`background:${c}`:''}"></i>`).join('')}</div>`;
    const list=(items)=>`<div class="vlist">${items.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;
    const wave=(st,spikes)=>`<svg viewBox="0 0 100 30" style="width:80%;${st||''}"><path d="M0 15 ${Array.from({length:50},(_,i)=>`L${i*2+1} ${15+(i%2?-1:1)*(3+5*Math.abs(Math.sin(i*.5)))}`).join(' ')}" fill="none" stroke="#010101" stroke-width=".8"/>${(spikes||[]).map(x=>`<path d="M${x} 1V29" stroke="#C83E2E" stroke-width="1.2"/>`).join('')}</svg>`;
    const sheet=(st)=>`<div class="vdoc" style="${st||''}">${bars(4,[60,100,90,70])}</div>`;
    const title=(t,st)=>ctr(h(t,'text-align:center;'+(st||'')));
    const S='Own your future.',B=t=>`<em class="b">${t}</em>`;
    return {
    /* Before making a video */
    61:[pad(say('Here is your film.')),pad(say('Who is the audience?')+say('What is the story?','margin-top:2cqw')+say('What are the 3 to 5 main points?','margin-top:2cqw'))],
    62:[pad(say('Building it now.')),pad(say('The story, the points in order, the ending. Shall I build it?'))],
    /* The real product, always */
    63:[fld(`<div class="vw" style="background:#fff">${`<div class="mock" style="inset:2cqw"><div class="mt"></div><div class="ms">${bars(5,[80,60,70,50,75])}</div><div class="mm">${'<i></i>'.repeat(6)}</div></div>`}</div>`),tour()],
    64:[fld(win({st:'filter:blur(.5cqw)'})+cap('screenshot.png','', 'm')),fld(win()+cap('the page itself, saved whole','','m'))],
    65:[ctr(`<div class="vdim" style="width:34%;aspect-ratio:1024/600"><span>1024 by 600</span></div>`),ctr(`<div class="vdim" style="width:62%;aspect-ratio:1620/806"><span>1620 by 806, shown at twice the size</span></div>`)],
    66:[fld(win({top:`<b></b>${[3,1,4,2].map(n=>`<i class="n">${n}</i>`).join('')}`})),fld(win({top:`<b></b>${[1,2,3,4].map(n=>`<i class="n">${n}</i>`).join('')}`}))],
    67:[fld(`<div class="vsplit">${win({st:'position:relative;inset:auto;width:100%;height:100%;border-radius:0'})}${win({st:'position:relative;inset:auto;width:100%;height:100%;background:#1b1b1b',cls:'dark'})}</div>`),tour()],
    68:[pad(say('The script says Sessions, so I used that.')),pad(say('The product says Calendar. The script says Sessions. Which one?'))],
    69:[pad(say('I rebuilt the screen from memory.')),pad(say('I cannot open the product. Can you send a screenshot of each screen?'))],
    70:[fld(win({main:`<div class="h" style="font-size:4cqw">Calendar</div>${cards(2)}`})),fld(win({main:`<div style="font-size:3.4cqw;font-weight:600">Calendar</div>${cards(2)}`}))],
    71:[ctr(`<div class="files"><div><i></i>styles.css, tidied to 40 lines</div></div>`),ctr(`<div class="files"><div><i></i>styles.css, whole, as captured</div></div>`)],
    72:[ctr(`<div class="files"><div><i></i>film.html</div><div style="color:#C83E2E">fonts.example.com/font.woff2</div><div style="color:#C83E2E">cdn.example.com/photo.jpg</div></div>`),ctr(`<div class="files"><div><i></i>film.html</div></div>`)],
    73:[tour({main:`<div class="vempty">Nothing here yet</div>`}),tour({main:cards(4),maincls:'g2'})],
    148:[ctr(strip(5,()=>'q')),ctr(strip(5,i=>i<2?'ok':i===2?'now':''))],
    149:[tour({},'Set your availability'),tour({},'Your upcoming sessions')],
    /* Private details */
    74:[fld(win({main:list([['Client','a real name'],['Message','a real message'],['Earned','a real figure']])})),fld(win({main:list([['Coach','Rachel Moore'],['Message','made up'],['Earned','made up']])}))],
    75:[fld(win({main:`<div class="vrow">${face(0)}<i class="vred"></i></div><div class="vrow">${face(1)}<i class="vred"></i></div>`})),fld(win({main:`<div class="vrow">${face(0)}<span>Rachel Moore</span></div><div class="vrow">${face(1)}<span>Daniel Reyes</span></div>`}))],
    76:[ctr(`<div class="vfield"><span>typed by the account owner</span></div>`),ctr(`<div class="vfield"></div>`)],
    77:[`<div class="vover">${win({st:'position:relative;inset:auto;width:70%;height:150%;margin:6% auto 0'})}</div>`,fld(win())],
    78:[fld(win({main:list([['Name','real'],['Number','real'],['Code','real']])})),fld(win({main:list([['Name','made up'],['Number','made up'],['Code','made up']])}))],
    /* The made-up coach */
    150:[fld(win({main:`<div class="vprof"><i class="vcov" style="background:#e9e9e9"></i><i class="vf big" style="background:#d5d5d5"></i>${bars(1,[30])}</div><div class="vempty" style="height:30%">Nothing here yet</div>`})),fld(win({main:`<div class="vprof"><i class="vcov" style="background-image:url(${SKY})"></i>${face(0,'')}<span>Rachel Moore</span></div>${cards(2)}`}))],
    151:[ctr(`<div class="vpair"><div>${face(1)}<span>Film 1: one coach</span></div><div>${face(2)}<span>Film 2: another coach</span></div></div>`),ctr(`<div class="vpair"><div>${face(0)}<span>Film 1: Rachel Moore</span></div><div>${face(0)}<span>Film 2: Rachel Moore</span></div></div>`)],
    152:[fld(win({main:[0,1,2].map(i=>`<div class="vrow"><i class="vf" style="background:#d5d5d5"></i><span style="color:#767676">a real client</span></div>`).join('')})),fld(win({main:['Maya Chen','Daniel Reyes','Priya Nair'].map((n,i)=>`<div class="vrow">${face(i+1)}<span>${n}</span></div>`).join('')}))],
    153:[tour({bar:1,main:cards(3)+bars(4,[90,80,85,60])}),tour()],
    154:[tour({main:`<div class="vshape"></div><div class="vshape"></div>`}),tour({main:cards(3)})],
    155:[ctr(`<div class="vthumb" style="background-image:url(${TREES})"></div>`),ctr(`<div class="vthumb" style="background-image:url(${TREES})">${sheet()}</div>`)],
    156:[fld(win({main:`<div class="vprof"><i class="vcov" style="background-image:url(${TREES})"></i>${face(0)}<span>Rachel Moore</span></div>${cards(1)}`})),fld(win({main:`<div class="vprof"><i class="vcov" style="background-image:url(${SKY})"></i>${face(0)}<span>Rachel Moore</span></div>${cards(1)}`}))],
    /* Only so much at a time */
    85:[fld(win({main:cards(3,i=>vc(i,i?'filter:blur(.5cqw)':''))})),tour()],
    86:[tour({bar:1}),tour()],
    157:[fld(win()+`<i class="vtag" style="left:20%;top:6%">Search</i><i class="vtag" style="left:44%;top:20%">Filter</i><i class="vtag" style="left:62%;top:34%">Sort</i><i class="vtag" style="left:30%;top:50%">Export</i><i class="vtag" style="left:66%;top:58%">Share</i>`),tour({},'Your profile')],
    /* Build-in */
    158:[tour({main:cards(3,i=>vc(i,'animation:dd-pop3 4s steps(1) infinite'))},'Your profile'),tour({main:cards(3,i=>vc(i,`animation:dd-in 4.4s var(--ease) ${.3+i*.9}s infinite both`))},'Your profile')],
    159:[fld(win({top:`<b></b>${[2,0,3,1].map(i=>`<i style="animation:dd-ink 4s steps(1) ${i*.15}s infinite both"></i>`).join('')}`})),fld(win({top:`<b></b>${[0,1,2,3].map(i=>`<i style="animation:dd-ink 4.4s ease ${.3+i*.7}s infinite both"></i>`).join('')}`}))],
    160:[tour({main:cards(3,i=>vc(i,`animation:dd-flick .9s steps(1) ${i*.3}s infinite`))}),tour({main:cards(3,i=>vc(i,`animation:dd-in 5.2s var(--ease) ${.3+i*1.2}s infinite both`))})],
    161:[fld(win({main:`<div class="vscroll" style="animation:dd-scrollpast 5s cubic-bezier(.45,0,.2,1) infinite">${cards(3)}</div>`})),fld(win({main:`<div class="vscroll" style="animation:dd-scroll 5s cubic-bezier(.45,0,.2,1) infinite">${cards(7)}</div>`}))],
    162:[tour({main:cards(2,i=>`<div style="position:relative">${vc(i,'opacity:.45;position:absolute;left:2.4cqw;top:1.6cqw;width:100%')}${vc(i)}</div>`)}),tour({main:cards(2)})],
    163:[fld(win({side:`<i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i>`})),fld(win({side:`${rows(5,-1)}<u style="animation:dd-glide 4.4s cubic-bezier(.45,0,.2,1) infinite"></u>`,sidecls:'rel'}))],
    164:[tour({main:`${vc(0,'box-shadow:none;clip-path:inset(0 0 22% 0)')}<i class="vstray"></i>${vc(1,'box-shadow:none')}`}),tour({main:cards(2)})],
    /* Story */
    88:[pad(bars(9,[70,90,60,85,75,95,65,80,55],'margin:0;gap:2.4cqw')),pad(`${h(S,'font-size:6cqw')}${bars(3,[70,90,60],'gap:2.6cqw;margin-top:5cqw')}`)],
    89:[pad(h('Unlock your limitless potential today!')+mono('written on the spot','margin-top:3cqw')),pad(h(S)+mono('from the script the person gave','margin-top:3cqw'))],
    90:[pad(mono('Launch film')+tl([[0,100]])+mono('2:40','margin-top:2cqw')),pad(mono('Launch film')+tl([[0,26]])+mono('0:38','margin-top:2cqw'))],
    /* Frame */
    91:[`<div class="ph full" style="background:#F3F1E6">${win()}</div>`,tour()],
    92:[fld(win({main:cards(3,i=>vc(i,i===1?'':'opacity:.25'))})),fld(win({main:vc(0)+vc(1,'animation:dd-in 3.6s var(--ease) .4s infinite both')}))],
    93:[`<div class="pad" style="justify-content:flex-start;padding:5cqw">${h(S,'font-size:5cqw')}</div>`,title(`Own ${B('your future')}.`)],
    94:[fld(win()+cap('Your profile','font-family:var(--display);font-weight:500')),fld(win()+cap('Your profile'))],
    95:[fld(win()+`<div class="vcap box">Your profile<u></u></div><i class="vtag" style="left:12%;top:3%">LABEL</i>`),tour({},'Your profile')],
    96:[`<div class="pad" style="padding-right:0">${h('Get there, with the people who’ve been there.','white-space:nowrap')}</div>`,pad(h('Get there, with the people<br>who’ve been there.'))],
    /* Captions */
    165:[fld(win()+`<div class="vtip">Your profile</div>`),tour({},'Your profile')],
    166:[tour({},'<span style="animation:dd-flick 2s steps(1) infinite">Your profile is here</span>'),fld(win()+`<div class="vcap">${'Your profile is here'.split(' ').map((w,i)=>`<span style="animation:dd-wordlit 4.4s linear ${.3+i*.45}s infinite both">${w}</span>`).join(' ')}</div>`)],
    167:[fld(win({st:'transform:scale(1.5);transform-origin:20% 30%'})+cap('Your profile','opacity:.25')),fld(win({st:'transform:scale(1.5);transform-origin:20% 30%;-webkit-mask:linear-gradient(#000 45%,transparent 68%);mask:linear-gradient(#000 45%,transparent 68%)'})+cap('Your profile'))],
    168:[tour({},'Your profile'),fld(win()+cap('Your profile')+mono('draft, for the script owner','position:absolute;right:4%;bottom:4%;color:#fff'))],
    169:[pad(say('I put my original caption back.')),pad(say('Kept the team’s wording.'))],
    170:[tour({},'You know your way around'),fld(ctr(logo(26,1)))],
    /* Product */
    97:[fld(ctr(vc(0,'width:40%'))),fld(win({st:'transform:scale(1.35);transform-origin:70% 40%'}))],
    98:[fld(win({st:'animation:dd-zoomjit 2.4s ease-in-out infinite'})),fld(win({st:'animation:dd-lean 5s ease-in-out infinite alternate'}))],
    99:[fld(win({sidecls:'blinknav'})),tour()],
    100:[fld(win({main:[0,1,2].map(i=>`<div class="vrow"><i class="vf" style="background:${['#4362D0','#F9DA7F','#C83E2E'][i]}"></i>${bars(1,[60])}</div>`).join('')})),fld(win({main:[0,1,2].map(i=>`<div class="vrow">${face(i)}${bars(1,[60])}<img src="assets/orgs/${['Google','Stripe','Airbnb'][i]}.png" alt=""></div>`).join('')}))],
    /* Motion */
    101:[tour({main:cards(3,i=>vc(i,`animation:dd-in3 4.2s var(--ease) ${i*1.1}s infinite both`))}),tour({main:cards(3,i=>vc(i,`animation:dd-in 3.4s var(--ease) ${i*.1}s infinite both`))})],
    102:[title(`<span style="display:inline-block;animation:dd-fromL 3.4s linear infinite both">${S}</span>`),ctr(`<div class="h words" style="text-align:center">${S.split(' ').map((w,i)=>`<span style="animation-delay:${.2+i*.1}s">${w}</span>`).join(' ')}</div>`)],
    103:[title(`<span style="animation:dd-blink 2.4s linear infinite">${S}</span>`),title(`<span style="animation:dd-hold 5s linear infinite">${S}</span>`)],
    104:[ctr(`<div style="animation:dd-spinout 3.4s ease-in infinite">${logo(30)}</div>`),ctr(`<div style="animation:dd-cut 3.4s steps(1) infinite">${logo(30)}</div>`)],
    /* Logo and end */
    105:[ctr(`<div style="animation:dd-spinin 3.4s ease-out infinite">${logo(30)}</div>`),ctr(`<div style="animation:dd-draw 3.4s var(--ease) infinite">${logo(30)}</div>`)],
    171:[ctr(logo(70)),ctr(`<div style="display:grid;justify-items:center;gap:3cqw">${logo(16)}${h('Welcome','font-size:8cqw')}</div>`)],
    106:[fld(ctr(`<div style="display:grid;justify-items:center;gap:3cqw">${logo(22,1)}<div class="vcap" style="position:static">You know your way around</div></div>`)),fld(ctr(logo(26,1)))],
    107:[`<div class="ph full" style="background-image:url(${SKY})"><div style="position:absolute;left:0;right:0;top:8%;display:grid;justify-items:center;gap:1.6cqw">${logo(18,1)}<span style="color:#fff;font-size:2.6cqw">joinleland.com</span></div></div>`,`<div class="ph full" style="background-image:url(assets/brand/nature-trees.jpg)"><div style="position:absolute;left:6%;bottom:8%">${logo(14,1)}</div><span style="position:absolute;right:6%;bottom:8%;color:#fff;font-size:2.6cqw">joinleland.com</span></div>`],
    /* Sound */
    108:[ctr(`<svg viewBox="0 0 100 30" style="width:80%"><path d="M0 15H100" stroke="#c9c9c9" stroke-width=".8"/></svg>`),ctr(wave())],
    109:[ctr(wave('',[22,48,71])),ctr(wave())],
    /* Mouse */
    110:[fld(win()+ptr('left:58%;top:44%')),fld(win()+ptr('left:58%;top:44%;animation:dd-ptrgo 4s ease infinite'))],
    111:[fld(win()+`<i class="vbigptr" style="left:54%;top:38%"></i>`),fld(win()+ptr('left:58%;top:44%'))],
    112:[fld(win()+ptr('animation:dd-ptrjump 3.2s steps(1) infinite')),fld(win()+ptr('animation:dd-ptrmove 3.2s cubic-bezier(.45,0,.2,1) infinite alternate'))],
    113:[ctr(`<svg viewBox="0 0 100 56" style="width:84%"><path d="M12 46L84 12" fill="none" stroke="#010101" stroke-width=".8" stroke-dasharray="2 2"/><circle cx="12" cy="46" r="1.6"/><circle cx="84" cy="12" r="1.6"/></svg>`),ctr(`<svg viewBox="0 0 100 56" style="width:84%"><path d="M12 46C40 44 62 30 84 12" fill="none" stroke="#010101" stroke-width=".8" stroke-dasharray="2 2"/><circle cx="12" cy="46" r="1.6"/><circle cx="84" cy="12" r="1.6"/></svg>`)],
    114:[fld(win()+ptr('animation:dd-ptrmove .5s linear infinite alternate')),fld(win()+ptr('animation:dd-ptrmove 2.2s cubic-bezier(.45,0,.2,1) infinite alternate'))],
    115:[ctr(`<div style="position:relative">${btn('animation:dd-press 1.2s linear infinite')}${ptr('left:60%;top:40%;position:absolute')}</div>`),ctr(`<div style="position:relative">${btn('animation:dd-hoverpress 3.6s ease infinite')}${ptr('left:60%;top:40%;position:absolute;animation:dd-ptrin 3.6s ease infinite')}</div>`)],
    116:[ctr(`<div style="position:relative">${btn()}<i class="vring"></i><i class="vring" style="animation-delay:.4s"></i>${ptr('left:60%;top:40%;position:absolute')}</div>`),ctr(`<div style="position:relative">${btn('animation:dd-press 2.6s var(--ease) infinite')}${ptr('left:60%;top:40%;position:absolute;animation:dd-ptrdip 2.6s var(--ease) infinite')}</div>`)],
    117:[ctr(`<div class="vres">${btn('animation:dd-press 4s var(--ease) infinite')}<div class="vc" style="animation:dd-late 4s ease infinite">${bars(2,[70,45])}</div></div>`),ctr(`<div class="vres">${btn('animation:dd-press 4s var(--ease) infinite')}<div class="vc" style="animation:dd-soon 4s ease infinite">${bars(2,[70,45])}</div></div>`)],
    118:[fld(win()+ptr('animation:dd-wander 3s ease-in-out infinite')),fld(win()+ptr('left:60%;top:46%'))],
    119:[ctr(`<div style="position:relative;font-size:5cqw;font-weight:600">Your profile${ptr('left:30%;top:-10%;position:absolute')}</div>`),ctr(`<div style="position:relative;font-size:5cqw;font-weight:600">Your profile${ptr('left:104%;top:70%;position:absolute')}</div>`)],
    120:[pad(mono('1.5 seconds')+`<div class="ticks">${'<i></i>'.repeat(5)}</div>`),pad(mono('1.5 seconds')+`<div class="ticks">${'<i></i>'.repeat(2)}</div>`)],
    121:[ctr(`<div class="vfield"><span style="animation:dd-flick 2.4s steps(1) infinite">Rachel Moore</span></div>`),ctr(`<div class="vfield"><span class="vtype">Rachel Moore</span></div>`)],
    122:[fld(win({main:`<div class="vscroll" style="animation:dd-scrolljump 3s steps(1) infinite">${cards(7)}</div>`})),fld(win({main:`<div class="vscroll" style="animation:dd-scroll 4s cubic-bezier(.45,0,.2,1) infinite">${cards(7)}</div>`}))],
    123:[ctr(`<div class="phone"><div class="scr" style="position:relative">${bars(3,[90,60,80],'gap:1.4cqw')}${ptr('left:50%;top:50%;position:absolute;width:5cqw;height:5cqw')}</div></div>`),ctr(`<div class="phone"><div class="scr" style="position:relative">${bars(3,[90,60,80],'gap:1.4cqw')}<i class="vtap"></i></div></div>`)],
    /* Getting from one thing to the next */
    124:[fld(win({main:[3,1,4,2].map(n=>`<div class="vc n">${n}</div>`).join(''),maincls:'g2'})),fld(win({main:[1,2,3,4].map(n=>`<div class="vc n">${n}</div>`).join(''),maincls:'g2'}))],
    125:[ctr(`<div class="vpair">${vc(0,'outline:.5cqw solid #4362D0')}<div class="vc">${bars(3)}</div></div>`),ctr(`<div class="vpair">${vc(0,'outline:.5cqw solid #4362D0')}<div style="display:grid;gap:2cqw">${vc(0,'outline:.5cqw solid #4362D0')}<div class="vc">${bars(2)}</div></div></div>`)],
    126:[ctr(`<div class="vpair">${win({st:'position:relative;inset:auto;width:100%;height:20cqw'})}<span class="vcut">cut</span>${win({st:'position:relative;inset:auto;width:100%;height:20cqw'})}</div>`),fld(win({main:vc(0)+vc(1,'animation:dd-in 3.6s var(--ease) .4s infinite both')}))],
    127:[ctr(strip(3,i=>['fade','slide','zoom'][i]+' lab')),ctr(strip(3,()=>'fade lab'))],
    128:[pad(tl([[0,30],[36,30],[72,28]])),pad(`<div class="vtl two">${[[0,40,0],[30,40,1],[60,40,0]].map(([l,w,r])=>`<i style="left:${l}%;width:${w}%;top:${r?55:0}%"></i>`).join('')}</div>`)],
    129:[fld(win()+`<div class="over">${h(S,'color:#fff;font-size:8cqw')}</div>`),title(S)],
    130:[fld(win({st:'opacity:.45'})+`<i class="vspot"></i>`),tour({main:vc(0)+vc(1,'animation:dd-in 3.6s var(--ease) .4s infinite both')})],
    /* Clicks inside the product */
    131:[pad(`<div class="vtl" style="height:9cqw"><i style="left:0;width:100%;background:linear-gradient(90deg,#010101 30%,#89ABE8 70%)"></i></div>`),pad(`<div class="vtl" style="height:9cqw"><i style="left:0;width:50%"></i><i style="left:50%;width:50%;background:#89ABE8"></i></div>`)],
    132:[fld(win()+ptr('left:58%;top:44%;animation:dd-ptrdip 1.6s var(--ease) infinite')),fld(win({side:`${rows(5,-1)}<u style="top:30%"></u>`,sidecls:'rel'}))],
    133:[fld(win({main:cards(2)})+`<div class="vmenu" style="left:16%;top:30%">${bars(4,[80,60,70,50])}</div>`+ptr('left:70%;top:60%')),fld(win({main:cards(2)})+ptr('left:70%;top:60%'))],
    134:[ctr(`<div style="position:relative;width:60%;height:50%">${btn('position:absolute;left:0;top:0')}${ptr('left:70%;top:60%;position:absolute')}</div>`),ctr(`<div style="position:relative;width:60%;height:50%">${btn('position:absolute;left:0;top:0')}${ptr('left:18%;top:14%;position:absolute')}</div>`)],
    135:[fld(win()+cap('Your profile is where clients first meet you and see what you offer','white-space:nowrap;left:4%;right:auto')),fld(win({st:'height:54%'})+cap('Your profile is where clients first<br>meet you and see what you offer','font-size:3.6cqw;bottom:5%'))],
    136:[fld(cap('Your profile')),tour({},'Your profile')],
    137:[ctr(strip(4,i=>'n'+[1,2,1,3][i])),ctr(strip(3,i=>'n'+(i+1)))],
    /* How it is delivered */
    138:[ctr(`<div class="files"><div><i></i>film.mp4</div><div><i></i>captions.txt</div><div><i></i>music.mp3</div></div>`),ctr(`<div class="files"><div><i></i>film.html</div></div>`)],
    139:[tour(),fld(win()+`<div class="vplayer"><b></b><i><u></u></i><span>0:12</span></div>`)],
    140:[fld(win()+`<div class="vplayer" style="bottom:30%"><b></b><i><u></u></i><span>0:12</span></div>`),fld(win()+`<div class="vplayer" style="animation:dd-hidebar 4s ease infinite"><b></b><i><u></u></i><span>0:12</span></div>`)],
    172:[pad(say('I replaced the file with my version.')),pad(say('Read the latest version first. Merged their edits with mine.'))],
    /* Check before sending */
    141:[ctr(strip(3)),ctr(strip(12))],
    142:[pad(list([['Pictures that failed','3'],['Outside addresses','2'],['Real names left','1']])),pad(list([['Pictures that failed','0'],['Outside addresses','0'],['Real names left','0']]))],
    143:[pad(`<div class="vtl" style="height:9cqw">${[0,1,2,3,4].map(i=>`<i style="left:${40+i*4}%;width:4%;opacity:${1-i*.2}"></i>`).join('')}<i style="left:0;width:40%"></i></div>`+mono('a stepped cut','margin-top:2cqw')),pad(`<div class="vtl" style="height:9cqw"><i style="left:0;width:50%"></i></div>`+mono('a straight cut','margin-top:2cqw'))],
    173:[ctr(strip(4,i=>i===0?'ok':'')),ctr(strip(9,i=>'ok'))],
    174:[pad(say('Here is a long account of everything I changed, why I changed it, what I considered, and what might come next.')),pad(strip(6,()=>'ok')+say('Captions now land on their cards.','margin-top:3cqw'))],
    175:[ctr(strip(6,i=>i===3?'bad':'ok')),ctr(strip(6,()=>'ok'))],
    };
  }
  const all=()=>D||(D=Object.assign(build(),buildVideo()));
  window.DODONT=new Proxy({},{get:(_,k)=>all()[k],has:(_,k)=>k in all()});
  window.ddHTML=n=>{const p=all()[n];return `<div class="dd"><figure><div class="f">${p[0]}</div><figcaption>Don’t</figcaption></figure><figure><div class="f">${p[1]}</div><figcaption>Do</figcaption></figure></div>`};
})();
