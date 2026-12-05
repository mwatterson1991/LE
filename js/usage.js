/* Who uses LE and how much. Only does anything on the signed-in copy (Cloudflare); elsewhere /api/me is missing and this stays silent.
   Reports: view (a screen or shelf), open (an asset's preview), download, copy, make (a file exported from Make).
   The Usage screen is added to the nav for the accounts listed in the Cloudflare ADMINS setting. */
(function(){
  let ME=null,days=30;
  function track(event,detail){if(!ME)return;try{fetch('/api/track',{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify({event,detail:detail||''})}).catch(()=>{})}catch(e){}}
  window.leTrack=track;
  const cur=()=>{const h=location.hash.slice(1)||'make';return h};
  const assetNow=()=>{const m=location.hash.match(/^#asset\/(.+)/);return m?decodeURIComponent(m[1]):''};
  SCREENS.push('usage');

  /* hooks: wrap the three functions every download, copy and preview already goes through */
  const _show=window.showPreview;window.showPreview=function(id){track('open',id);return _show.apply(this,arguments)};
  const _dl=window.dl;window.dl=function(blob,name){track('make',name);return _dl.apply(this,arguments)};
  const _copy=window.copyText;window.copyText=function(s,msg){track('copy',assetNow()||String(s).slice(0,60));return _copy.apply(this,arguments)};
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[download]');if(a)track('download',assetNow()||(a.getAttribute('href')||'').split('/').pop())},true);
  let last='';const view=()=>{const h=cur();if(h.startsWith('asset/')||h===last)return;last=h;track('view',h);if(h==='usage')render()};
  window.addEventListener('hashchange',view);

  const ago=t=>{const d=(Date.now()-t)/864e5;return d<1/24?'Just now':d<1?Math.round(d*24)+' h ago':d<2?'Yesterday':Math.round(d)+' days ago'};
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  async function render(){
    const body=document.getElementById('usagebody');if(!body||!ME||!ME.admin)return;
    document.getElementById('urange').innerHTML=[7,30,90].map(d=>`<button class="${d===days?'on':''}" onclick="leUsage(${d})">${d} days</button>`).join('');
    let j;try{j=await (await fetch('/api/usage?days='+days)).json()}catch(e){return}
    const title=id=>{const a=typeof A==='function'&&A(id);return a?String(a.title||id).replace(/[\[\]]/g,''):id};
    body.innerHTML=`<table class="utbl"><tr><th>Person</th><th>Last seen</th><th class="n">Days active</th><th class="n">Views</th><th class="n">Opened</th><th class="n">Downloads</th><th class="n">Copies</th><th class="n">Made</th></tr>
      ${j.people.map(p=>`<tr><td>${esc(p.name)}</td><td class="g">${ago(p.last)}</td>${['days','views','opens','downloads','copies','makes'].map(k=>`<td class="n">${p[k]||0}</td>`).join('')}</tr>`).join('')}</table>
      ${j.top.length?`<h2>Most used</h2><table class="utbl"><tr><th>Asset</th><th class="n">Uses</th><th class="n">People</th></tr>${j.top.map(t=>`<tr><td>${esc(title(t.detail))}</td><td class="n">${t.n}</td><td class="n">${t.people}</td></tr>`).join('')}</table>`:''}`;
  }
  window.leUsage=d=>{days=d;render()};

  fetch('/api/me').then(r=>r.ok&&(r.headers.get('content-type')||'').includes('json')?r.json():null).then(me=>{
    if(!me||!me.email)return;ME=me;
    if(me.admin){const a=document.createElement('a');a.id='s-usage';a.href='#usage';a.textContent='Usage';document.querySelector('.side').appendChild(a)}
    last='';view();
  }).catch(()=>{});
})();
