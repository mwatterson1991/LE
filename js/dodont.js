/* The do and the don't for a rule, drawn as two small frames under it on the Skill page.
   DODONT[rule number] = [don't, do]. Each side is plain HTML inside a 16:9 frame; sizes are in cqw (1cqw = 1% of the frame's width) so a frame reads the same at any size.
   Headlines here are approved lines from LE's copy, never new ones. To add a pair, add an entry: the Skill page picks it up by rule number. */
(function(){
  const H='Get there, with the people who’ve been there.',S='Own your future.';
  const P='assets/brand/board-2.webp',P2='assets/brand/board-3.webp';
  const h=(t,st)=>`<div class="h" style="${st||''}">${t}</div>`;
  const bars=(n,w)=>`<div class="bars">${Array.from({length:n},(_,i)=>`<i style="width:${w?w[i%w.length]:[92,100,84,96,70][i%5]}%"></i>`).join('')}</div>`;
  const pad=(inner,st)=>`<div class="pad" style="${st||''}">${inner}</div>`;
  const b=t=>`<em class="b">${t}</em>`;
  const mark=c=>`<i class="mk" style="display:inline-block;background:${c};-webkit-mask:url(assets/brand/mark.svg) center/contain no-repeat;mask:url(assets/brand/mark.svg) center/contain no-repeat"></i>`;
  const card=(st,inner)=>`<div class="cd" style="${st||''}">${inner||bars(3)}</div>`;
  window.DODONT={
    3:[pad(`<div style="border:.4cqw solid #010101;padding:4cqw;border-left:1.6cqw solid #4362D0">${h(S)}</div><i class="ln"></i>`),pad(h(S))],
    5:[pad(`<div class="eb">About Leland</div>${h(S)}${bars(2,[70,48])}`),pad(h(S))],
    6:[pad(h('Get there, with the people who’ve been<br>there.')),pad(h('Get there, with the people<br>who’ve been there.'))],
    8:[pad(h(S,'font-size:5cqw')+bars(5)+`<div class="two">${bars(3)}${bars(3)}</div>`),`<div class="split">${pad(h(S))}<div class="ph" style="background-image:url(${P})"></div></div>`],
    9:[`<div class="row5">${'<i style="background:#F3F1E6"></i>'.repeat(5)}</div>`,`<div class="row5">${'<i></i>'.repeat(3)}<i style="background:#F3F1E6"></i><i></i></div>`],
    11:[pad(h(S),'background:#F9DA7F'),pad(`<div class="rank"><span>1</span>${h(S,'font-size:6cqw')}</div>`)],
    12:[pad(h(`${b('Get there')}, with the people ${b('who’ve been there')}.`)),pad(h(`Get there, with the people ${b('who’ve been there')}.`))],
    13:[pad(h(`Get there, with the people <em style="font-style:normal;color:#89ABE8">who\u2019ve been there</em>.`)),pad(h(`Get there, with the people ${b('who\u2019ve been there')}.`)+`<div style="height:9cqw;width:34%;background:#89ABE8;margin-top:5cqw"></div>`)],
    15:[pad(`<div class="rank"><span>1</span>${h(`Own ${b('your future')}.`,'font-size:6cqw')}</div>`),pad(h(`Own ${b('your future')}.`))],
    16:[pad(h(S),'background:#89ABE8'),pad(h(S,'color:#fff'),'background:#89ABE8')],
    18:[pad(h(S),'background:linear-gradient(135deg,#E4ECFA,#89ABE8)'),pad(h(S))],
    20:[`<div class="ctr">${mark('#F9DA7F')}</div>`,`<div class="ctr">${mark('#010101')}</div>`],
    23:[`<div class="ctr"><div style="display:flex;align-items:baseline;gap:1.5cqw"><b style="font-size:24cqw;font-weight:500;line-height:1">3.6</b><span style="font-size:3.4cqw">out of 5</span></div></div>`,`<div class="ctr"><span style="font-size:8cqw;font-weight:500">3.6 out of 5</span></div>`],
    26:[`<div class="ph full" style="background-image:url(${P2})"></div>`,`<div class="ph full" style="background-image:url(${P2})">${card('position:absolute;left:8%;bottom:12%;width:46%')}</div>`],
    34:[`<div class="split"><div class="ph" style="background-image:url(${P})"></div><div class="ph" style="background-image:url(${P2})"></div></div><div class="over">${h(S,'color:#fff;font-size:9cqw')}</div>`,`<div class="split">${pad(h(S))}<div class="ph" style="background-image:url(${P})"></div></div>`],
    38:[pad(`${h(S)}<div style="width:60%;margin:4cqw auto 0">${bars(3)}</div><div style="text-align:right;margin-top:4cqw">${mark('#010101').replace('class="mk"','class="mk sm"')}</div>`),pad(`${h(S)}<div style="width:60%;margin-top:4cqw">${bars(3)}</div><div style="margin-top:4cqw">${mark('#010101').replace('class="mk"','class="mk sm"')}</div>`)],
    40:[`<div class="pad" style="padding:3cqw">${h(S,'font-size:5cqw')}<div class="two">${card('')}${card('')}</div><div class="two">${card('')}${card('')}</div></div>`,pad(`${h(S)}<div style="width:44%;margin-top:5cqw">${card('')}</div>`)],
    43:[`<div class="ctr"><div class="ph" style="width:70%;height:34%;background-image:url(${P});background-size:100% 100%"></div></div>`,`<div class="ctr"><div class="ph" style="width:38%;aspect-ratio:3/4;background-image:url(${P})"></div></div>`],
    44:[`<div class="ctr three">${card('border-radius:0')}${card('border-radius:3cqw')}${card('border-radius:8cqw')}</div>`,`<div class="ctr three">${card('')}${card('')}${card('')}</div>`],
  };
  window.ddHTML=n=>{const [dont,doo]=DODONT[n];return `<div class="dd"><figure><div class="f">${dont}</div><figcaption>Don’t</figcaption></figure><figure><div class="f">${doo}</div><figcaption>Do</figcaption></figure></div>`};
})();
