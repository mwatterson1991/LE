/* The do and the don't for every rule 1 to 60, drawn as two small frames under the rule on the Leonardo Skill page.
   build() returns { ruleNumber: [don't, do] }. Each side is plain HTML inside a 16:9 frame. Sizes are in cqw (1cqw = 1% of the frame's width),
   so a frame reads the same at any size. Styles are at the end of css/le.css (".dd").
   Headlines in the frames are approved lines from LE's copy, never new ones. The few "don't" lines that are invented are there to show the mistake.
   To change a pair, edit its entry. To add one for a new rule, add an entry under the rule's number: the page picks it up. */
(function(){
  let D=null;
  function build(){
    const S='Own your future.',H='Get there, with the people who’ve been there.',AI='Level up with AI';
    const one=((typeof M!=='undefined'&&M.brand&&M.brand.pitch&&M.brand.pitch.oneliner)||'').split(/(?<=\.)\s/)[0]; /* an approved line, first sentence, as body text */
    const P='assets/brand/board-2.webp',P2='assets/brand/board-3.webp',RAYS='assets/img/godrays-03.jpg',DOOR='assets/illus/flat/door.jpg',FACE='assets/experts/laura-b.jpg';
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
  window.DODONT=new Proxy({},{get:(_,k)=>(D=D||build())[k],has:(_,k)=>k in (D=D||build())});
  window.ddHTML=n=>{const p=(D=D||build())[n];return `<div class="dd"><figure><div class="f">${p[0]}</div><figcaption>Don’t</figcaption></figure><figure><div class="f">${p[1]}</div><figcaption>Do</figcaption></figure></div>`};
})();
