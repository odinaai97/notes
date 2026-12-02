/* ===== Deutsch B1 — asosiy ilova ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CH=window.CHAPTERS||{};
const NUMS=Object.keys(CH).map(Number).sort((a,b)=>a-b);

/* ---------- Holat (localStorage) ---------- */
const ST_KEY='b1_state';
let ST; try{ ST=JSON.parse(localStorage.getItem(ST_KEY)||'{}'); }catch(e){ ST={}; }
ST.done=ST.done||{}; ST.ans=ST.ans||{}; ST.ai=ST.ai||{}; ST.days=ST.days||{}; ST.rev=ST.rev||{};
if(ST.pv!==2){ ST.days={}; ST.pv=2; }
if(!ST.wv){ Object.keys(ST.ans).forEach(k=>{ if(/^w\d+#/.test(k)) delete ST.ans[k]; }); Object.keys(ST.ai).forEach(k=>{ if(/^ws\d+$/.test(k)) delete ST.ai[k]; }); ST.wv=1; }
let saveT; function save(){ clearTimeout(saveT); saveT=setTimeout(()=>{ ST._ts=Date.now(); try{ localStorage.setItem(ST_KEY,JSON.stringify(ST)); if(window.SYNC) SYNC.schedule(); }catch(e){ toast('Xotira to\'ldi — eski AI natijalarini sozlamalardan tozalang'); } },150); }
function toast(t){ const d=document.createElement('div'); d.className='toast'; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),2600); }
window.toastB1=toast;

/* ---------- Mavzu ---------- */
function applyTheme(){ let t='auto'; try{ t=localStorage.getItem('b1_theme')||'auto'; }catch(e){} const r=document.documentElement; if(t==='auto'){ if(r.dataset.b1theme){ r.removeAttribute('data-theme'); r.removeAttribute('data-b1theme'); } } else { r.dataset.theme=t; r.dataset.b1theme='1'; } }
applyTheme(); matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);

/* ---------- Lernwortschatz → lug'at ---------- */
function umlaut(w){ const m=w.match(/^(.*)(au|a|o|u)([^aouäöü]*)$/i); if(!m) return w; const map={a:'ä',o:'ö',u:'ü',au:'äu',A:'Ä',O:'Ö',U:'Ü'}; return m[1]+(map[m[2]]||m[2])+m[3]; }
function parseWord(de){
  let s=de.replace(/\(.*?\)/g,'').trim();
  const m=s.match(/^(der|die|das)\s+([^,]+?)(?:,\s*(.+))?$/);
  if(m){ const g={der:'m',die:'f',das:'n'}[m[1]]; const lemma=m[2].trim(); let pl=''; const suf=(m[3]||'').trim();
    if(suf && !/Sg/.test(suf)){ if(suf==='-') pl=lemma; else if(/^¨?-?[a-z]*$/.test(suf.replace(/\s/g,''))){ const u=suf.includes('¨'); const end=suf.replace(/[¨\-\s]/g,''); pl=(u?umlaut(lemma):lemma)+end; } }
    if(/\(Pl\.\)|\bPl\./.test(de)) return {lemma,pos:'pl',forms:''};
    return {lemma,pos:g,forms:pl};
  }
  const parts=s.split(',').map(x=>x.trim());
  let lemma=parts[0].replace(/^sich\s+/,'').replace(/\|/g,'');
  const forms=parts.slice(1).join(' ').replace(/\|/g,'').split(/\s+/).filter(x=>x&&!/^(er|sie|es|hat|ist|sich)$/.test(x));
  const pos = /en$|ern$|eln$/.test(lemma)&&!/\s/.test(lemma)&&/^[a-zäöü]/.test(lemma) ? 'v' : (/\s/.test(lemma)?'phr':(/^[a-zäöü]/.test(lemma)?'adj':'phr'));
  return {lemma,pos,forms:forms.join(',')};
}
NUMS.forEach(n=>{ const c=CH[n]; let lines='';
  (c.words||[]).forEach(([de,uz])=>{ if(!uz) return; const p=parseWord(de); if(!p.lemma||Reader.D[p.lemma.toLowerCase()]) return; lines+=`${p.lemma}|${uz}|${p.pos}|${p.forms}\n`; });
  if(lines) addDict(lines);
});

/* ---------- Kitob sahifalari ---------- */
const BOOKS={kb:{name:'Kursbuch',short:'KB',dir:'img/kb/',max:177},ub:{name:'Übungsbuch',short:'ÜB',dir:'img/ub/',max:161},bg:{name:'B Grammatik',short:'BG',dir:'img/bg/',max:267},bgl:{name:'B Grammatik — javoblar',short:'BG-L',dir:'img/bgl/',max:22}};
const pagesOf=b=> (b==='bg'&&window.BG_AVAIL)? window.BG_AVAIL : Array.from({length:BOOKS[b].max+1},(_,i)=>i);
const pimg=(b,p)=>`${BOOKS[b].dir}${String(p).padStart(3,'0')}.jpg`;
function lightbox(b,p,list){
  list=list||null; const lb=document.createElement('div'); lb.className='lightbox';
  const draw=()=>{ lb.innerHTML=`<div class="lb-bar"><b>${BOOKS[b].name}, ${p}-bet</b><span class="sp"></span><button data-a="prev">◀</button><button data-a="next">▶</button><button data-a="zoom">🔍 Kattalashtirish</button><button data-a="x">✕ Yopish</button></div><div class="lb-img"><img src="${pimg(b,p)}" alt="${BOOKS[b].name} ${p}"></div>`; };
  const step=d=>{ const L=pagesOf(b); const i=L.indexOf(p); const j=(i<0? L.findIndex(x=>x>p)-(d<0?1:0) : i+d); return (j>=0&&j<L.length)? L[j] : null; };
  draw(); document.body.appendChild(lb);
  lb.addEventListener('click',e=>{ const a=e.target.dataset.a; if(a==='x'||e.target===lb||e.target.classList.contains('lb-img')) {lb.remove();return;}
    if(a==='prev'){ const q=step(-1); if(q!=null){p=q;draw();} } if(a==='next'){ const q=step(1); if(q!=null){p=q;draw();} } if(a==='zoom') lb.classList.toggle('zoom'); });
  const kh=e=>{ if(!document.body.contains(lb)){document.removeEventListener('keydown',kh);return;} if(e.key==='Escape') lb.remove(); if(e.key==='ArrowLeft'){ const q=step(-1); if(q!=null){p=q;draw();} } if(e.key==='ArrowRight'){ const q=step(1); if(q!=null){p=q;draw();} } };
  document.addEventListener('keydown',kh);
}
window.openPage=lightbox;

/* ---------- Sidebar ---------- */
function secCount(c){ return (c.sections||[]).length; }
function chProgress(n){ const c=CH[n]; const t=secCount(c); if(!t) return 0; return Math.round((c.sections.filter(s=>ST.done[s.id]).length)/t*100); }
const HUES=[8,28,42,88,140,168,192,212,236,262,300,334];
const HUE=n=>HUES[(n-1)%12];
function renderNav(){
  let h=`<div class="brand"><span class="flag"></span>Deutsch B1</div><nav class="nav">
  <a href="#home" data-r="home">🏠 Bosh sahifa</a><a href="#plan" data-r="plan">📅 Kunlik reja</a>
  <button class="grp chtoggle" type="button" aria-expanded="false">📚 Boblar (${NUMS.length}) <span class="chev">▸</span></button><div class="chlist" hidden>`;
  NUMS.forEach(n=>{ const c=CH[n]; h+=`<a href="#k${n}" data-r="k${n}" class="hue" style="--hue:${HUE(n)}"><span class="num">${n}</span><span>${esc(c.title)}</span><span class="pbar"><i style="width:${chProgress(n)}%"></i></span></a>`; });
  h+=`</div><div class="grp">Ma'lumotnoma</div><a href="#tables" data-r="tables">📊 Grammatika jadvallari</a><a href="#takror" data-r="takror">🔁 Takrorlash</a><a href="#zahlen" data-r="zahlen">🔢 Raqamlarni eshitish</a><a href="#yodlash" data-r="yodlash">🧠 Yodlash</a><a href="#imtihon" data-r="imtihon">🎯 B1 imtihon mashqi</a><a href="#words" data-r="words">⭐ Lug'atim</a><a href="#pages" data-r="pages">📖 Kitob sahifalari</a><a href="#sozlamalar" data-r="settings">⚙️ Sozlamalar</a></nav>`;
  $('#side').innerHTML=h;
  const tg=$('#side .chtoggle'); tg.onclick=()=>{ const l=$('#side .chlist'); l.hidden=!l.hidden; tg.setAttribute('aria-expanded',String(!l.hidden)); tg.querySelector('.chev').textContent=l.hidden?'▸':'▾'; };
}
/* YouTube havolalarini JanaTube (Android) ilovasida ochish */
const IS_ANDROID=/Android/i.test(navigator.userAgent);
const JT_PKG='com.jana.tube.video';
function jtOn(){ try{ const v=localStorage.getItem('b1_jt'); return v===null?IS_ANDROID:v==='1'; }catch(e){ return false; } }
document.addEventListener('click',e=>{ const a=e.target.closest&&e.target.closest('a[href*="youtube.com"],a[href*="youtu.be"]'); if(!a||!IS_ANDROID||!jtOn()) return;
  e.preventDefault(); const u=new URL(a.href);
  location.href='intent://'+u.host+u.pathname+u.search+'#Intent;scheme=https;action=android.intent.action.VIEW;package='+JT_PKG+';S.browser_fallback_url='+encodeURIComponent(a.href)+';end'; },true);
function markNav(r){ $$('#side .nav a').forEach(a=>a.classList.toggle('active',a.dataset.r===r)); }

/* ---------- Mashqlar ---------- */
const norm=s=>String(s).toLowerCase().replace(/[.,!?;:„“"'»«()\-–—]/g,' ').replace(/ß/g,'ss').replace(/\s+/g,' ').trim();
function exHtml(ex,id){
  let h=`<div class="exr" data-ex="${id}"><h4 style="margin:.4em 0">✏️ ${esc(ex.title||'Mashq')}</h4>${ex.instr?`<p class="uz">${ex.instr}</p>`:''}`;
  if(ex.t==='gap'){
    ex.items.forEach((it,i)=>{ let k=0; const q=esc(it).replace(/\{([^}]+)\}/g,(m,a)=>{ const ans=a.split('|'); const w=Math.max(70,Math.min(260,ans[0].length*11+24)); return `<input data-k="${k++}" data-a="${esc(a)}" style="width:${w}px" autocomplete="off" spellcheck="false"><span class="sol">${esc(ans[0])}</span>`; });
      h+=`<div class="exr-q"><span class="qn">${i+1}.</span><span>${q}</span></div>`; });
  } else if(ex.t==='mc'){
    ex.items.forEach((it,i)=>{ h+=`<div class="exr-q" style="display:block"><div><span class="qn">${i+1}.</span> ${esc(it.q)}</div>${it.o.map((o,j)=>`<label class="mc-opt" data-i="${i}" data-j="${j}">${esc(o)}</label>`).join('')}<div class="sol" style="font-size:.88rem">${it.why?esc(it.why):''}</div></div>`; });
  } else if(ex.t==='order'||ex.t==='trans'||ex.t==='form'){
    ex.items.forEach((it,i)=>{ const q= ex.t==='order'? `<span class="de" style="color:var(--muted)">${esc(it.w)}</span>` : ex.t==='trans'? `<span class="uz" style="font-size:1em">${esc(it.uz)}</span>` : it.audio? `<button class="iconbtn" data-say="${esc(it.audio)}">🔊 Eshitish</button> <button class="iconbtn" data-say="${esc(it.audio)}" data-slow="1">🐢 Sekin</button>` : `<span>${esc(it.q)}</span>`;
      h+=`<div class="exr-q" style="display:block"><div><span class="qn">${i+1}.</span> ${q}</div><input data-k="0" data-a="${esc(it.a)}" data-mode="${ex.t}" style="width:100%;margin-top:6px" autocomplete="off" spellcheck="false"><div class="sol">✓ ${esc(it.a.split('||')[0])}</div></div>`; });
  } else if(ex.t==='match'){
    const right=ex.items.map((x,i)=>({t:x[1],i})).sort(()=>Math.random()-.5);
    ex.items.forEach((it,i)=>{ h+=`<div class="exr-q row"><span class="qn">${i+1}.</span><span style="flex:1">${esc(it[0])}</span><select data-k="0" data-a="${i}"><option value="">—</option>${right.map(r=>`<option value="${r.i}">${esc(r.t)}</option>`).join('')}</select><span class="sol">${esc(it[1])}</span></div>`; });
  }
  h+=`<div class="exr-actions"><button class="btn small" data-act="check">Tekshirish</button><button class="btn small ghost" data-act="show">Javoblar</button><button class="btn small ghost" data-act="reset">Tozalash</button>${(ex.t==='trans'||ex.t==='order'||ex.t==='form')?'<button class="btn small ghost" data-act="ai">🤖 AI tekshirsin</button>':''}<span class="score"></span></div><div class="ai-out"></div></div>`;
  return h;
}
function bindEx(root,ex,id){
  const box=$(`.exr[data-ex="${id}"]`,root); if(!box) return;
  const saved=ST.ans[id]||{};
  $$('input,select',box).forEach((inp,i)=>{ inp.dataset.n=i; if(saved[i]!=null) inp.value=saved[i]; inp.addEventListener('input',()=>{ (ST.ans[id]=ST.ans[id]||{})[i]=inp.value; inp.classList.remove('ok','bad'); save(); }); inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ const all=$$('input',box); const nx=all[all.indexOf(inp)+1]; if(nx) nx.focus(); else check(); } }); });
  if(ex.t==='mc'){ $$('.mc-opt',box).forEach(l=>{ l.onclick=()=>{ const it=ex.items[+l.dataset.i]; $$(`.mc-opt[data-i="${l.dataset.i}"]`,box).forEach(x=>x.classList.remove('ok','bad')); l.classList.add(+l.dataset.j===it.a?'ok':'bad'); if(+l.dataset.j!==it.a){ ST.rev['m:'+id+':mc'+l.dataset.i]={f:it.q,b:it.o[it.a],w:it.o[+l.dataset.j],src:id.replace(/#.*/,''),box:0,due:Date.now()}; save(); } if(+l.dataset.j!==it.a) $(`.mc-opt[data-i="${l.dataset.i}"][data-j="${it.a}"]`,box).classList.add('ok'); l.closest('.exr-q').querySelector('.sol').style.display='block'; }; }); }
  const check=()=>{ let ok=0,tot=0;
    $$('input,select',box).forEach(inp=>{ tot++; const v=inp.value; let good=false;
      if(inp.tagName==='SELECT') good=v===inp.dataset.a;
      else { const alts=inp.dataset.a.split(inp.dataset.mode?'||':'|'); good=alts.some(a=>norm(a)===norm(v));
        const nx=inp.nextElementSibling&&inp.nextElementSibling.classList.contains('near')?inp.nextElementSibling:null; if(nx) nx.remove(); inp.classList.remove('nearly');
        if(!good&&v.trim()){ const hint=nearHint(alts,v); if(hint){ inp.classList.add('nearly'); inp.insertAdjacentHTML('afterend',`<span class="near">${hint}</span>`); } } }
      inp.classList.toggle('ok',good); inp.classList.toggle('bad',!good&&v!==''); if(good) ok++;
      if(!good&&v.trim()) logMistake(id,inp); });
    $('.score',box).textContent= tot? `${ok} / ${tot} to'g'ri ${ok===tot?'🎉':''}`:'';
    if(tot&&ok===tot){ markDone(id.replace(/#.*/,''),true); }
  };
  box.addEventListener('click',async e=>{ const sb=e.target.closest('[data-say]'); if(sb){ Reader.speak(sb.dataset.say, sb.dataset.slow?0.65:undefined); return; } const a=e.target.dataset.act; if(!a) return;
    if(a==='check') check();
    if(a==='show') box.classList.toggle('show');
    if(a==='reset'){ ST.ans[id]={}; save(); $$('input,select',box).forEach(i=>{i.value='';i.classList.remove('ok','bad');}); $('.score',box).textContent=''; }
    if(a==='ai'){ const out=$('.ai-out',box); const items=[]; $$('input',box).forEach((inp,i)=>{ if(inp.value.trim()&&!inp.classList.contains('ok')) items.push({i,inp,it:ex.items[i]}); });
      if(!items.length){ out.innerHTML='<div class="note tip">Tekshirish uchun yangi (yashil bo\'lmagan) javob yo\'q.</div>'; return; }
      out.innerHTML='<span class="spinner"></span> AI tekshirmoqda…';
      try{ let h=''; for(const x of items.slice(0,8)){ const r=await Gemini.checkTranslation(x.it.uz||x.it.w||x.it.q, x.inp.value, x.it.a.split('||')[0]); x.inp.classList.toggle('ok',!!r.ok); x.inp.classList.toggle('bad',!r.ok);
          h+=`<div class="${r.ok?'note tip':'err'}" style="margin:6px 0"><b>${x.i+1}.</b> ${r.ok?'✓ To\'g\'ri':'✗'} ${esc(r.corrected||'')} <div class="uz">${esc(r.why||'')}</div></div>`; }
        out.innerHTML=h; }catch(err){ out.innerHTML=errMsg(err); } }
  });
}
function errMsg(e){ return e.message==='NOKEY' ? (Gemini.inArtifact()?`<div class="note warn">AI hali ulanmagan. Bir necha soniyadan keyin qayta bosing yoki sahifani yangilang.</div>`:`<div class="note warn">AI kaliti kiritilmagan. <a href="#sozlamalar">Sozlamalar</a> sahifasida ChatGPT yoki bepul Gemini kalitini qo'shing.</div>`) : `<div class="note bad">${esc(e.message)}</div>`; }

/* ---------- Yumshoq tekshiruv ---------- */
function lev(a,b){ if(a===b) return 0; const m=a.length,n=b.length; if(!m) return n; if(!n) return m; let p=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; }
const deU=s=>s.replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u');
const ARTS=/\b(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines)\b/g;
function nearHint(alts,v){ const nv=norm(v);
  for(const a of alts){ const na=norm(a); const right=esc(a.split('||')[0]);
    if(deU(na)===deU(nv)) return `Deyarli! Umlaut (ä/ö/ü) xato: <b class="de">${right}</b>`;
    if(na.replace(ARTS,'_')===nv.replace(ARTS,'_')) return `Deyarli! Artikl/qo'shimcha xato: <b class="de">${right}</b>`;
    const d=lev(na,nv); if(d===1&&na.length>=4 || d<=2&&na.length>=12) return `Deyarli! Imlo xatosi: <b class="de">${right}</b>`; }
  return ''; }
/* ---------- Xatolarni takrorlash uchun yig'ish ---------- */
function logMistake(id,inp){ try{
  const row=inp.closest('.exr-q'); if(!row) return; const cl=row.cloneNode(true);
  cl.querySelectorAll('.sol,.qn,.near,button').forEach(x=>x.remove());
  const all=[...row.querySelectorAll('input,select')]; const idx=all.indexOf(inp);
  [...cl.querySelectorAll('input,select')].forEach((x,i)=>{ const t=document.createTextNode(i===idx?' ____ ':(x.tagName==='SELECT'?'':' '+(x.dataset.a||'').split(/\|\|?/)[0]+' ')); x.replaceWith(t); });
  let front=cl.textContent.replace(/\s+/g,' ').trim(); const say=row.querySelector('[data-say]');
  let back=inp.tagName==='SELECT'? inp.options[[...inp.options].findIndex(o=>o.value===inp.dataset.a)]?.text : (inp.dataset.a||'').split(/\|\|?/)[0];
  if(say){ front='🔊 Eshitib yozing'; back=say.dataset.say; }
  const key='m:'+id+':'+inp.dataset.n; ST.rev[key]={f:front,b:back,w:inp.tagName==='SELECT'?inp.options[inp.selectedIndex]?.text:inp.value,say:say?say.dataset.say:'',src:id.replace(/#.*/,''),box:0,due:Date.now()}; save();
 }catch(e){} }

/* ---------- AI natijasini chiqarish ---------- */
function feedbackHtml(r){
  if(!r) return ''; if(r.raw) return `<div class="ai-md">${esc(r.raw).replace(/\n/g,'<br>')}</div>`;
  const sc=Math.max(0,Math.min(100,+r.score||0));
  let h=`<div class="grade"><div class="ring" style="--v:${sc}"><span>${sc}</span></div><div><b>Daraja: ${esc(r.level||'')}</b><div class="ai-md">${esc(r.summary||'')}</div></div></div>`;
  if(r.transcript) h+=`<p><b>Siz aytgan matn:</b> <span class="de">${esc(r.transcript)}</span></p>`;
  if(r.pronunciation) h+=`<div class="note"><b>Talaffuz:</b> ${esc(r.pronunciation)}</div>`;
  if(r.errors&&r.errors.length){ h+='<h4>Xatolar</h4>'; r.errors.forEach(e=>h+=`<div class="err"><s>${esc(e.wrong)}</s> → <ins>${esc(e.right)}</ins><div class="uz">${esc(e.why)}</div></div>`); }
  if(r.good&&r.good.length) h+=`<h4>Yaxshi chiqqan</h4><ul>${r.good.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`;
  if(r.improved) h+=`<h4>Yaxshilangan variant</h4><div class="better">${esc(r.improved).replace(/\n/g,'<br>')}</div>`;
  if(r.tips&&r.tips.length) h+=`<h4>Maslahatlar</h4><ul>${r.tips.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`;
  return h;
}

/* ---------- Yozish ---------- */
function writeHtml(s){
  return `<div class="note"><b>Topshiriq:</b> ${s.prompt}</div>${s.hints?`<details><summary>💡 Yordamchi iboralar (Redemittel)</summary><ul class="examples">${s.hints.map(x=>`<li class="de">${esc(x)}</li>`).join('')}</ul></details>`:''}
  <textarea data-w="${s.id}" placeholder="Shu yerga nemischa yozing…">${esc(ST.ans[s.id+'#w']||'')}</textarea>
  <div class="exr-actions"><button class="btn" data-act="eval">🤖 AI baholasin</button>${s.model?'<button class="btn ghost" data-act="model">Namuna javob</button>':''}<span class="uz wc"></span></div>
  ${s.model?`<div class="better model" style="display:none;margin-top:10px">${esc(s.model).replace(/\n/g,'<br>')}</div>`:''}
  <div class="ai-out">${feedbackHtml(ST.ai[s.id])}</div>`;
}
function bindWrite(root,s){
  const ta=$(`textarea[data-w="${s.id}"]`,root); if(!ta) return; const box=ta.parentElement; const wc=$('.wc',box);
  const upd=()=>{ const n=(ta.value.match(/[A-Za-zÄÖÜäöüß]+/g)||[]).length; wc.textContent=`${n} so'z${s.min?` (kamida ${s.min})`:''}`; };
  upd(); ta.addEventListener('input',()=>{ ST.ans[s.id+'#w']=ta.value; save(); upd(); });
  box.addEventListener('click',async e=>{ const a=e.target.dataset.act;
    if(a==='model'){ const m=$('.model',box); m.style.display=m.style.display==='none'?'block':'none'; }
    if(a==='eval'){ const out=$('.ai-out',box); if(ta.value.trim().length<10){ out.innerHTML='<div class="note warn">Avval matn yozing.</div>'; return; }
      e.target.disabled=true; out.innerHTML='<span class="spinner"></span> AI matningizni o\'qiyapti…';
      try{ const r=await Gemini.evalWriting(s.prompt.replace(/<[^>]+>/g,''), ta.value, s.criteria||''); ST.ai[s.id]=r; save(); out.innerHTML=feedbackHtml(r); markDone(s.id,true); }
      catch(err){ out.innerHTML=errMsg(err); } e.target.disabled=false; }
  });
}

/* ---------- Gapirish (mikrofon → WAV → Gemini) ---------- */
async function blobToWavB64(blob){
  const ab=await blob.arrayBuffer(); const ac=new (window.AudioContext||window.webkitAudioContext)();
  const buf=await ac.decodeAudioData(ab); const rate=16000;
  const off=new OfflineAudioContext(1,Math.ceil(buf.duration*rate),rate); const src=off.createBufferSource(); src.buffer=buf; src.connect(off.destination); src.start();
  const r=await off.startRendering(); const d=r.getChannelData(0);
  const out=new DataView(new ArrayBuffer(44+d.length*2)); const ws=(o,s)=>{for(let i=0;i<s.length;i++)out.setUint8(o+i,s.charCodeAt(i));};
  ws(0,'RIFF'); out.setUint32(4,36+d.length*2,true); ws(8,'WAVE'); ws(12,'fmt '); out.setUint32(16,16,true); out.setUint16(20,1,true); out.setUint16(22,1,true); out.setUint32(24,rate,true); out.setUint32(28,rate*2,true); out.setUint16(32,2,true); out.setUint16(34,16,true); ws(36,'data'); out.setUint32(40,d.length*2,true);
  for(let i=0;i<d.length;i++){ const v=Math.max(-1,Math.min(1,d[i])); out.setInt16(44+i*2,v<0?v*0x8000:v*0x7fff,true); }
  const bytes=new Uint8Array(out.buffer); let bin=''; for(let i=0;i<bytes.length;i+=0x8000) bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));
  ac.close(); return btoa(bin);
}
function speakHtml(s){
  if(Gemini.inArtifact()) return `<div class="note"><b>Topshiriq:</b> ${s.prompt}</div>${s.hints?`<details open><summary>💬 Foydali iboralar</summary><ul class="examples">${s.hints.map(x=>`<li class="de">${esc(x)}</li>`).join('')}</ul></details>`:''}
  <div class="rec" data-s="${s.id}"><button class="btn" data-act="dict" ${window.__dict?'':'hidden'}>🎙️ Gapirishni boshlash</button><span class="recst uz">${window.__dict?'Tugmani bosing va nemischa gapiring — aytganlaringiz pastga yoziladi.':'Bu qurilmada ovozni matnga aylantirish yo\'q (masalan, telefon ilovasida). Javobni yozing yoki telefon klaviaturasidagi 🎤 tugmasidan foydalaning.'}</span></div>
  <textarea data-st="${s.id}" placeholder="Aytgan gaplaringiz shu yerda paydo bo'ladi (yoki yozing)…" style="min-height:110px;margin-top:8px">${esc(ST.ans[s.id+'#t']||'')}</textarea>
  <div class="exr-actions"><button class="btn" data-act="evaltxt">🤖 AI baholasin</button><button class="btn small ghost" data-act="clr">Tozalash</button></div>
  <div class="ai-out">${feedbackHtml(ST.ai[s.id])}</div>`;
  return `<div class="note"><b>Topshiriq:</b> ${s.prompt}</div>${s.hints?`<details open><summary>💬 Foydali iboralar</summary><ul class="examples">${s.hints.map(x=>`<li class="de">${esc(x)}</li>`).join('')}</ul></details>`:''}
  <div class="note uz" style="font-size:.9rem">ℹ️ AI grammatika, so'z boyligi va ravonlikni yaxshi baholaydi. Talaffuz va urg'u bahosi taxminiy — o'z ovozingizni yozib, namuna (🔊) bilan solishtirib tinglang.</div>
  <div class="rec" data-s="${s.id}"><button class="btn" data-act="rec">🎙️ Yozishni boshlash</button><span class="recst uz">Tugmani bosing va nemischa gapiring (1–3 daqiqa).</span></div>
  <audio controls style="display:none;width:100%;margin-top:8px"></audio>
  <details style="margin-top:8px"><summary class="uz">Mikrofon ishlamasa: javobni matn qilib yozing</summary><textarea data-st="${s.id}" placeholder="Aytmoqchi bo'lgan gaplaringizni yozing…" style="min-height:80px">${esc(ST.ans[s.id+'#t']||'')}</textarea><button class="btn small ghost" data-act="evaltxt">🤖 Matnni baholash</button></details>
  <div class="ai-out">${feedbackHtml(ST.ai[s.id])}</div>`;
}
function bindSpeak(root,s){
  const box=$(`.rec[data-s="${s.id}"]`,root); if(!box) return; const wrap=box.parentElement; const st=$('.recst',box); const au=$('audio',wrap); const out=$('.ai-out',wrap);
  let rec=null, chunks=[], t0=0, timer=null;
  const ta=$(`textarea[data-st="${s.id}"]`,wrap); ta.addEventListener('input',()=>{ ST.ans[s.id+'#t']=ta.value; save(); });
  // claude.ai diktovkasi (Artifact rejimi)
  let d=null, subscribed=false, offs=[], base='';
  const dictBtn=$('[data-act="dict"]',box);
  const setTa=v=>{ ta.value=v; ST.ans[s.id+'#t']=v; save(); };
  const ensureSubs=()=>{ d=window.__dict; if(!d||subscribed||!dictBtn) return; subscribed=true;
    offs.push(d.onPartial(({text})=>{ if(dictBtn.dataset.on) ta.value=(base+' '+text).trim(); }));
    offs.push(d.onFinal(({text})=>{ if(!dictBtn.dataset.on) return; base=(base+' '+text).trim(); setTa(base); }));
    offs.push(d.onState(({state,reason})=>{ if(!dictBtn.dataset.on) return;
      if(state==='listening'){ dictBtn.textContent='⏹️ To\'xtatish'; st.innerHTML='<span class="dot"></span> Tinglayapman… nemischa gapiring.'; }
      if(state==='idle'){ delete dictBtn.dataset.on; dictBtn.textContent='🎙️ Gapirishni boshlash'; st.textContent= reason==='not_granted'?'Mikrofonga ruxsat berilmadi — javobni yozing.':reason==='unavailable'?'Ovozni matnga aylantirish bu yerda mavjud emas — javobni yozing.':'Tayyor. Matnni tekshirib, «AI baholasin» ni bosing.'; if(reason==='unavailable') dictBtn.hidden=true; } }));
  };
  wrap.addEventListener('click',async e=>{ const a=e.target.dataset.act; if(!a) return; const btn=e.target;
    if(a==='dict'){ ensureSubs(); if(!d) return;
      if(btn.dataset.on){ d.stop().catch(()=>{}); return; }
      if(d.active()){ st.textContent='Mikrofon boshqa joyda band — avval uni to\'xtating.'; return; }
      btn.dataset.on='1'; base=ta.value.trim();
      d.start({language:'de'}).catch(err=>{ delete btn.dataset.on; btn.textContent='🎙️ Gapirishni boshlash';
        if(err.code==='unavailable'){ d.start().catch(()=>{}); btn.dataset.on='1'; return; }
        st.textContent= err.code==='not_granted'?'Mikrofonga ruxsat berilmadi — javobni yozing.':err.code==='dismissed'?'Ruxsat so\'rovi yopildi. Yana bosing.':'Ishga tushmadi ('+err.code+'). Javobni yozing.'; });
      return;
    }
    if(a==='clr'){ setTa(''); base=''; return; }
    if(a==='rec'){
      if(rec&&rec.state==='recording'){ rec.stop(); return; }
      try{ const stream=await navigator.mediaDevices.getUserMedia({audio:true}); rec=new MediaRecorder(stream); chunks=[];
        rec.ondataavailable=ev=>chunks.push(ev.data);
        rec.onstop=async()=>{ clearInterval(timer); stream.getTracks().forEach(t=>t.stop()); btn.textContent='🎙️ Qayta yozish'; const blob=new Blob(chunks,{type:rec.mimeType}); au.src=URL.createObjectURL(blob); au.style.display='block';
          st.innerHTML='<span class="spinner"></span> Audio tayyorlanmoqda va AI ga yuborilmoqda…';
          try{ const b64=await blobToWavB64(blob); const r=await Gemini.evalSpeaking(s.prompt.replace(/<[^>]+>/g,''),b64,'audio/wav'); ST.ai[s.id]=r; save(); out.innerHTML=feedbackHtml(r); st.textContent='Baholandi ✓'; markDone(s.id,true); }
          catch(err){ out.innerHTML=errMsg(err); st.textContent=''; } };
        rec.start(); t0=Date.now(); btn.textContent='⏹️ To\'xtatish'; st.innerHTML='<span class="dot"></span> Yozilmoqda… 0:00';
        timer=setInterval(()=>{ const s2=Math.round((Date.now()-t0)/1000); st.innerHTML=`<span class="dot"></span> Yozilmoqda… ${Math.floor(s2/60)}:${String(s2%60).padStart(2,'0')}`; if(s2>=240) rec.stop(); },500);
      }catch(err){ st.textContent='Mikrofonga ruxsat berilmadi: '+err.message; }
    }
    if(a==='evaltxt'){ if(!ta.value.trim()) return; out.innerHTML='<span class="spinner"></span> AI baholamoqda…'; try{ const r=await Gemini.evalSpeakingText(s.prompt.replace(/<[^>]+>/g,''),ta.value); ST.ai[s.id]=r; save(); out.innerHTML=feedbackHtml(r); markDone(s.id,true);}catch(err){ out.innerHTML=errMsg(err);} }
  });
}

/* ---------- Bo'lim (section) ---------- */
const KIND={task:['Kitob vazifasi','','📘'],grammar:['Grammatika','g','🧩'],read:['Lesen — o\'qish','l','📖'],listen:['Hören — tinglash','h','🎧'],write:['Schreiben — yozish','w','✍️'],speak:['Sprechen — gapirish','s','🎙️'],ub:['Übungsbuch','','📗'],bg:['B Grammatik','g','📙'],info:['Ma\'lumot','','💡'],words:['So\'zlar','','🔤']};
function markDone(id,v){ ST.done[id]=v?1:0; if(!v) delete ST.done[id]; save(); const cb=$(`input[data-done="${id}"]`); if(cb) cb.checked=!!v; renderNavProgress(); }
function renderNavProgress(){ NUMS.forEach(n=>{ const a=$(`#side a[data-r="k${n}"] .pbar i`); if(a) a.style.width=chProgress(n)+'%'; }); }
function pageRef(pg){ if(!pg) return ''; const arr=Array.isArray(pg[0])?pg:[pg]; return arr.map(([b,p])=>`<span class="tag p" data-page="${b}:${p}">📄 ${BOOKS[b].short} ${p}</span>`).join(' '); }
function sectionHtml(s){
  const k=KIND[s.kind]||KIND.task;
  let h=`<section class="card sec" id="${s.id}" data-pg="${s.page?(Array.isArray(s.page[0])?s.page[0]:s.page).join(':'):''}">
  <div class="sec-head"><span class="tag ${k[1]}">${k[2]} ${s.ref?esc(s.ref)+' · ':''}${k[0]}</span>${pageRef(s.page)}${s.min?`<span class="chip">⏱ ~${s.min} daq</span>`:''}
  <label class="done-toggle"><input type="checkbox" data-done="${s.id}" ${ST.done[s.id]?'checked':''}> bajarildi</label></div>
  <h3>${esc(s.title)}</h3>`;
  if(s.html) h+=`<div class="sbody">${typeof s.html==='function'?s.html():s.html}</div>`;
  if(s.kind==='listen'&&!s.synthetic){ const au=(window.AUDIO||{})[s.id]; h+=`<div class="aslot" data-as="${s.id}">${au?`<audio controls preload="none" src="${au}" style="width:100%"></audio>`:`<div class="note uz" style="font-size:.92rem">🎧 Kitob audiosi hali qo'shilmagan. Telegramdan yuklab olgan faylingiz bo'lsa — tanlang, shu yerda eshitasiz:</div><label class="btn small ghost">📂 Audio faylni tanlash<input type="file" accept="audio/*" hidden></label><audio controls hidden style="width:100%;margin-top:8px"></audio>`}<div class="exr-actions"><button class="btn small ghost" data-rate="0.75">🐢 0.75×</button><button class="btn small ghost" data-rate="1">1×</button></div></div>`; }
  if(s.kind==='read'||s.kind==='listen'){ if(s.text) h+=`<div class="reader-tools"><span>👆 Istalgan so'zni bosing — tarjima va grammatika chiqadi.</span><label><input type="checkbox" data-opt="color"> artikl ranglari</label>${s.text.includes('\n~ ')?'<label><input type="checkbox" data-opt="trans"> o\'zbekcha tarjima</label>':''}<button class="iconbtn" data-act="readall">🔊 O'qib berish</button><button class="iconbtn" data-act="stop">⏹</button></div><div class="rtext" data-r="${s.id}"></div>`; if(s.after) h+=`<div class="sbody">${s.after}</div>`; }
  (s.ex||[]).forEach((ex,i)=>h+=exHtml(ex,s.id+'#'+i));
  if(s.kind==='write') h+=writeHtml(s);
  if(s.kind==='speak') h+=speakHtml(s);
  if(s.bg) h+=bgBlock(s.bg);
  return h+'</section>';
}
const BGL=window.BG_SOL||{};
function bgBlock(bg){ // {pages:[221,222], ex:'Ü 1–4'}
  const sol=[...new Set(bg.pages.map(p=>BGL[p]).filter(x=>x!=null))];
  return `<div class="note tip" style="margin-top:14px"><b>📙 B Grammatik:</b> ${bg.title?esc(bg.title)+' — ':''}${bg.pages.length>1?bg.pages[0]+'–'+bg.pages[bg.pages.length-1]:bg.pages[0]}-betlar${bg.ex?`, ${esc(bg.ex)}`:''}. Mashqlarni daftarga yozing, keyin javoblar bilan solishtiring.
  <div class="gallery" style="margin-top:8px">${bg.pages.map(p=>`<figure data-page="bg:${p}"><img loading="lazy" src="${pimg('bg',p)}"><figcaption>BG ${p}</figcaption></figure>`).join('')}${sol.map(p=>`<figure data-page="bgl:${p}"><img loading="lazy" src="${pimg('bgl',p)}"><figcaption>✅ Javoblar (${p})</figcaption></figure>`).join('')}</div></div>`;
}
function bindSection(root,s){
  (s.ex||[]).forEach((ex,i)=>bindEx(root,ex,s.id+'#'+i));
  if(s.kind==='write') bindWrite(root,s);
  if(s.kind==='speak') bindSpeak(root,s);
  if(s.text){ const el=$(`.rtext[data-r="${s.id}"]`,root); const ctx=Reader.render(el,s.text,{notes:s.notes,title:s.title}); const sec=el.closest('section');
    $$('[data-opt]',sec).forEach(cb=>cb.onchange=()=>el.classList.toggle(cb.dataset.opt==='color'?'colorize':'showtrans',cb.checked));
    sec.addEventListener('click',e=>{ if(e.target.dataset.act==='readall'){ Reader.speak(s.text.split('\n').filter(l=>!l.startsWith('~ ')).join(' ').replace(/^#\s|@[^:]+:/gm,'')); } if(e.target.dataset.act==='stop') speechSynthesis.cancel(); });
  }
  const as=$(`.aslot[data-as="${s.id}"]`,root); if(as){ const au=$('audio',as); const fi=$('input[type=file]',as);
    if(fi) fi.onchange=()=>{ const f=fi.files[0]; if(!f) return; au.src=URL.createObjectURL(f); au.hidden=false; au.play().catch(()=>{}); };
    $$('[data-rate]',as).forEach(b=>b.onclick=()=>{ au.playbackRate=+b.dataset.rate; }); }
  if(s.bind) s.bind(root);
}

/* ---------- Bob sahifasi ---------- */
const TABS=[['all','Hammasi'],['grammar','Grammatika'],['read','O\'qish'],['write','Yozish'],['speak','Gapirish'],['words','So\'zlar'],['pages','Kitob sahifalari']];
function renderChapter(n,tab){
  const c=CH[n]; if(!c) return renderHome(); tab=tab||'all'; markNav('k'+n); $('#main').classList.add('hue'); $('#main').style.setProperty('--hue',HUE(n));
  let h=`<div class="hero"><div class="hnum">${n}</div><div><div class="htitle">${esc(c.title)}</div><div class="hsub">${esc(c.uz)} · Kursbuch ${c.kb[0]}–${c.kb[1]}-betlar · Übungsbuch ${c.ub[0]}–${c.ub[1]}-betlar</div><div class="chips">${(c.topics||[]).map(t=>`<span class="chip">🧩 ${esc(t)}</span>`).join('')}</div></div></div>
  <nav class="tabs">${TABS.map(([k,l])=>`<a href="#k${n}-${k}" class="${k===tab?'active':''}">${l}</a>`).join('')}</nav>`;
  if(tab==='words') { $('#main').innerHTML=`<div class="wrap">${h}${wordsTab(n)}</div>`; bindWordsTab(n); return; }
  if(tab==='pages') { $('#main').innerHTML=`<div class="wrap">${h}${pagesTab(c)}</div>`; return; }
  const secs=(c.sections||[]).filter(s=>tab==='all'||s.kind===tab||(tab==='grammar'&&s.kind==='bg')||(tab==='read'&&s.kind==='listen'));
  let body='';
  if(tab==='all' && c.intro) body+=`<div class="card"><h2 style="margin-top:0">Bob haqida</h2>${c.intro}<h4>Bu bobdagi bo'limlar</h4><ol class="toc">${c.sections.map(s=>`<li><a href="#${s.id}" data-jump="${s.id}">${(KIND[s.kind]||KIND.task)[2]} ${esc(s.title)}</a> ${ST.done[s.id]?'✓':''}</li>`).join('')}</ol></div>`;
  body+=secs.map(sectionHtml).join('');
  if(!secs.length) body+='<div class="card">Bu turdagi bo\'lim yo\'q.</div>';
  $('#main').innerHTML=`<div class="wrap">${h}<div class="split ${bookHidden()?'nobook':''}"><div class="lesson">${body}</div><aside class="bookpane"></aside></div><button class="bpshow" data-bp="show">📖 Kitobni ko'rsatish</button></div>`;
  secs.forEach(s=>bindSection($('#main'),s));
  setupBookPane(c);
}
function bookHidden(){ try{ return localStorage.getItem('b1_bookhide')==='1'; }catch(e){ return false; } }
function setBookHidden(v){ try{ localStorage.setItem('b1_bookhide',v?'1':'0'); }catch(e){} const sp=$('.split'); if(sp) sp.classList.toggle('nobook',v); }
function setupBookPane(c){
  const pane=$('.bookpane'); if(!pane) return; let cur=['kb',c.kb[0]]; let zoom=+(localStorage.getItem('b1_bpzoom')||100);
  const draw=()=>{ pane.innerHTML=`<div class="bp-head"><b>${BOOKS[cur[0]].name}</b> ${cur[1]}-bet<span class="sp"></span><button class="iconbtn" data-a="p" title="Oldingi bet">◀</button><button class="iconbtn" data-a="n" title="Keyingi bet">▶</button><button class="iconbtn" data-a="zo" title="Kichraytirish">−</button><button class="iconbtn" data-a="zi" title="Kattalashtirish">+</button><button class="iconbtn" data-a="z" title="To'liq ekran">⤢</button><button class="iconbtn" data-a="h" title="Kitobni yashirish">✕</button></div><div class="bp-img"><img src="${pimg(cur[0],cur[1])}" alt="" style="width:${zoom}%;max-width:none"></div>`; };
  draw();
  const setZ=z=>{ zoom=Math.max(100,Math.min(250,z)); try{ localStorage.setItem('b1_bpzoom',zoom); }catch(e){} const im=$('.bp-img img',pane); if(im) im.style.width=zoom+'%'; };
  document.querySelector('.bpshow')?.addEventListener('click',()=>setBookHidden(false));
  pane.addEventListener('click',e=>{ const a=e.target.dataset.a; const L=pagesOf(cur[0]); const i=L.indexOf(cur[1]); if(a==='p'&&i>0){cur[1]=L[i-1];draw();} else if(a==='n'&&i>=0&&i<L.length-1){cur[1]=L[i+1];draw();} else if(a==='zi') setZ(zoom+25); else if(a==='zo') setZ(zoom-25); else if(a==='h') setBookHidden(true); else if(a==='z'||(e.target.tagName==='IMG'&&zoom===100)) lightbox(cur[0],cur[1]); });
  const io=new IntersectionObserver(ents=>{ ents.forEach(en=>{ if(en.isIntersecting){ const pg=en.target.dataset.pg; if(pg){ const [b,p]=pg.split(':'); if(cur[0]!==b||cur[1]!==+p){ cur=[b,+p]; draw(); } } } }); },{rootMargin:'-30% 0px -60% 0px'});
  $$('.lesson section[data-pg]').forEach(s=>io.observe(s));
}
function pagesTab(c){
  const r=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  let h=`<div class="card"><h3 style="margin-top:0">Kursbuch (${c.kb[0]}–${c.kb[1]})</h3><div class="gallery">${r(c.kb[0],c.kb[1]).map(p=>`<figure data-page="kb:${p}"><img loading="lazy" src="${pimg('kb',p)}"><figcaption>KB ${p}</figcaption></figure>`).join('')}</div></div>
  <div class="card"><h3 style="margin-top:0">Übungsbuch (${c.ub[0]}–${c.ub[1]})</h3><div class="gallery">${r(c.ub[0],c.ub[1]).map(p=>`<figure data-page="ub:${p}"><img loading="lazy" src="${pimg('ub',p)}"><figcaption>ÜB ${p}</figcaption></figure>`).join('')}</div></div>`;
  if(c.bgPages) h+=`<div class="card"><h3 style="margin-top:0">B Grammatik</h3><div class="gallery">${c.bgPages.map(p=>`<figure data-page="bg:${p}"><img loading="lazy" src="${pimg('bg',p)}"><figcaption>BG ${p}</figcaption></figure>`).join('')}</div></div>`;
  return h;
}

/* ---------- So'zlar ---------- */
function wordsTab(n){
  const c=CH[n]; const ws=c.words||[]; const EX=(window.WEX||{})[n]||[];
  const hid=(()=>{ try{ return localStorage.getItem('b1_hideuz')==='1'; }catch(e){ return false; } })();
  let h=`<div class="card"><h2 style="margin-top:0">🔤 Lernwortschatz — ${ws.length} ta so'z</h2><p class="uz">Har bir so'z ostida B1 grammatikasi asosida 2 ta misol gap. So'zni yoki gapni bossangiz — o'qib beradi.</p>
  <div class="exr-actions" style="margin-bottom:10px"><button class="btn small ghost" data-act="hideuz">${hid?'O\'zbekchasini ko\'rsatish':'O\'zbekchasini yashirish'}</button><button class="btn small ghost" data-act="shuffle">Aralashtirish</button></div>
  <div class="words ${hid?'hideuz':''}">${ws.map(([de,uz],i)=>{ const g=(de.match(/^(der|die|das)\s/)||[])[1]; const cls={der:'m',die:'f',das:'n'}[g]||''; const e=EX[i]||[];
    return `<div class="wcard ${cls}" data-i="${i}"><div class="wd" data-say="${esc(de.replace(/\(.*?\)/g,'').split(',')[0].replace(/\|/g,''))}">${esc(de)}</div><div class="wu">${esc(uz)}</div>${e.length?`<div class="wex">${[0,2].filter(k=>e[k]).map(k=>`<div class="wx"><div class="de" data-say="${esc(e[k])}">${esc(e[k])}</div><div class="wu">${esc(e[k+1]||'')}</div></div>`).join('')}</div>`:''}</div>`; }).join('')}</div></div>
  <div class="card"><h2 style="margin-top:0">✍️ Gap yozing</h2><p class="uz">Yoqtirgan va yodlagan so'zlaringiz bilan gaplar yozing — <b>har bir gapni yangi qatordan</b>. "Tekshirish" ni bosing: AI har bir gapni tekshiradi, xatoni tushuntiradi.</p>
  <textarea id="wfree" placeholder="Masalan: Obwohl ich wenig Zeit habe, lerne ich jeden Tag neue Wörter." style="min-height:130px">${esc(ST.ans['wf'+n]||'')}</textarea>
  <div class="exr-actions"><button class="btn" data-act="wcheck">🤖 Tekshirish</button><button class="btn small ghost" data-act="wclear">Tozalash</button><span class="score"></span></div>
  <div id="wres">${wfHist(n)}</div></div>`;
  return h;
}
function wfHist(n){ const L=ST.ai['wf'+n]||[]; return L.slice().reverse().map(x=>`<div class="wfr ${x.ok?'ok':'bad'}"><div class="de"><b>${x.ok?'✓':'✗'}</b> ${esc(x.s)} ${x.score!=null?`<span class="chip">${x.score}/10</span>`:''}</div>${!x.ok&&x.corrected?`<div class="de">→ <ins>${esc(x.corrected)}</ins></div>`:''}<div class="uz">${esc(x.why||'')}</div></div>`).join(''); }
function bindWordsTab(n){
  const c=CH[n]; const root=$('#main');
  const ta=$('#wfree',root); ta.addEventListener('input',()=>{ ST.ans['wf'+n]=ta.value; save(); });
  root.onclick=async e=>{
    const sy=e.target.closest('[data-say]'); if(sy){ Reader.speak(sy.dataset.say); return; }
    const a=e.target.dataset.act;
    if(a==='hideuz'){ const g=$('.words',root); const on=!g.classList.contains('hideuz'); g.classList.toggle('hideuz',on); try{ localStorage.setItem('b1_hideuz',on?'1':'0'); }catch(err){} e.target.textContent=on?'O\'zbekchasini ko\'rsatish':'O\'zbekchasini yashirish'; }
    if(a==='shuffle'){ const g=$('.words',root); [...g.children].sort(()=>Math.random()-.5).forEach(x=>g.appendChild(x)); }
    if(a==='wclear'){ ta.value=''; ST.ans['wf'+n]=''; save(); }
    if(a==='wcheck'){ const lines=ta.value.split('\n').map(x=>x.trim()).filter(x=>x.length>2); const sc=$('.score',e.target.parentElement);
      if(!lines.length){ sc.textContent='Avval gap yozing.'; return; }
      e.target.disabled=true; const L=ST.ai['wf'+n]=ST.ai['wf'+n]||[];
      try{ for(let k=0;k<lines.length;k+=10){ const part=lines.slice(k,k+10); sc.innerHTML=`<span class="spinner"></span> ${k+part.length}/${lines.length} tekshirilmoqda…`;
          const r=await Gemini.checkFree(part,c.title); const arr=Array.isArray(r)?r:(r.items||r.results||[]);
          part.forEach((s0,j)=>{ const x=arr[j]||{}; L.push({s:s0,ok:!!x.ok,score:x.score,corrected:x.corrected,why:x.why}); }); }
        if(L.length>60) L.splice(0,L.length-60);
        ta.value=''; ST.ans['wf'+n]=''; save(); $('#wres',root).innerHTML=wfHist(n); sc.textContent='Tayyor ✓'; markDone('k'+n+'-words',true);
      }catch(err){ sc.innerHTML=''; $('#wres',root).insertAdjacentHTML('afterbegin',errMsg(err)); }
      e.target.disabled=false; }
  };
}

/* ---------- Kunlik reja ---------- */
const PLAN=window.PLAN||[];
const itDone=(d,it,i)=>!!(ST.days[d.n+'#'+i]||(it.sec&&ST.done[it.sec]));
function dayDone(d){ return d.items.every((it,i)=>itDone(d,it,i)); }
function todayIdx(){ const start=localStorage.getItem('b1_start'); const firstOpen=PLAN.findIndex(d=>!dayDone(d)); return firstOpen<0?PLAN.length-1:firstOpen; }
function itemLink(it){
  if(it.sec){ const n=+it.sec.match(/^k(\d+)/)[1]; return `#k${n}-all--${it.sec}`; }
  if(it.k) return `#k${it.k}-${it.tab||'all'}`;
  return it.href||'';
}
function dayHtml(d,full){
  const today=todayIdx()===PLAN.indexOf(d); const tot=d.items.reduce((a,b)=>a+(b.min||0),0);
  let h=`<div class="day ${today?'today':''} ${dayDone(d)?'complete':''}" id="day${d.n}"><h4><span class="num" style="display:inline-grid;place-items:center;min-width:30px;height:30px;border-radius:9px;background:var(--accent-bg);color:var(--accent)">${d.n}</span> ${esc(d.title)}</h4><div class="meta">${today?'👉 <b>Bugun</b> · ':''}~${Math.round(tot/60*10)/10} soat ${d.ch?'· '+d.ch+'-bob':''}</div><ul>`;
  d.items.forEach((it,i)=>{ const l=itemLink(it); h+=`<li><input type="checkbox" data-day="${d.n}#${i}" ${itDone(d,it,i)?'checked':''}><span>${l?`<a href="${l}">${esc(it.t)}</a>`:esc(it.t)}</span><span class="t">${it.min?it.min+' daq':''}</span></li>`; });
  h+='</ul>';
  (d.videos||[]).forEach(v=>{ if(!v) return; h+=`<a class="vid" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><span class="vplay" aria-hidden="true">▶</span><div><div class="vt">🗣️ Shadowing: ${esc(v.t)}</div><div class="vd">${esc(v.c||'')} ${v.d?'· '+v.d:''}</div></div></a>`; });
  return h+'</div>';
}
function bindDays(root){ $$('input[data-day]',root).forEach(cb=>cb.onchange=()=>{ ST.days[cb.dataset.day]=cb.checked?1:0; save(); const d=PLAN.find(x=>x.n===+cb.dataset.day.split('#')[0]); cb.closest('.day').classList.toggle('complete',dayDone(d)); }); }
function renderPlan(){
  markNav('plan');
  const doneDays=PLAN.filter(dayDone).length;
  let h=`<div class="wrap"><h1>📅 Kunlik reja</h1>${window.PLAN_INFO||''}
  <div class="stats"><div class="stat"><div class="v">${PLAN.length}</div><div class="k">jami o'quv kunlari</div></div><div class="stat"><div class="v">${doneDays}</div><div class="k">tugallangan kunlar</div></div><div class="stat"><div class="v">${PLAN.length-doneDays}</div><div class="k">qolgan kunlar</div></div><div class="stat"><div class="v">${Math.round(doneDays/PLAN.length*100)||0}%</div><div class="k">umumiy progress</div></div></div>`;
  let lastCh=null; h+='<div class="days">';
  PLAN.forEach(d=>{ if(d.week && d.week!==lastCh){ h+=`</div><h2>${esc(d.week)}</h2><div class="days">`; lastCh=d.week; } h+=dayHtml(d); });
  h+='</div></div>'; $('#main').innerHTML=h; bindDays($('#main'));
  const t=$('#day'+(PLAN[todayIdx()]||{}).n); if(t) setTimeout(()=>t.scrollIntoView({block:'center'}),50);
}

/* ---------- Bosh sahifa ---------- */
function renderHome(){
  markNav('home'); const ti=todayIdx(); const d=PLAN[ti];
  const allSec=NUMS.reduce((a,n)=>a+secCount(CH[n]),0), doneSec=NUMS.reduce((a,n)=>a+CH[n].sections.filter(s=>ST.done[s.id]).length,0);
  let h=`<div class="wrap"><div class="card welcome"><h1>Salom! Nemis tili B1</h1><p>Bu sayt <b>Netzwerk neu B1</b> (Kursbuch + Übungsbuch) va <b>B Grammatik</b> kitoblari asosida tuzilgan shaxsiy o'quv kursingiz. Asosiy e'tibor — <b>ravon gapirish</b> va <b>eshitib tushunish</b>: har grammatika mavzusidan keyin shu mavzuda gapirasiz, har bobda eshitib yozasiz, so'ng 1–2 o'qish va 1 yozish. Xatolaringiz o'zi <a href="#takror">Takrorlash</a> kartochkalariga tushadi.</p>
  ${Gemini.ready()||Gemini.inArtifact()?'':'<div class="note warn">⚠️ Yozish, gapirish va gap tuzishni AI baholashi uchun <a href="#sozlamalar">Sozlamalar</a>da ChatGPT yoki bepul Gemini kalitini kiriting.</div>'}</div>
  <div class="stats"><div class="stat"><div class="v">${ti+1} / ${PLAN.length}</div><div class="k">bugungi kun / jami kun</div></div><div class="stat"><div class="v">${doneSec} / ${allSec}</div><div class="k">bajarilgan bo'limlar</div></div><div class="stat"><div class="v">${Reader.saved().length}</div><div class="k">lug'atimdagi so'zlar</div></div><div class="stat"><div class="v">${revDue().length}</div><div class="k"><a href="#takror">bugun takrorlanadigan kartochka</a></div></div></div>
  <h2>Bugungi dars</h2><div class="days today-wrap">${d?dayHtml(d):''}</div>
  <h2>Boblar</h2><div class="days">${NUMS.map(n=>`<a class="day chcard hue" href="#k${n}" style="--hue:${HUE(n)}"><h4><span class="num">${n}</span>${esc(CH[n].title)}</h4><div class="meta">${esc(CH[n].uz)}</div><div class="chips">${(CH[n].topics||[]).map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div><div class="pbar"><i style="width:${chProgress(n)}%"></i></div></a>`).join('')}</div>
  ${window.HOME_HELP||''}</div>`;
  $('#main').innerHTML=h; bindDays($('#main'));
}

/* ---------- Jadvallar ---------- */
function renderTables(){
  markNav('tables');
  $('#main').innerHTML=`<div class="wrap"><h1>📊 Grammatika jadvallari</h1><p class="uz">Ranglar: <span class="m">● der (maskulin)</span> · <span class="f">● die (feminin)</span> · <span class="n">● das (neutrum)</span> · <span class="p">● ko'plik</span>. Qalin harf — o'zgaradigan qo'shimcha.</p>
  <div class="card"><h2 style="margin-top:0">1. Kelishiklar — qaysi savolga javob beradi?</h2><div class="tbl-wrap"><table class="gt"><thead><tr><th>Kelishik</th><th>Savol</th><th>Vazifasi</th><th>Misol</th></tr></thead><tbody>
   <tr><th>Nominativ</th><td>Wer? Was? — kim? nima?</td><td>Ega</td><td class="de"><b>Der Mann</b> liest.</td></tr>
   <tr><th>Akkusativ</th><td>Wen? Was? — kimni? nimani?</td><td>To'g'ri to'ldiruvchi; durch/für/gegen/ohne/um dan keyin</td><td class="de">Ich sehe <b>den Mann</b>.</td></tr>
   <tr><th>Dativ</th><td>Wem? — kimga? (Wo? — qayerda?)</td><td>Vositali to'ldiruvchi; aus/bei/mit/nach/seit/von/zu dan keyin</td><td class="de">Ich helfe <b>dem Mann</b>.</td></tr>
   <tr><th>Genitiv</th><td>Wessen? — kimning?</td><td>Egalik; wegen/trotz/während dan keyin</td><td class="de">Das Auto <b>des Mannes</b>.</td></tr></tbody></table></div></div>
  <div class="card">${GT.def({q:true})}${GT.indef()}${GT.kein()}${GT.dies()}</div>
  <div class="card">${GT.persTable()}${GT.possTable()}${GT.reflTable()}</div>
  <div class="card"><h2 style="margin-top:0">Sifat qo'shimchalari (Adjektivdeklination)</h2><div class="note tip"><b>Qoida-kalit:</b> Agar artikl jins va kelishikni aniq ko'rsatsa (der, dem, dieses…) — sifat faqat <b>-e / -en</b> oladi. Artikl ko'rsatmasa (ein, mein, artiklsiz) — buni sifat ko'rsatadi: <b>-er, -es, -em</b>…</div>${GT.adjTable('weak')}${GT.adjTable('mixed')}${GT.adjTable('strong')}</div>
  <div class="card">${GT.prepTable()}${GT.relTable()}</div>
  ${window.EXTRA_TABLES||''}</div>`;
}

/* ---------- Lug'atim ---------- */
function renderWords(){
  markNav('words'); const s=Reader.saved();
  let all=[]; NUMS.forEach(n=>(CH[n].words||[]).forEach(w=>all.push([n,...w])));
  $('#main').innerHTML=`<div class="wrap"><h1>⭐ Lug'atim</h1><div class="card"><h3 style="margin-top:0">Saqlangan so'zlar (${s.length})</h3>${s.length?`<div class="words">${s.map(x=>`<div class="wcard ${x.p&&'mfn'.includes(x.p)?x.p:''}"><div class="wd">${x.p&&'mfn'.includes(x.p)?Reader.ARTOF[x.p]+' ':''}${esc(x.l)} <button class="iconbtn" data-del="${esc(x.l)}" style="float:right;padding:0 6px">×</button></div><div class="wu">${esc(x.u)}</div><div class="uz" style="font-size:.8rem;font-style:italic">${esc(x.s||'')}</div></div>`).join('')}</div>`:'<p class="uz">Hali so\'z saqlanmagan. O\'qish matnlarida so\'zni bosib "⭐ Lug\'atimga" tugmasini bosing.</p>'}</div>
  <div class="card"><h3 style="margin-top:0">Barcha boblardagi so'zlardan qidirish</h3><input id="wq" placeholder="nemischa yoki o'zbekcha…" style="width:100%"><div id="wres" class="words" style="margin-top:10px"></div></div></div>`;
  $$('[data-del]').forEach(b=>b.onclick=()=>{ Reader.removeSaved(b.dataset.del); renderWords(); });
  const q=$('#wq'), res=$('#wres');
  q.oninput=()=>{ const v=q.value.trim().toLowerCase(); if(v.length<2){res.innerHTML='';return;}
    const hits=all.filter(w=>w[1].toLowerCase().includes(v)||w[2].toLowerCase().includes(v)).slice(0,80);
    const dhits=Object.values(Reader.D).filter(e=>e.l.toLowerCase().startsWith(v)||(e.u||'').toLowerCase().includes(v)).slice(0,40);
    res.innerHTML=hits.map(w=>`<div class="wcard"><div class="wd">${esc(w[1])}</div><div class="wu">${esc(w[2])} · <a href="#k${w[0]}-words">${w[0]}-bob</a></div></div>`).join('')+dhits.filter(e=>!hits.some(h=>h[1].includes(e.l))).map(e=>`<div class="wcard ${'mfn'.includes(e.p)&&e.p?e.p:''}"><div class="wd">${'mfn'.includes(e.p)&&e.p?Reader.ARTOF[e.p]+' ':''}${esc(e.l)}</div><div class="wu">${esc(e.u)}</div></div>`).join(''); };
}

/* ---------- Kitob sahifalari (umumiy) ---------- */
function renderPages(){
  markNav('pages');
  const sel=localStorage.getItem('b1_pb')||'kb'; const b=BOOKS[sel];
  $('#main').innerHTML=`<div class="wrap"><h1>📖 Kitob sahifalari</h1><div class="tabs">${Object.keys(BOOKS).map(k=>`<a href="#pages" data-b="${k}" class="${k===sel?'active':''}">${BOOKS[k].name}</a>`).join('')}</div>
  <div class="gallery" style="margin-top:12px">${pagesOf(sel).map(i=>`<figure data-page="${sel}:${i}"><img loading="lazy" src="${pimg(sel,i)}"><figcaption>${b.short} ${i}</figcaption></figure>`).join('')}</div></div>`;
  $$('[data-b]').forEach(a=>a.onclick=e=>{ e.preventDefault(); localStorage.setItem('b1_pb',a.dataset.b); renderPages(); });
}

/* ---------- Sozlamalar ---------- */
function renderSettings(){
  markNav('settings');
  const k=Gemini.key(); const inArt=Gemini.inArtifact();
  $('#main').innerHTML=`<div class="wrap" style="max-width:820px"><h1>⚙️ Sozlamalar</h1>
  <div class="card"><h2 style="margin-top:0">🤖 AI baholovchi</h2><p>${Gemini.hasClaude()?'✅ Hozir <b>Claude</b> ishlatilmoqda (sayt claude.ai ichida ochilgan). Kalit kerak emas — birinchi marta AI tugmasini bosganingizda ruxsat so\'raladi.':inArt?'⏳ Claude ulanmoqda… Agar AI ishlamasa, sahifani yangilang.':(Gemini.provider()?'✅ Hozir <b>'+Gemini.provider()+'</b> ishlatilmoqda.':'AI uchun quyidagi kalitlardan birini kiriting: <b>ChatGPT</b> (pullik, sifatli) yoki <b>Gemini</b> (bepul).')+' Ikkala kalit kiritilgan bo\'lsa, ChatGPT ishlatiladi.'}</p></div>
  <div class="card" ${inArt?'hidden':''}><h2 style="margin-top:0">ChatGPT (OpenAI)</h2>
  <ol class="steps"><li><a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener">platform.openai.com/api-keys</a> sahifasida kiring va <b>"Create new secret key"</b> ni bosing (<code>sk-…</code> bilan boshlanadi).</li><li><b>Billing</b> bo'limida hisobga ozgina pul qo'ying (masalan 5$). API ChatGPT Plus obunasidan alohida to'lanadi; bitta tekshiruv taxminan 0,1–1 sent.</li><li>Kalitni pastga qo'yib <b>Saqlash</b>ni bosing. U faqat shu brauzerda saqlanadi.</li></ol>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="ok" type="password" value="${esc(Gemini.oaiKey())}" placeholder="sk-…" style="flex:1;min-width:240px"><button class="btn" id="oks">Saqlash</button><button class="btn ghost" id="okt">Sinab ko'rish</button></div>
  <div style="margin-top:12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span>Model:</span><select id="om">${Gemini.OAI_MODELS.map(m=>`<option ${m===Gemini.oaiModel()?'selected':''}>${m}</option>`).join('')}</select></div>
  <label style="display:flex;gap:10px;align-items:center;margin-top:12px;cursor:pointer"><input type="checkbox" id="ov" ${Gemini.oaiVoice()?'checked':''} style="width:20px;height:20px;accent-color:var(--accent)"> <span>Nemischa matnlarni <b>ChatGPT ovozi</b> bilan o'qish (tabiiyroq talaffuz, ozgina pul ketadi)</span></label>
  <p class="uz">gpt-4o-mini — eng arzon va B1 uchun yetarli. Gapirish bo'limida yozib olingan ovoz avval Whisper bilan matnga aylanadi, keyin baholanadi.</p><div id="oout"></div></div>
  <div class="card" ${inArt?'hidden':''}><h2 style="margin-top:0">🤖 Gemini AI (bepul, kompyuterda)</h2>
  <ol class="steps"><li><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> sahifasini oching va Google akkauntingiz bilan kiring.</li><li><b>"Create API key"</b> tugmasini bosing va kalitni nusxalang (<code>AIza…</code> bilan boshlanadi).</li><li>Kalitni pastga joylashtiring va <b>Saqlash</b> ni bosing. Kalit faqat shu kompyuterdagi brauzeringizda saqlanadi.</li></ol>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="gk" type="password" value="${esc(k)}" placeholder="AIza…" style="flex:1;min-width:240px"><button class="btn" id="gks">Saqlash</button><button class="btn ghost" id="gkt">Sinab ko'rish</button></div>
  <div style="margin-top:12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span>Model:</span><select id="gm"><option>${esc(Gemini.model())}</option>${Gemini.DEFAULT_MODELS.filter(m=>m!==Gemini.model()).map(m=>`<option>${m}</option>`).join('')}</select><button class="btn small ghost" id="gml">Ro'yxatni yangilash</button></div>
  <p class="uz">Bepul rejada daqiqasiga va kuniga so'rovlar soni cheklangan. "429" xatosi chiqsa, bir daqiqa kuting yoki <b>flash-lite</b> modelini tanlang.</p><div id="gout"></div></div>
  <div class="card"><h2 style="margin-top:0">🎨 Ko'rinish</h2><div style="display:flex;gap:8px;flex-wrap:wrap">${[['auto','Avtomatik'],['light','Yorug\''],['dark','Qorong\'i']].map(([v,l])=>`<button class="btn ${ (localStorage.getItem('b1_theme')||'auto')===v?'':'ghost'}" data-th="${v}">${l}</button>`).join('')}</div>
  <p style="margin-top:14px">🔊 O'qib berish tezligi: <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${localStorage.getItem('b1_rate')||0.9}"> <button class="iconbtn" id="rtest">Sinash</button></p></div>
  <div class="card"><h2 style="margin-top:0">▶️ YouTube havolalari</h2><label style="display:flex;gap:10px;align-items:center;cursor:pointer"><input type="checkbox" id="jt" ${jtOn()?'checked':''} style="width:20px;height:20px;accent-color:var(--accent)"> <span><b>JanaTube ilovasida ochish</b> (faqat Android telefonda) — ekran qulflanganda ham ovoz o'chmaydi</span></label><p class="uz">${IS_ANDROID?'Telefoningizda JanaTube o\'rnatilgan bo\'lishi kerak. Ilova havolani qabul qilmasa, video oddiy YouTube\'da ochiladi.':'Bu qurilma Android emas — sozlama faqat Android telefonda ishlaydi.'}</p></div>
  <div class="card"><h2 style="margin-top:0">📚 Kurs hajmi</h2><label style="display:flex;gap:10px;align-items:center;cursor:pointer"><input type="checkbox" id="full" ${window.B1_FULL?'checked':''} style="width:20px;height:20px;accent-color:var(--accent)"> <span><b>To'liq kitob</b> — kitobdagi barcha vazifalar va Übungsbuch bo'limlarini ham ko'rsatish</span></label><p class="uz">O'chiq bo'lsa (tavsiya): har bobda grammatika + shu mavzuda gapirish, eshitib yozish, 1–2 o'qish va 1 yozish. Reja ham shunga qarab tuziladi.</p></div>
  <div class="card"><h2 style="margin-top:0">🔄 Telefon va kompyuter orasida sinxronlash</h2>${inArt?'<p class="uz">Sinxronlash faqat GitHub versiyasida ishlaydi (<b>odinaai97.github.io/notes/b1</b>). Bu yerdagi progressni o\'tkazish uchun pastdagi Eksport/Import dan foydalaning.</p>':`<p class="uz">Bir xil <b>sinxron kod</b>ni telefon va kompyuterga kiriting — progress, javoblar va lug'at o'zi saqlanib, ikkinchisida ochiladi. Kodni hech kimga bermang.</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="syc" value="${esc(SYNC.code())}" placeholder="b1-…" style="flex:1;min-width:220px"><button class="btn ghost" id="sygen">Yangi kod</button><button class="btn" id="sysave">Saqlash va ulash</button></div>
  <div class="exr-actions"><button class="btn small ghost" id="sypush">⬆️ Hozir yuborish</button><button class="btn small ghost" id="sypull">⬇️ Serverdan olish</button><span id="syst" class="uz"></span></div>`}</div>
  <div class="card"><h2 style="margin-top:0">💾 Progress</h2><p class="uz">Barcha javoblar, belgilar va AI natijalari brauzerda saqlanadi. Boshqa kompyuterga ko'chirish uchun eksport qiling.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" id="exp">⬇️ Eksport (JSON)</button><label class="btn ghost">⬆️ Import<input type="file" id="imp" accept=".json" style="display:none"></label><button class="btn ghost" id="clrai">AI keshini tozalash</button><button class="btn ghost" id="rst" style="border-color:var(--bad);color:var(--bad)">Hammasini o'chirish</button></div></div></div>`;
  if($('#oks')){ $('#oks').onclick=()=>{ Gemini.setOaiKey($('#ok').value); toast('Saqlandi ✓'); renderSettings(); };
    $('#okt').onclick=async()=>{ Gemini.setOaiKey($('#ok').value); const o=$('#oout'); o.innerHTML='<span class="spinner"></span> Tekshirilmoqda…'; try{ const t=await Gemini.ask('Bir gap bilan o\'zbekcha salom ber va nemischa "Viel Erfolg!" deb yoz.'); o.innerHTML=`<div class="note tip">✓ ChatGPT ishlayapti! (${esc(Gemini.oaiModel())})<br>${esc(t)}</div>`; }catch(e){ o.innerHTML=errMsg(e); } };
    $('#om').onchange=e=>Gemini.setOaiModel(e.target.value);
    $('#ov').onchange=e=>{ Gemini.setOaiVoice(e.target.checked); if(e.target.checked) Reader.speak('Guten Tag! Ich lerne Deutsch.'); }; }
  $('#gks').onclick=()=>{ Gemini.setKey($('#gk').value); toast('Saqlandi ✓'); };
  $('#gkt').onclick=async()=>{ Gemini.setKey($('#gk').value); const o=$('#gout'); o.innerHTML='<span class="spinner"></span> Tekshirilmoqda…'; try{ const t=await Gemini.ask('Bir gap bilan o\'zbekcha salom ber va nemischa "Viel Erfolg!" deb yoz.'); o.innerHTML=`<div class="note tip">✓ Ishlayapti! (${esc(Gemini.model())})<br>${esc(t)}</div>`; }catch(e){ o.innerHTML=errMsg(e); } };
  $('#gm').onchange=e=>Gemini.setModel(e.target.value);
  $('#gml').onclick=async()=>{ try{ const ms=await Gemini.listModels(); $('#gm').innerHTML=ms.map(m=>`<option ${m===Gemini.model()?'selected':''}>${m}</option>`).join(''); toast(ms.length+' ta model'); }catch(e){ $('#gout').innerHTML=errMsg(e); } };
  $('#jt').onchange=e=>{ try{ localStorage.setItem('b1_jt',e.target.checked?'1':'0'); }catch(err){} toast(e.target.checked?'YouTube havolalari JanaTube\'da ochiladi':'YouTube havolalari odatdagidek ochiladi'); };
  $('#full').onchange=e=>{ try{ localStorage.setItem('b1_full',e.target.checked?'1':'0'); }catch(err){} toast('Qayta yuklanmoqda…'); setTimeout(()=>location.reload(),400); };
  if($('#sysave')){ $('#sygen').onclick=()=>{ $('#syc').value=SYNC.newCode(); };
    $('#sysave').onclick=async()=>{ const c=$('#syc').value.trim(); if(c.length<12){ toast('Kod kamida 12 belgi'); return; } SYNC.setCode(c); $('#syst').textContent='Ulanmoqda…';
      try{ if(await SYNC.pull(true)){ toast('Serverdagi progress yuklandi'); setTimeout(()=>location.reload(),500); } else { await SYNC.push(); } }catch(err){ $('#syst').textContent='⚠️ '+err.message; } };
    $('#sypush').onclick=()=>SYNC.push();
    $('#sypull').onclick=async()=>{ try{ if(await SYNC.pull(true)){ toast('Yuklandi'); setTimeout(()=>location.reload(),500); } else $('#syst').textContent='Serverda hali ma\'lumot yo\'q'; }catch(err){ $('#syst').textContent='⚠️ '+err.message; } }; }
  $$('[data-th]').forEach(b=>b.onclick=()=>{ localStorage.setItem('b1_theme',b.dataset.th); applyTheme(); renderSettings(); });
  $('#rate').oninput=e=>localStorage.setItem('b1_rate',e.target.value); $('#rtest').onclick=()=>Reader.speak('Ich fahre im Sommer mit meiner Familie an die Ostsee.');
  $('#exp').onclick=async()=>{ const json=JSON.stringify({state:ST,saved:Reader.saved()}); const dl=window.claude?.use?await window.claude.use('downloads'):null;
    if(dl){ try{ await dl.save({filename:'deutsch-b1-progress.json',data:json}); toast('Saqlandi ✓'); }catch(e){ toast(e.code==='declined'?'Bekor qilindi':'Saqlab bo\'lmadi: '+(e.code||'')); } return; }
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([json],{type:'application/json'})); a.download='deutsch-b1-progress.json'; a.click(); };
  $('#imp').onchange=async e=>{ const f=e.target.files[0]; if(!f) return; try{ const d=JSON.parse(await f.text()); if(d.state){ ST=d.state; localStorage.setItem(ST_KEY,JSON.stringify(ST)); } if(d.saved) localStorage.setItem('b1_saved',JSON.stringify(d.saved)); toast('Import qilindi ✓'); setTimeout(()=>location.reload(),600);}catch(err){ toast('Fayl noto\'g\'ri'); } };
  $('#clrai').onclick=()=>{ localStorage.removeItem('b1_aicache'); toast('AI keshi tozalandi'); };
  let rstArmed=null; $('#rst').onclick=e=>{ const b=e.currentTarget;
    if(!rstArmed){ b.textContent='⚠️ Ishonchingiz komilmi? Yana bir bor bosing'; rstArmed=setTimeout(()=>{ rstArmed=null; b.textContent='Hammasini o\'chirish'; },5000); return; }
    clearTimeout(rstArmed); try{ localStorage.removeItem(ST_KEY); localStorage.removeItem('b1_saved'); }catch(err){} location.reload(); };
}

/* ---------- Takrorlash (spaced repetition) ---------- */
const DAY=864e5, INT=[0,1,2,4,8,16,32,64];
function revSync(){ Reader.saved().forEach(x=>{ const k='w:'+x.l; if(!ST.rev[k]) ST.rev[k]={f:(x.p&&'mfn'.includes(x.p)?Reader.ARTOF[x.p]+' ':'')+x.l,b:x.u,ex:x.s||'',say:x.l,box:0,due:Date.now()}; }); }
function revDue(){ revSync(); const now=Date.now(); return Object.entries(ST.rev).filter(([k,c])=>c.due<=now).sort((a,b)=>a[1].box-b[1].box||a[1].due-b[1].due); }
function renderReview(){
  markNav('takror'); const due=revDue(); const all=Object.keys(ST.rev).length; const mist=Object.keys(ST.rev).filter(k=>k[0]==='m').length;
  let i=0, shown=false;
  const draw=()=>{ const box=$('#rvc'); if(!box) return;
    if(i>=due.length){ box.innerHTML=`<div class="card" style="text-align:center"><h2 style="margin-top:0">🎉 Bugungi takrorlash tugadi</h2><p class="uz">Keyingi kartochkalar o'z vaqtida (1, 2, 4, 8… kundan keyin) qaytadi.</p></div>`; return; }
    const [k,c]=due[i]; const isW=k[0]==='w';
    box.innerHTML=`<div class="card rvcard"><div class="meta uz">${i+1} / ${due.length} · ${isW?'⭐ so\'z':'❌ xato'} · quti ${c.box}</div>
      <div class="rv-f ${isW?'de':''}">${esc(c.f)} ${c.say?`<button class="iconbtn" data-say="${esc(c.say)}">🔊</button>`:''}</div>
      ${shown?`<div class="rv-b"><div class="de" style="font-size:1.2em;font-weight:700">${esc(c.b)}</div>${c.w?`<div class="uz">Siz yozgansiz: <s>${esc(c.w)}</s></div>`:''}${c.ex?`<div class="uz" style="font-style:italic">${esc(c.ex)}</div>`:''}${c.src?`<div><a href="#${c.src.replace(/^(k\d+).*/,'$1')}-all--${c.src}">Mashqqa o'tish →</a></div>`:''}</div>
      <div class="exr-actions"><button class="btn ghost" data-g="0" style="border-color:var(--bad);color:var(--bad)">Bilmadim</button><button class="btn ghost" data-g="1">Qiyin</button><button class="btn" data-g="2">Bildim ✓</button></div>`
      :`<div class="exr-actions"><button class="btn" data-g="show">Javobni ko'rish</button></div>`}</div>`; };
  $('#main').innerHTML=`<div class="wrap" style="max-width:760px"><h1>🔁 Takrorlash</h1><p class="uz">Mashqlarda xato qilgan joylaringiz va Lug'atimga saqlagan so'zlaringiz shu yerga tushadi. "Bildim" desangiz kartochka 1 → 2 → 4 → 8… kundan keyin qaytadi, "Bilmadim" desangiz — bugun yana chiqadi.</p>
  <div class="stats"><div class="stat"><div class="v">${due.length}</div><div class="k">bugun</div></div><div class="stat"><div class="v">${mist}</div><div class="k">xato kartochkalari</div></div><div class="stat"><div class="v">${all-mist}</div><div class="k">so'z kartochkalari</div></div></div><div id="rvc"></div></div>`;
  $('#main').onclick=e=>{ const sb=e.target.closest('[data-say]'); if(sb){ Reader.speak(sb.dataset.say); return; }
    const g=e.target.dataset.g; if(g==null) return; if(g==='show'){ shown=true; const c=due[i][1]; if(c.say&&c.f.startsWith('🔊')) Reader.speak(c.say); draw(); return; }
    const c=due[i][1]; const now=Date.now();
    if(g==='0'){ c.box=0; c.due=now+10*60e3; due.push(due[i]); }
    else if(g==='1'){ c.box=Math.max(1,c.box); c.due=now+DAY; }
    else { c.box=Math.min(INT.length-1,c.box+1); c.due=now+INT[c.box]*DAY-3600e3; }
    save(); i++; shown=false; draw(); };
  draw();
  const c0=due[0]; if(c0&&c0[1].f.startsWith('🔊')) {} 
}

/* ---------- B1 imtihon mashqi ---------- */
const EXAM={
 write:[
  {id:'ex-w1',kind:'write',ref:'Schreiben Teil 1',min:20,title:'Teil 1 — do\'stingizga e-mail (~80 so\'z)',prompt:'<span class="de">Sie haben am Wochenende mit Freunden einen Ausflug gemacht. Ihr Freund Paul war nicht dabei. Schreiben Sie Paul eine E-Mail:<br>• Beschreiben Sie: Wohin sind Sie gefahren und was haben Sie gemacht?<br>• Begründen Sie: Was hat Ihnen besonders gut gefallen?<br>• Machen Sie einen Vorschlag für einen gemeinsamen Ausflug.</span><br><span class="uz">Anrede va Gruß yozing, uchala nuqtaga javob bering, ~80 so\'z.</span>',criteria:'Goethe/telc B1 Schreiben Teil 1: Erfüllung aller 3 Leitpunkte, Kohärenz (Konnektoren), Wortschatz, Strukturen; ca. 80 Wörter; informelle Anrede/Gruß.'},
  {id:'ex-w2',kind:'write',ref:'Schreiben Teil 2',min:25,title:'Teil 2 — forumda fikr bildirish (~80 so\'z)',prompt:'<span class="de">Im Online-Forum einer Zeitschrift lesen Sie zum Thema „Sollten Kinder schon in der Grundschule ein eigenes Smartphone haben?“ folgende Meinung: „Kinder brauchen ein Handy, damit die Eltern sie immer erreichen können.“ Schreiben Sie Ihre Meinung (ca. 80 Wörter).</span>',criteria:'Goethe B1 Schreiben Teil 2: klare eigene Meinung, Bezug auf die Aussage, Begründung mit Beispiel, Konnektoren (weil, deshalb, obwohl, trotzdem), ca. 80 Wörter.'},
  {id:'ex-w3',kind:'write',ref:'Schreiben Teil 3',min:15,title:'Teil 3 — rasmiy xabar (~40 so\'z)',prompt:'<span class="de">Ihre Kursleiterin, Frau Weber, hat Sie zu einem Kursfest am Freitag eingeladen. Sie können aber nicht kommen. Schreiben Sie Frau Weber: Entschuldigen Sie sich höflich und erklären Sie, warum Sie nicht kommen können (ca. 40 Wörter).</span>',criteria:'Goethe B1 Schreiben Teil 3: formelle Anrede (Sehr geehrte Frau Weber), Sie-Form, höfliche Entschuldigung, Grund, passender Schluss (Mit freundlichen Grüßen), ca. 40 Wörter.'}],
 speak:[
  {id:'ex-s1',kind:'speak',ref:'Sprechen Teil 1',min:15,title:'Teil 1 — birga reja tuzish',prompt:'<span class="de">Eine Kollegin aus Ihrem Deutschkurs zieht in eine andere Stadt. Sie und Ihr Partner möchten eine kleine Abschiedsparty organisieren. Planen Sie: Wann? Wo? Essen und Getränke? Geschenk? Wer macht was?</span><br><span class="uz">Imtihonda sherik bilan gaplashasiz. Bu yerda ikkala rolni ham o\'zingiz gapiring: taklif bering, sherikning taklifiga javob bering (Wie wäre es…, Ich schlage vor…, Das finde ich gut, aber…).</span>',hints:['Wie wäre es, wenn wir … ?','Ich schlage vor, dass …','Das ist eine gute Idee, aber …','Was hältst du von …?','Dann machen wir es so: …']},
  {id:'ex-s2',kind:'speak',ref:'Sprechen Teil 2',min:15,title:'Teil 2 — taqdimot (3–4 daqiqa)',prompt:'<span class="de">Präsentieren Sie das Thema „Online lernen – eine gute Alternative zum Unterricht im Kurs?“<br>1) Thema vorstellen 2) Ihre persönlichen Erfahrungen 3) Situation in Ihrem Heimatland 4) Vor- und Nachteile, Ihre Meinung 5) Abschluss und Dank</span>',hints:['Ich möchte heute über das Thema … sprechen.','Meine Präsentation besteht aus drei Teilen.','Ich habe selbst die Erfahrung gemacht, dass …','In Usbekistan ist es so, dass …','Ein Vorteil ist …, ein Nachteil ist aber …','Zum Schluss möchte ich sagen, … Vielen Dank fürs Zuhören.']},
  {id:'ex-s3',kind:'speak',ref:'Sprechen Teil 3',min:10,title:'Teil 3 — savollarga javob va fikr',prompt:'<span class="de">Ihr Partner hat über „Online lernen“ präsentiert. Geben Sie eine Rückmeldung (Was war interessant?) und stellen Sie eine Frage. Beantworten Sie danach diese Frage: „Würdest du lieber online oder im Kurs Deutsch lernen? Warum?“</span>',hints:['Vielen Dank für deine Präsentation. Besonders interessant fand ich …','Ich habe eine Frage: …','Ich würde lieber …, weil …']}]
};
function renderExam(){
  markNav('imtihon'); const secs=[...EXAM.speak,...EXAM.write];
  $('#main').innerHTML=`<div class="wrap"><h1>🎯 B1 imtihon mashqi</h1>
  <div class="card"><h3 style="margin-top:0">Imtihon tuzilishi (Goethe / telc B1)</h3><dl class="kv"><dt>Lesen</dt><dd>5 qism, 65 daq — boblardagi o'qish mashqlari shunga tayyorlaydi</dd><dt>Hören</dt><dd>4 qism, ~40 daq — har bobdagi "Eshitib yozing" va kitob audiolari</dd><dt>Schreiben</dt><dd>3 qism, 60 daq — e-mail, forumda fikr, rasmiy xabar</dd><dt>Sprechen</dt><dd>3 qism, ~15 daq — birga reja tuzish, taqdimot, fikr bildirish</dd></dl><p class="uz">Pastdagi topshiriqlarni haqiqiy imtihondagidek vaqtga qarab bajaring; AI B1 mezonlari bo'yicha baholaydi.</p></div>
  <h2>Sprechen</h2>${EXAM.speak.map(sectionHtml).join('')}<h2>Schreiben</h2>${EXAM.write.map(sectionHtml).join('')}</div>`;
  secs.forEach(s=>bindSection($('#main'),s));
}

/* ---------- Qurilmalar orasida sinxronlash (Supabase, faqat GitHub versiyada) ---------- */
window.SYNC=(function(){
  const URL_='https://hveicvjjqiehjxkwqobr.supabase.co/rest/v1/rpc/', KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2ZWljdmpqcWllaGp4a3dxb2JyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxNDQxNTMsImV4cCI6MjEwOTcyMDE1M30.kmUQKCtyMwI4FOhA10k0GsqkgbvOTeqd96dCz_LhfNY';
  const code=()=>{ try{ return localStorage.getItem('b1_sync_code')||''; }catch(e){ return ''; } };
  const ok=()=>!Gemini.inArtifact()&&!!code();
  const rpc=async(fn,body)=>{ const r=await fetch(URL_+fn,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify(body)}); if(!r.ok) throw new Error('Sinxron xatosi '+r.status); return r.json(); };
  let t=null, busy=false;
  async function push(){ if(!ok()||busy) return; busy=true; try{ const ts=ST._ts||Date.now(); await rpc('b1_sync_put',{p_code:code(),p_data:{state:ST,saved:Reader.saved()},p_ts:ts}); localStorage.setItem('b1_sync_ts',String(ts)); setSt('✓ Saqlandi '+new Date().toLocaleTimeString().slice(0,5)); }catch(e){ setSt('⚠️ '+e.message); } busy=false; }
  async function pull(force){ if(!ok()) return false; const r=await rpc('b1_sync_get',{p_code:code()}); if(!r||!r.data) return false;
    const local=+(localStorage.getItem('b1_sync_ts')||0); if(!force && !(r.ts>local && r.ts>(ST._ts||0))) return false;
    localStorage.setItem(ST_KEY,JSON.stringify(r.data.state||{})); if(r.data.saved) localStorage.setItem('b1_saved',JSON.stringify(r.data.saved)); localStorage.setItem('b1_sync_ts',String(r.ts)); return true; }
  function setSt(x){ const e=$('#syst'); if(e) e.textContent=x; }
  return { code, ok, push, pull, schedule(){ if(!ok()) return; clearTimeout(t); t=setTimeout(push,4000); },
    setCode(c){ localStorage.setItem('b1_sync_code',c); localStorage.removeItem('b1_sync_ts'); },
    newCode(){ const a=new Uint8Array(12); crypto.getRandomValues(a); return 'b1-'+[...a].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join(''); } };
})();

/* ---------- Raqamlarni eshitib tushunish (Zahlen hören) ---------- */
const Z1=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'];
const Z10=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
function deNum(n){ n=Math.floor(n);
  if(n<20) return Z1[n];
  if(n<100){ const e=n%10, z=Math.floor(n/10); return e? (e===1?'ein':Z1[e])+'und'+Z10[z] : Z10[z]; }
  if(n<1000){ const h=Math.floor(n/100), r=n%100; return (h===1?'ein':Z1[h])+'hundert'+(r?deNum(r):''); }
  if(n<1e6){ const t=Math.floor(n/1000), r=n%1000; return (t===1?'ein':deNum(t))+'tausend'+(r?deNum(r):''); }
  const m=Math.floor(n/1e6), r=n%1e6; return (m===1?'eine Million':deNum(m)+' Millionen')+(r?' '+deNum(r):''); }
const deYear=y=> (y>=1100&&y<2000)? deNum(Math.floor(y/100))+'hundert'+(y%100?deNum(y%100):'') : deNum(y);
const ORD={1:'ersten',3:'dritten',7:'siebten',8:'achten'};
const deOrd=n=> ORD[n]||(n<20?deNum(n)+'ten':deNum(n)+'sten');
const MONATE=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
// tez adashtiriladigan juftliklar: 13/30, 14/40 ... va 25/52 kabi
const PAIRS=[[13,30],[14,40],[15,50],[16,60],[17,70],[18,80],[19,90],[23,32],[25,52],[36,63],[47,74],[58,85],[69,96],[12,20],[2,3]];
const ZMODES={
 klein:{t:'0–100',d:'Asosiy raqamlar, ayniqsa 13/30, 25/52 kabi juftliklar',gen(){ if(Math.random()<.45){ const p=pick(PAIRS), n=pick(p); return {say:deNum(n),a:String(n),k:'int'}; } const n=rnd(0,100); return {say:deNum(n),a:String(n),k:'int'}; }},
 gross:{t:'100–9999',d:'Uch va to\'rt xonali raqamlar',gen(){ const n=Math.random()<.5?rnd(101,999):rnd(1000,9999); return {say:deNum(n),a:String(n),k:'int'}; }},
 riesig:{t:'Katta sonlar',d:'Minglar va millionlar (aholi, narx, masofa)',gen(){ const n=Math.random()<.6?rnd(10000,999999):rnd(1,30)*1e6+rnd(0,999)*1000; return {say:deNum(n),a:String(n),k:'int',fmt:'faqat raqam'}; }},
 preis:{t:'Narxlar',d:'12,99 € — „zwölf Euro neunundneunzig"',gen(){ const e=Math.random()<.7?rnd(1,99):rnd(100,1999), c=pick([0,5,10,19,25,49,50,79,90,95,99,rnd(1,99)]); return {say:(e===1?'ein':deNum(e))+' Euro'+(c?' '+deNum(c):''),a:e+','+String(c).padStart(2,'0'),k:'price',fmt:'masalan 12,99'}; }},
 uhr:{t:'Soat',d:'„fünfzehn Uhr zwölf" va „Viertel vor vier"',gen(){ const h=rnd(0,23), m=pick([0,5,10,15,20,25,30,35,40,45,50,55,rnd(1,59)]);
   const hU=x=>x===1?'ein':deNum(x);
   if(Math.random()<.5) return {say:hU(h)+' Uhr'+(m?' '+deNum(m):''),a:`${h}:${String(m).padStart(2,'0')}`,k:'time',fmt:'masalan 15:12'};
   const H=h%12||12, nx=(H%12)+1, m5=Math.min(55,Math.round(m/5)*5); let s;
   if(m5===0) s=hU(H)+' Uhr'; else if(m5===15) s='Viertel nach '+deNum(H); else if(m5===30) s='halb '+deNum(nx); else if(m5===45) s='Viertel vor '+deNum(nx);
   else if(m5===25) s='fünf vor halb '+deNum(nx); else if(m5===35) s='fünf nach halb '+deNum(nx); else if(m5<30) s=deNum(m5)+' nach '+deNum(H); else s=deNum(60-m5)+' vor '+deNum(nx);
   return {say:s,a:`${H}:${String(m5).padStart(2,'0')}`,k:'time12',fmt:'masalan 3:45 (yoki 15:45)'}; }},
 datum:{t:'Sana va yil',d:'„am dritten Mai", „neunzehnhundertachtundneunzig"',gen(){ if(Math.random()<.4){ const y=pick([rnd(1950,1999),rnd(2000,2030)]); return {say:deYear(y),a:String(y),k:'int',fmt:'yil, masalan 1998'}; } const d=rnd(1,28), mo=rnd(0,11); return {say:'am '+deOrd(d)+' '+MONATE[mo],a:`${d}.${mo+1}`,k:'date',fmt:'kun.oy, masalan 3.5'}; }},
 telefon:{t:'Telefon raqami',d:'Raqamlar juft-juft yoki bittadan aytiladi',gen(){ const pre=pick(['0176','0151','030','089','0341','0162']); const rest=Array.from({length:rnd(6,8)},()=>rnd(0,9)).join(''); const all=pre+rest;
   const one=d=>d==='2'&&Math.random()<.5?'zwo':Z1[+d];
   let say=pre.split('').map(one).join(' ')+', ';
   if(Math.random()<.5) say+=rest.split('').map(one).join(' ');
   else { const p=rest.match(/\d{1,2}/g); say+=p.map(x=>x.length===2&&x[0]!=='0'?deNum(+x):x.split('').map(one).join(' ')).join(', '); }
   return {say,a:all,k:'digits',fmt:'faqat raqamlar'}; }},
 ansage:{t:'E\'lonlar (telc Hören)',d:'Vokzal, aeroport, avtojavob — bir nechta raqam',multi:true,gen(){
   const T=[
    ()=>{ const g=rnd(1,24), h=rnd(5,22), m=rnd(0,59), v=pick([5,10,15,20,25,30]); return {say:`Achtung an Gleis ${deNum(g)}: Der ICE nach München, planmäßige Abfahrt ${deNum(h)} Uhr ${m?deNum(m):''}, hat heute circa ${deNum(v)} Minuten Verspätung.`,q:['Gleis','Soat (hh:mm)','Kechikish (daqiqa)'],a:[String(g),`${h}:${String(m).padStart(2,'0')}`,String(v)],k:['int','time','int']}; },
    ()=>{ const tel=String(rnd(100,999))+String(rnd(10,99))+String(rnd(10,99)); const h1=rnd(7,10), h2=rnd(16,19); return {say:`Sie haben die Praxis Dr. Weber erreicht. Wir sind von Montag bis Freitag von ${deNum(h1)} bis ${deNum(h2)} Uhr für Sie da. In dringenden Fällen rufen Sie bitte ${tel.split('').map(d=>Z1[+d]).join(' ')} an.`,q:['Ochiladi (soat)','Yopiladi (soat)','Telefon'],a:[String(h1),String(h2),tel],k:['int','int','digits']}; },
    ()=>{ const p1=rnd(2,9), c1=pick([49,99,79,29]), pr=rnd(10,50), f=rnd(1,3); return {say:`Liebe Kunden, heute im Angebot: Ein Kilo Äpfel für nur ${deNum(p1)} Euro ${deNum(c1)}. Alle T-Shirts sind ${deNum(pr)} Prozent reduziert. Unser Café finden Sie im ${['ersten','zweiten','dritten'][f-1]} Stock.`,q:['Olma narxi (€)','Chegirma (%)','Qavat'],a:[`${p1},${c1}`,String(pr),String(f)],k:['price','int','int']}; },
    ()=>{ const fl=String(rnd(100,999)), gate=rnd(1,40), h=rnd(6,22), m=pick([5,10,15,20,25,35,40,45,50,55]); return {say:`Letzter Aufruf für Flug L H ${fl.split('').map(d=>Z1[+d]).join(' ')} nach Wien. Bitte begeben Sie sich sofort zu Gate ${deNum(gate)}. Das Boarding endet um ${deNum(h)} Uhr ${deNum(m)}.`,q:['Reys raqami','Gate','Soat (hh:mm)'],a:[fl,String(gate),`${h}:${String(m).padStart(2,'0')}`],k:['digits','int','time']}; },
    ()=>{ const d=rnd(1,28), mo=rnd(0,11), y=rnd(1960,2005), k=rnd(2,6); return {say:`Ich bin am ${deOrd(d)} ${MONATE[mo]} ${deYear(y)} geboren und habe ${deNum(k)} Geschwister.`,q:['Kun.oy','Yil','Aka-uka/opa-singillar'],a:[`${d}.${mo+1}`,String(y),String(k)],k:['date','int','int']}; },
    ()=>{ const qm=rnd(45,120), z=rnd(2,5), mi=rnd(450,1500), nk=rnd(80,300); return {say:`Die Wohnung hat ${deNum(qm)} Quadratmeter und ${deNum(z)} Zimmer. Die Miete beträgt ${deNum(mi)} Euro plus ${deNum(nk)} Euro Nebenkosten.`,q:['m²','Xonalar','Ijara (€)','Kommunal (€)'],a:[String(qm),String(z),String(mi),String(nk)],k:['int','int','int','int']}; }
   ]; return pick(T)(); }}
};
function zMatch(g,a,k){ g=String(g).trim(); if(!g) return false;
  if(k==='int') return g.replace(/[\s.']/g,'').replace(/^0+(?=\d)/,'')===a;
  if(k==='digits') return g.replace(/\D/g,'')===a;
  if(k==='price'){ let x=g.replace(/[€\s]|euro/gi,'').replace('.',','); if(!x.includes(',')) x+=',00'; const [e,c]=x.split(','); const [ae,ac]=a.split(','); return +e===+ae && (c||'').padEnd(2,'0').slice(0,2)===ac; }
  if(k==='date'){ const m=g.match(/^(\d{1,2})\D+(\d{1,2})\D*$/); if(!m) return false; const [ad,am]=a.split('.'); return +m[1]===+ad && +m[2]===+am; }
  if(k==='time'||k==='time12'){ const m=g.match(/^(\d{1,2})(?:\D+(\d{1,2}))?\D*$/); if(!m) return false; const h=+m[1], mi=+(m[2]||0); const [ah,am]=a.split(':').map(Number);
    if(mi!==am) return false; return k==='time'? h===ah : (h%12)===(ah%12); }
  return g===a; }
function renderZahlen(){
  markNav('zahlen'); ST.num=ST.num||{}; const S=ST.num;
  let mode=(()=>{ try{ return localStorage.getItem('b1_zmode')||'klein'; }catch(e){ return 'klein'; } })(); if(!ZMODES[mode]) mode='klein';
  let rate=+(localStorage.getItem('b1_zrate')||0.9); let cur=null, tries=0, streak=0, shown=false, heard=false;
  const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'&sp=CAM%253D';
  $('#main').innerHTML=`<div class="wrap" style="max-width:860px"><h1>🔢 Raqamlarni eshitib tushunish</h1>
  <p class="uz">👉 <b>🔊 Eshitish</b> tugmasini bosing — raqam aytiladi. Birinchi bosishdan keyin har yangi raqam o'zi aytiladi.</p><p class="uz">telc va Goethe Hören'da eng ko'p ball raqamlarda yo'qotiladi: soat, narx, telefon, sana. Bu yerda ovozni eshitasiz va <b>raqam bilan</b> yozasiz. Sekin boshlang, keyin tezlikni oshiring.</p>
  <div class="ztabs">${Object.entries(ZMODES).map(([k,m])=>`<button class="pill ${k===mode?'on':''}" data-zm="${k}">${m.t}</button>`).join('')}</div>
  <div class="card zcard"><div class="zhead"><div><b id="zmt"></b><div class="uz" id="zmd" style="font-size:.9rem"></div></div>
    <div class="zstat"><span>🔥 <b id="zstreak">0</b></span><span>✓ <b id="zok">0</b>/<b id="zall">0</b></span></div></div>
    <div class="zplay"><button class="btn big" data-z="play">🔊 Eshitish</button><button class="btn ghost" data-z="slow">🐢 Sekin</button>
      <label class="uz" style="display:flex;align-items:center;gap:6px">Tezlik <select id="zrate">${[[.7,'0.7 sekin'],[.9,'0.9 normal'],[1.05,'1.05 tez'],[1.2,'1.2 imtihon+']].map(([v,l])=>`<option value="${v}" ${+v===rate?'selected':''}>${l}</option>`).join('')}</select></label></div>
    <div id="zin"></div>
    <div class="exr-actions"><button class="btn" data-z="check">Tekshirish ↵</button><button class="btn ghost" data-z="show">Javobni ko'rish</button><button class="btn ghost" data-z="next">Keyingi →</button></div>
    <div id="zfb"></div></div>
  <div class="card"><h3 style="margin-top:0">💡 Nemischa raqamlarning hiylasi</h3>
  <ul class="uz"><li><b>Birlik oldin, o'nlik keyin:</b> <span class="de">fünfundzwanzig</span> = besh-va-yigirma = <b>25</b>. Eshitganda avval birlikni yozib qo'ying, keyin o'nlikni <b>chap tomonga</b> qo'shing.</li>
  <li><b>-zehn va -zig farqi:</b> <span class="de">vierzehn</span> (14) — oxiri „-tseyn"; <span class="de">vierzig</span> (40) — oxiri „-tsix". 13/30, 16/60, 17/70 eng ko'p adashtiriladi.</li>
  <li><b>„zwo" = 2:</b> telefonda va e'lonlarda <span class="de">zwei</span> o'rniga ko'pincha <span class="de">zwo</span> deyiladi (drei bilan adashmasligi uchun).</li>
  <li><b>Yillar:</b> <span class="de">neunzehnhundertachtundneunzig</span> = 19-yuz-98 = 1998; 2000 dan keyin oddiy son: <span class="de">zweitausendvierundzwanzig</span>.</li>
  <li><b>Soat:</b> <span class="de">halb vier</span> = 3:30 (to'rtning yarmi!), <span class="de">Viertel vor vier</span> = 3:45, <span class="de">fünf vor halb vier</span> = 3:25.</li>
  <li><b>Narx:</b> <span class="de">zwölf Euro neunundneunzig</span> = 12,99 €. Nemischa vergul — kasr, nuqta — minglik: 1.250 = ming ikki yuz ellik.</li></ul></div>
  <div class="card"><h3 style="margin-top:0">📺 YouTube mashqlari</h3><p class="uz">Eng ko'p ko'rilganlari bo'yicha ochiladi. Video ko'rayotganda raqamlarni qog'ozga yozib, keyin tekshiring.</p>
  <div class="exr-actions">${[['Zahlen hören Deutsch Übung','🔢 Raqamlarni eshitish mashqi'],['Deutsch Hörverstehen Zahlen Uhrzeit Preise','🕒 Soat va narxlar'],['Telefonnummern hören Deutsch','📞 Telefon raqamlari'],['Durchsagen Bahnhof Deutsch Hören B1','🚉 Vokzal e\'lonlari (telc Hören)'],['немецкие числа на слух упражнение','🇷🇺 Ruscha: sonlarni eshitish'],['nemis tili sonlar','🇺🇿 O\'zbekcha: sonlar']].map(([q,l])=>`<a class="btn small ghost" href="${yt(q)}" target="_blank" rel="noopener">${l}</a>`).join('')}</div></div>
  <div class="card"><h3 style="margin-top:0">📊 Qaysi turda qanchalik</h3><div id="zst"></div></div></div>`;
  const statHtml=()=>Object.entries(ZMODES).map(([k,m])=>{ const s=S[k]||{ok:0,all:0}; const p=s.all?Math.round(s.ok/s.all*100):0; return `<div class="zrow"><span>${m.t}</span><div class="pbar"><i style="width:${p}%"></i></div><b>${s.all?p+'%':'—'}</b><span class="uz">${s.ok}/${s.all}</span></div>`; }).join('');
  const upd=()=>{ const m=ZMODES[mode]; $('#zmt').textContent=m.t; $('#zmd').textContent=m.d; const s=S[mode]||{ok:0,all:0}; $('#zok').textContent=s.ok; $('#zall').textContent=s.all; $('#zstreak').textContent=streak; $('#zst').innerHTML=statHtml(); };
  const say=r=>Reader.speak(cur.say,r||rate);
  const next=()=>{ cur=ZMODES[mode].gen(); tries=0; shown=false; $('#zfb').innerHTML='';
    const qs=cur.q||['Raqam']; $('#zin').innerHTML=qs.map((q,i)=>`<label class="zf"><span class="uz">${esc(q)}</span><input inputmode="text" autocomplete="off" data-i="${i}" placeholder="${esc(cur.multi?'':(cur.fmt||'raqam'))}"></label>`).join('');
    const f=$('#zin input'); if(f) f.focus(); upd(); if(heard) setTimeout(()=>say(),250); };
  const check=()=>{ const ins=$$('#zin input'); const A=Array.isArray(cur.a)?cur.a:[cur.a]; let all=true;
    ins.forEach((inp,i)=>{ const ok=zMatch(inp.value,A[i],Array.isArray(cur.k)?cur.k[i]:cur.k); inp.classList.toggle('ok',ok); inp.classList.toggle('bad',!ok&&inp.value.trim()!==''); if(!ok) all=false; });
    tries++; const s=S[mode]=S[mode]||{ok:0,all:0};
    if(all){ if(tries===1&&!shown){ s.ok++; streak++; } s.all++; save();
      $('#zfb').innerHTML=`<div class="note ok">✓ To'g'ri! <span class="de">${esc(cur.say)}</span> = <b>${esc(A.join(' · '))}</b></div>`; setTimeout(next,1400); }
    else { if(tries===1){ streak=0; } if(tries>=2&&!shown){ s.all++; save(); reveal(); } else $('#zfb').innerHTML=`<div class="note bad">Yana bir eshiting 🔊 — ${tries===1?'keyingi urinishda to\'g\'ri javob ko\'rsatiladi.':''}</div>`; }
    upd(); };
  const reveal=()=>{ shown=true; const A=Array.isArray(cur.a)?cur.a:[cur.a]; $('#zfb').innerHTML=`<div class="note">Javob: <b>${esc(A.join(' · '))}</b><br><span class="de">${esc(cur.say)}</span> <button class="iconbtn" data-z="slow">🐢</button></div>`;
    if(!cur.multi){ ST.rev['z:'+mode+':'+A[0]]={f:'🔊 Eshitib raqam bilan yozing',b:A[0],say:cur.say,src:'',box:0,due:Date.now()}; save(); } };
  $('#main').onclick=e=>{ const zm=e.target.closest('[data-zm]'); if(zm){ mode=zm.dataset.zm; try{ localStorage.setItem('b1_zmode',mode); }catch(err){} $$('[data-zm]').forEach(b=>b.classList.toggle('on',b===zm)); streak=0; next(); return; }
    const z=e.target.closest('[data-z]'); if(!z) return; const a=z.dataset.z;
    if(a==='play'||a==='slow') heard=true;
    if(a==='play') say(); else if(a==='slow') say(0.65); else if(a==='check') check(); else if(a==='next'){ if(!shown&&tries===0){ streak=0; } next(); } else if(a==='show'){ if(!shown){ const s=S[mode]=S[mode]||{ok:0,all:0}; s.all++; streak=0; save(); } reveal(); upd(); } };
  $('#main').onkeydown=e=>{ if(e.key==='Enter'&&e.target.matches('#zin input')){ e.preventDefault(); const ins=$$('#zin input'); const i=ins.indexOf(e.target); if(i<ins.length-1&&!e.target.value) return; if(i<ins.length-1&&!ins[i+1].value) ins[i+1].focus(); else check(); } };
  $('#zrate').onchange=e=>{ rate=+e.target.value; try{ localStorage.setItem('b1_zrate',rate); }catch(err){} };
  next();
}

/* ---------- 🧠 Yodlash ---------- */
function renderYodlash(){
  markNav('yodlash'); const Y=window.YODLASH||[]; ST.yod=ST.yod||{};
  let cur=(()=>{ try{ return localStorage.getItem('b1_yod')||Y[0].id; }catch(e){ return Y[0].id; } })(); if(!Y.find(l=>l.id===cur)) cur=Y[0].id;
  let view='learn', hide=false, quiz=null;
  const L=()=>Y.find(l=>l.id===cur);
  const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
  const LET='ABCDEFGHIJ';
  const pct=id=>{ const s=ST.yod[id]; return s&&s.all?Math.round(s.ok/s.all*100):null; };
  const head=()=>`<div class="ztabs">${Y.map(l=>{ const p=pct(l.id); return `<button class="pill ${l.id===cur?'on':''}" data-yl="${l.id}">${l.ico} ${esc(l.t)}${p!=null?` <small>${p}%</small>`:''}</button>`; }).join('')}</div>`;
  const learn=()=>{ const l=L(); const blocks=[]; for(let i=0;i<l.items.length;i+=10) blocks.push(l.items.slice(i,i+10));
    return `<div class="card yhero"><div class="yk">${l.ico} ${esc(l.kas)}</div><h2 style="margin:.2em 0">${esc(l.t)}</h2>
      <div class="yrhythm de" data-say="${esc(l.rhythm.replace(/[–·—]/g,','))}">🎵 ${esc(l.rhythm)} <span class="iconbtn">🔊</span></div><p class="uz">${l.rhythmUz}</p></div>
    <div class="card"><h3 style="margin-top:0">📖 Hikoya bilan eslab qolish</h3><p class="ystory">${l.story}</p></div>
    ${l.groups?`<div class="card"><h3 style="margin-top:0">🗂️ Ma'no guruhlari</h3><div class="ygroups">${l.groups.map(([g,v])=>`<div class="yg"><b>${esc(g)}</b><div class="de">${esc(v)}</div></div>`).join('')}</div></div>`:''}
    <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3 style="margin:0">🔤 Ro'yxat — 10 talik bloklar</h3><button class="btn small ghost" data-ya="hide">${hide?'Nemischani ko\'rsatish':'Nemischani yashirish (o\'zingizni tekshiring)'}</button></div>
      <p class="uz" style="font-size:.9rem">${hide?'Nemischa yashirilgan: o\'zbekchasiga qarab eslang, keyin kartani bosib tekshiring.':'Har blokni harflari bilan yodlang (A, B, C…). Gapni bossangiz — o\'qib beradi.'}</p>
      ${blocks.map((b,bi)=>`<div class="yblock"><div class="ybh">${bi+1}-blok</div>${b.map((it,i)=>`<div class="yrow ${hide?'hid':''}" data-yi="${bi*10+i}"><span class="ylet">${LET[i]}</span><div class="ymain"><div class="yde de">${esc(it[0])}</div><div class="yuz">${esc(it[1])}</div><div class="yex de" data-say="${esc(it[2].replace('___',it[3]==='—'?'':it[3]).replace(/\s+/g,' '))}">${esc(it[2].replace('___',it[3]==='—'?'':it[3]).replace(/\s+/g,' '))} 🔊</div><div class="yexu">${esc(it[7]||'')}</div></div></div>`).join('')}</div>`).join('')}
      <p class="uz yt">💡 ${l.tip}</p></div>
    <div class="exr-actions"><button class="btn big" data-ya="quiz">🎯 Testni boshlash (${l.items.length} ta)</button></div>`; };
  const startQuiz=()=>{ const l=L(); const qs=shuf(l.items.map((it,i)=>({it,i})));
    quiz={qs,k:0,ok:0,bad:[]}; view='quiz'; draw(); };
  const quizHtml=()=>{ const l=L(); const q=quiz.qs[quiz.k]; if(!q) return finishHtml(); const it=q.it;
    const opts=shuf(it.slice(3,7)); const gap=esc(it[2]).replace('___','<span class="ygap">___</span>');
    return `<div class="card yquiz"><div class="uz">${quiz.k+1} / ${quiz.qs.length} · ✓ ${quiz.ok}</div><div class="pbar"><i style="width:${quiz.k/quiz.qs.length*100}%"></i></div>
      <div class="yq de">${gap}</div><div class="yqh uz">${['wech','vd'].includes(l.id)?esc(it[0])+' — ':''}${esc(it[1])}</div>
      <div class="yopts">${opts.map(o=>`<button class="yopt" data-yo="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="yfb"></div></div>
      <div class="exr-actions"><button class="btn ghost" data-ya="learn">← Ro'yxatga qaytish</button></div>`; };
  const finishHtml=()=>{ const l=L(); const n=quiz.qs.length, p=Math.round(quiz.ok/n*100);
    return `<div class="card" style="text-align:center"><h2 style="margin-top:0">${p>=90?'🏆':p>=70?'👍':'💪'} ${quiz.ok} / ${n} (${p}%)</h2>
      <p class="uz">${p>=90?'Ajoyib! Ertaga yana bir marta takrorlang — keyin uzoq esda qoladi.':p>=70?'Yaxshi! Xatolarni ko\'rib chiqing va testni yana bir bor ishlang.':'Ro\'yxatni hikoya bilan yana bir marta o\'qing, keyin testni qayta ishlang.'}</p>
      ${quiz.bad.length?`<div class="ybad">${quiz.bad.map(it=>`<div class="wfr bad"><div class="de">${esc(it[2].replace('___',it[3]))}</div><div class="uz">${esc(it[0])} — ${esc(it[1])}</div></div>`).join('')}</div><p class="uz">Bu xatolar 🔁 Takrorlash kartochkalariga qo'shildi.</p>`:''}
      <div class="exr-actions" style="justify-content:center"><button class="btn" data-ya="quiz">🔁 Yana test</button>${quiz.bad.length?'<button class="btn ghost" data-ya="badquiz">Faqat xatolar</button>':''}<button class="btn ghost" data-ya="learn">Ro'yxat</button></div></div>`; };
  const draw=()=>{ $('#ybody').innerHTML=view==='quiz'?quizHtml():learn(); $('#yhead').innerHTML=head(); };
  $('#main').innerHTML=`<div class="wrap" style="max-width:900px"><h1>🧠 Yodlash</h1><p class="uz">B1 uchun eng ko'p kerak bo'ladigan ro'yxatlar: avval <b>ritm</b>ni ovoz chiqarib ayting, keyin <b>hikoya</b>ni o'qing, ro'yxatni <b>10 talik bloklar</b> bilan yodlang va <b>test</b> ishlang. Xatolar Takrorlash kartochkalariga tushadi.</p><div id="yhead"></div><div id="ybody"></div></div>`;
  $('#main').onclick=e=>{
    const sy=e.target.closest('[data-say]'); if(sy&&!e.target.closest('.yrow.hid:not(.open)')){ Reader.speak(sy.dataset.say); }
    const yl=e.target.closest('[data-yl]'); if(yl){ cur=yl.dataset.yl; try{ localStorage.setItem('b1_yod',cur); }catch(err){} view='learn'; draw(); return; }
    const row=e.target.closest('.yrow.hid'); if(row){ row.classList.toggle('open'); return; }
    const ya=e.target.closest('[data-ya]'); if(ya){ const a=ya.dataset.ya;
      if(a==='hide'){ hide=!hide; draw(); } else if(a==='quiz') startQuiz(); else if(a==='learn'){ view='learn'; draw(); }
      else if(a==='badquiz'){ quiz={qs:shuf(quiz.bad.map(it=>({it}))),k:0,ok:0,bad:[]}; draw(); }
      return; }
    const yo=e.target.closest('[data-yo]'); if(yo&&quiz&&!yo.disabled){ const it=quiz.qs[quiz.k].it; const ok=yo.dataset.yo===it[3];
      $$('.yopt').forEach(b=>{ b.disabled=true; if(b.dataset.yo===it[3]) b.classList.add('ok'); }); if(!ok) yo.classList.add('bad');
      const s=ST.yod[cur]=ST.yod[cur]||{ok:0,all:0}; s.all++; if(ok){ s.ok++; quiz.ok++; } else { quiz.bad.push(it); ST.rev['y:'+cur+':'+it[0]]={f:it[2]+'  ('+it[1]+')',b:it[3]+'  →  '+it[2].replace('___',it[3]),src:'',box:0,due:Date.now()}; }
      save(); const full=it[2].replace('___',it[3]==='—'?'':it[3]).replace(/\s+/g,' ');
      $('#yfb').innerHTML=`<div class="note ${ok?'ok':'bad'}">${ok?'✓ To\'g\'ri!':'✗ To\'g\'risi: <b>'+esc(it[3])+'</b>'}<br><span class="de">${esc(full)}</span><br><span class="uz">${esc(it[7]||'')}</span></div>`;
      Reader.speak(full); setTimeout(()=>{ quiz.k++; draw(); }, ok?1300:2600); }
  };
  draw();
}

/* ---------- Router ---------- */
function route(){
  Reader.closePop(); if(window.speechSynthesis) speechSynthesis.cancel(); $('#main').onclick=null; $('#main').onkeydown=null;
  if($('#side').classList.contains('open')) setMenu(false,true);
  // Marshrutlar faqat oddiy #nom: #home, #plan, #k3, #k3-grammar, #k3-all--k3-s2, #tables, #words, #pages, #sozlamalar
  $('#main').classList.remove('hue'); $('#main').style.removeProperty('--hue');
  { const hh=location.hash.replace(/^#\/?/,''); document.body.classList.toggle('side-closed', !!hh && hh!=='home'); }
  const h=location.hash.replace(/^#\/?/,'');
  let s=null; const km=h.match(/^k(\d+)(?:-(all|grammar|read|write|speak|words|pages))?(?:--([\w-]+))?$/);
  if(km){ renderChapter(+km[1],km[2]); s=km[3]||null; }
  else if(h==='plan') renderPlan();
  else if(h==='tables') renderTables();
  else if(h==='words') renderWords();
  else if(h==='pages') renderPages();
  else if(h==='sozlamalar') renderSettings();
  else if(h==='takror') renderReview();
  else if(h==='zahlen') renderZahlen();
  else if(h==='yodlash') renderYodlash();
  else if(h==='imtihon') renderExam();
  else renderHome();
  if(s){ setTimeout(()=>{ const el=document.getElementById(s); if(el){ el.scrollIntoView({block:'start'}); el.style.outline='3px solid var(--warn)'; setTimeout(()=>el.style.outline='',1800);} },60); }
  else window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const pg=e.target.closest('[data-page]'); if(pg){ const [b,p]=pg.dataset.page.split(':'); lightbox(b,+p); return; }
  const j=e.target.closest('[data-jump]'); if(j){ e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView({behavior:'smooth'}); return; }
  const cb=e.target.closest('input[data-done]'); if(cb){ markDone(cb.dataset.done,cb.checked); }
});
window.addEventListener('hashchange',route);
// Artifact imkoniyatlari kech keladi: diktovka tayyor bo'lganda tugmalarni ko'rsatamiz
window.addEventListener('b1-dict',()=>{ $$('.rec [data-act="dict"]').forEach(b=>{ b.hidden=false; const st=b.parentElement.querySelector('.recst'); if(st) st.textContent='Tugmani bosing va nemischa gapiring — aytganlaringiz pastga yoziladi.'; }); });
window.addEventListener('b1-ai',()=>{ if(location.hash==='#sozlamalar'||location.hash===''||location.hash==='#home') route(); });
renderNav(); route();
if(SYNC.ok()) SYNC.pull(false).then(ch=>{ if(ch){ toast('Boshqa qurilmadagi progress yuklandi'); setTimeout(()=>location.reload(),700); } }).catch(()=>{});
function setMenu(on,instant){ const sd=$('#side'); if(instant){ sd.classList.add('noanim'); requestAnimationFrame(()=>requestAnimationFrame(()=>sd.classList.remove('noanim'))); }
  sd.classList.toggle('open',on); document.body.classList.toggle('menu-open',on); }
(()=>{ const b=document.createElement('button'); b.className='dmenu'; b.innerHTML='☰ Menyu'; b.onclick=()=>setMenu(!$('#side').classList.contains('open')); document.body.appendChild(b); })();
(()=>{ const sc=document.createElement('div'); sc.className='scrim'; sc.onclick=()=>setMenu(false); document.body.appendChild(sc); })();
$('#menuBtn').onclick=()=>setMenu(!$('#side').classList.contains('open'));
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&$('#side').classList.contains('open')) setMenu(false); });
window.APP={ST,save,lightbox,toast,feedbackHtml,errMsg};
})();
