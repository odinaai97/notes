/* ===== Deutsch B1 — asosiy ilova ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CH=window.CHAPTERS||{};
const NUMS=Object.keys(CH).map(Number).sort((a,b)=>a-b);

/* ---------- Holat (localStorage) ---------- */
const ST_KEY='b1_state';
let ST; try{ ST=JSON.parse(localStorage.getItem(ST_KEY)||'{}'); }catch(e){ ST={}; }
ST.done=ST.done||{}; ST.ans=ST.ans||{}; ST.ai=ST.ai||{}; ST.days=ST.days||{};
let saveT; function save(){ clearTimeout(saveT); saveT=setTimeout(()=>{ try{ localStorage.setItem(ST_KEY,JSON.stringify(ST)); }catch(e){ toast('Xotira to\'ldi — eski AI natijalarini sozlamalardan tozalang'); } },150); }
function toast(t){ const d=document.createElement('div'); d.className='toast'; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),2600); }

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
  <div class="grp">Netzwerk neu B1 — boblar</div>`;
  NUMS.forEach(n=>{ const c=CH[n]; h+=`<a href="#k${n}" data-r="k${n}" class="hue" style="--hue:${HUE(n)}"><span class="num">${n}</span><span>${esc(c.title)}</span><span class="pbar"><i style="width:${chProgress(n)}%"></i></span></a>`; });
  h+=`<div class="grp">Ma'lumotnoma</div><a href="#tables" data-r="tables">📊 Grammatika jadvallari</a><a href="#words" data-r="words">⭐ Lug'atim</a><a href="#pages" data-r="pages">📖 Kitob sahifalari</a><a href="#sozlamalar" data-r="settings">⚙️ Sozlamalar</a></nav>`;
  $('#side').innerHTML=h;
}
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
    ex.items.forEach((it,i)=>{ const q= ex.t==='order'? `<span class="de" style="color:var(--muted)">${esc(it.w)}</span>` : ex.t==='trans'? `<span class="uz" style="font-size:1em">${esc(it.uz)}</span>` : `<span>${esc(it.q)}</span>`;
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
  if(ex.t==='mc'){ $$('.mc-opt',box).forEach(l=>{ l.onclick=()=>{ const it=ex.items[+l.dataset.i]; $$(`.mc-opt[data-i="${l.dataset.i}"]`,box).forEach(x=>x.classList.remove('ok','bad')); l.classList.add(+l.dataset.j===it.a?'ok':'bad'); if(+l.dataset.j!==it.a) $(`.mc-opt[data-i="${l.dataset.i}"][data-j="${it.a}"]`,box).classList.add('ok'); l.closest('.exr-q').querySelector('.sol').style.display='block'; }; }); }
  const check=()=>{ let ok=0,tot=0;
    $$('input,select',box).forEach(inp=>{ tot++; const v=inp.value; let good=false;
      if(inp.tagName==='SELECT') good=v===inp.dataset.a;
      else { const alts=inp.dataset.a.split(inp.dataset.mode?'||':'|'); good=alts.some(a=>norm(a)===norm(v)); }
      inp.classList.toggle('ok',good); inp.classList.toggle('bad',!good&&v!==''); if(good) ok++; });
    $('.score',box).textContent= tot? `${ok} / ${tot} to'g'ri ${ok===tot?'🎉':''}`:'';
    if(tot&&ok===tot){ markDone(id.replace(/#.*/,''),true); }
  };
  box.addEventListener('click',async e=>{ const a=e.target.dataset.act; if(!a) return;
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
  $('#main').innerHTML=`<div class="wrap">${h}<div class="split"><div class="lesson">${body}</div><aside class="bookpane"></aside></div></div>`;
  secs.forEach(s=>bindSection($('#main'),s));
  setupBookPane(c);
}
function setupBookPane(c){
  const pane=$('.bookpane'); if(!pane) return; let cur=['kb',c.kb[0]];
  const draw=()=>{ pane.innerHTML=`<div class="bp-head"><b>${BOOKS[cur[0]].name}</b> ${cur[1]}-bet<span class="sp"></span><button class="iconbtn" data-a="p">◀</button><button class="iconbtn" data-a="n">▶</button><button class="iconbtn" data-a="z" title="Kattalashtirish">⤢</button></div><div class="bp-img"><img src="${pimg(cur[0],cur[1])}" alt=""></div>`; };
  draw();
  pane.addEventListener('click',e=>{ const a=e.target.dataset.a; const L=pagesOf(cur[0]); const i=L.indexOf(cur[1]); if(a==='p'&&i>0){cur[1]=L[i-1];draw();} else if(a==='n'&&i>=0&&i<L.length-1){cur[1]=L[i+1];draw();} else if(a==='z'||e.target.tagName==='IMG') lightbox(cur[0],cur[1]); });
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
  const c=CH[n]; const ws=c.words||[];
  let h=`<div class="card"><h2 style="margin-top:0">🔤 Lernwortschatz — ${ws.length} ta so'z</h2><p class="uz">Übungsbuch oxiridagi so'zlar ro'yxati. Kartani bossangiz — talaffuzini eshitasiz. Pastda har bir so'z bilan gap tuzing va AI ga tekshirtiring.</p>
  <div class="exr-actions" style="margin-bottom:10px"><button class="btn small ghost" data-act="hideuz">O'zbekchasini yashirish / ko'rsatish</button><button class="btn small ghost" data-act="shuffle">Aralashtirish</button></div>
  <div class="words">${ws.map(([de,uz],i)=>{ const g=(de.match(/^(der|die|das)\s/)||[])[1]; const cls={der:'m',die:'f',das:'n'}[g]||''; return `<div class="wcard ${cls} ${ST.ans['w'+n+'#'+i]&&ST.ai['ws'+n]&&ST.ai['ws'+n][i]&&ST.ai['ws'+n][i].ok?'done':''}" data-i="${i}"><div class="wd">${esc(de)}</div><div class="wu">${esc(uz)}</div></div>`; }).join('')}</div></div>
  <div class="card"><h2 style="margin-top:0">✍️ Har bir so'z bilan gap tuzing</h2><p class="uz">Gapni yozing → "Tekshirish" ni bosing. AI 10 tadan to'plab tekshiradi (bepul limitni tejash uchun). Natijalar saqlanib qoladi.</p>
  <div class="exr-actions"><button class="btn" data-act="checkall">🤖 Yozilganlarni tekshirish</button><span class="score"></span></div><div id="wsl">${ws.map(([de,uz],i)=>{ const r=(ST.ai['ws'+n]||{})[i]; return `<div class="wsent" data-i="${i}"><div><div class="wd">${esc(de)}</div><div class="uz">${esc(uz)}</div></div><input data-ws="${i}" value="${esc(ST.ans['w'+n+'#'+i]||'')}" placeholder="Gap tuzing…"><div class="fb">${r?wsFb(r):''}</div></div>`; }).join('')}</div></div>`;
  return h;
}
function wsFb(r){ return `<span style="color:${r.ok?'var(--ok)':'var(--bad)'};font-weight:700">${r.ok?'✓':'✗'} ${r.score!=null?r.score+'/10':''}</span> ${r.ok&&r.corrected?'':`<span class="de">${esc(r.corrected||'')}</span>`} <span class="uz">${esc(r.why||'')}</span>`; }
function bindWordsTab(n){
  const c=CH[n]; const root=$('#main');
  $$('.wcard',root).forEach(el=>el.onclick=()=>{ const de=c.words[+el.dataset.i][0].replace(/\(.*?\)/g,'').split(',')[0].replace(/\|/g,''); Reader.speak(de); });
  $$('input[data-ws]',root).forEach(inp=>inp.addEventListener('input',()=>{ ST.ans['w'+n+'#'+inp.dataset.ws]=inp.value; save(); }));
  root.addEventListener('click',async e=>{ const a=e.target.dataset.act;
    if(a==='hideuz') $$('.wcard .wu',root).forEach(x=>x.style.visibility=x.style.visibility==='hidden'?'visible':'hidden');
    if(a==='shuffle'){ const g=$('.words',root); [...g.children].sort(()=>Math.random()-.5).forEach(x=>g.appendChild(x)); }
    if(a==='checkall'){ const res=ST.ai['ws'+n]=ST.ai['ws'+n]||{}; const todo=$$('input[data-ws]',root).filter(i=>i.value.trim()&&(!res[i.dataset.ws]||res[i.dataset.ws]._s!==i.value));
      const sc=$('.score',e.target.parentElement); if(!todo.length){ sc.textContent='Yangi gap yo\'q.'; return; }
      e.target.disabled=true;
      try{ for(let k=0;k<todo.length;k+=10){ const part=todo.slice(k,k+10); sc.innerHTML=`<span class="spinner"></span> ${k+part.length}/${todo.length} tekshirilmoqda…`;
          const r=await Gemini.evalSentencesBatch(part.map(i=>({word:c.words[+i.dataset.ws][0],uz:c.words[+i.dataset.ws][1],sentence:i.value})),c.title);
          const arr=Array.isArray(r)?r:(r.items||r.results||[]);
          part.forEach((inp,j)=>{ const x=arr[j]; if(!x) return; x._s=inp.value; res[inp.dataset.ws]=x; inp.closest('.wsent').querySelector('.fb').innerHTML=wsFb(x); });
          save(); }
        const vals=Object.values(res); sc.textContent=`Tayyor ✓ — o'rtacha ${ (vals.reduce((a,b)=>a+(+b.score||0),0)/vals.length).toFixed(1)}/10`; markDone('k'+n+'-words',true);
      }catch(err){ sc.innerHTML=''; e.target.insertAdjacentHTML('afterend',errMsg(err)); }
      e.target.disabled=false; }
  });
}

/* ---------- Kunlik reja ---------- */
const PLAN=window.PLAN||[];
function dayDone(d){ return d.items.every((it,i)=>ST.days[d.n+'#'+i]); }
function todayIdx(){ const start=localStorage.getItem('b1_start'); const firstOpen=PLAN.findIndex(d=>!dayDone(d)); return firstOpen<0?PLAN.length-1:firstOpen; }
function itemLink(it){
  if(it.sec){ const n=+it.sec.match(/^k(\d+)/)[1]; return `#k${n}-all--${it.sec}`; }
  if(it.k) return `#k${it.k}-${it.tab||'all'}`;
  return it.href||'';
}
function dayHtml(d,full){
  const today=todayIdx()===PLAN.indexOf(d); const tot=d.items.reduce((a,b)=>a+(b.min||0),0);
  let h=`<div class="day ${today?'today':''} ${dayDone(d)?'complete':''}" id="day${d.n}"><h4><span class="num" style="display:inline-grid;place-items:center;min-width:30px;height:30px;border-radius:9px;background:var(--accent-bg);color:var(--accent)">${d.n}</span> ${esc(d.title)}</h4><div class="meta">${today?'👉 <b>Bugun</b> · ':''}~${Math.round(tot/60*10)/10} soat ${d.ch?'· '+d.ch+'-bob':''}</div><ul>`;
  d.items.forEach((it,i)=>{ const l=itemLink(it); h+=`<li><input type="checkbox" data-day="${d.n}#${i}" ${ST.days[d.n+'#'+i]?'checked':''}><span>${l?`<a href="${l}">${esc(it.t)}</a>`:esc(it.t)}</span><span class="t">${it.min?it.min+' daq':''}</span></li>`; });
  h+='</ul>';
  (d.videos||[]).forEach(v=>{ h+=`<a class="vid" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><span class="vplay" aria-hidden="true">▶</span><div><div class="vt">🗣️ Shadowing: ${esc(v.t)}</div><div class="vd">${esc(v.c||'')} ${v.d?'· '+v.d:''}</div></div></a>`; });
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
  let h=`<div class="wrap"><div class="card welcome"><h1>Salom! Nemis tili B1</h1><p>Bu sayt <b>Netzwerk neu B1</b> (Kursbuch + Übungsbuch) va <b>B Grammatik</b> kitoblari asosida tuzilgan shaxsiy o'quv kursingiz. Har bir bob: kitob vazifalari tushuntirishi → grammatika (o'zbekcha, jadvallar bilan) → B Grammatik mashqlari → o'qish matnlari (so'zni bosing — tarjima va kelishik tahlili) → yozish va gapirish (Gemini AI baholaydi) → so'zlar bilan gap tuzish.</p>
  ${Gemini.ready()||Gemini.inArtifact()?'':'<div class="note warn">⚠️ Yozish, gapirish va gap tuzishni AI baholashi uchun <a href="#sozlamalar">Sozlamalar</a>da ChatGPT yoki bepul Gemini kalitini kiriting.</div>'}</div>
  <div class="stats"><div class="stat"><div class="v">${ti+1} / ${PLAN.length}</div><div class="k">bugungi kun / jami kun</div></div><div class="stat"><div class="v">${doneSec} / ${allSec}</div><div class="k">bajarilgan bo'limlar</div></div><div class="stat"><div class="v">${Reader.saved().length}</div><div class="k">lug'atimdagi so'zlar</div></div><div class="stat"><div class="v">3–4 soat</div><div class="k">kunlik dars (shundan 1 soat shadowing)</div></div></div>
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
  <div class="card"><h2 style="margin-top:0">💾 Progress</h2><p class="uz">Barcha javoblar, belgilar va AI natijalari brauzerda saqlanadi. Boshqa kompyuterga ko'chirish uchun eksport qiling.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" id="exp">⬇️ Eksport (JSON)</button><label class="btn ghost">⬆️ Import<input type="file" id="imp" accept=".json" style="display:none"></label><button class="btn ghost" id="clrai">AI keshini tozalash</button><button class="btn ghost" id="rst" style="border-color:var(--bad);color:var(--bad)">Hammasini o'chirish</button></div></div></div>`;
  if($('#oks')){ $('#oks').onclick=()=>{ Gemini.setOaiKey($('#ok').value); toast('Saqlandi ✓'); renderSettings(); };
    $('#okt').onclick=async()=>{ Gemini.setOaiKey($('#ok').value); const o=$('#oout'); o.innerHTML='<span class="spinner"></span> Tekshirilmoqda…'; try{ const t=await Gemini.ask('Bir gap bilan o\'zbekcha salom ber va nemischa "Viel Erfolg!" deb yoz.'); o.innerHTML=`<div class="note tip">✓ ChatGPT ishlayapti! (${esc(Gemini.oaiModel())})<br>${esc(t)}</div>`; }catch(e){ o.innerHTML=errMsg(e); } };
    $('#om').onchange=e=>Gemini.setOaiModel(e.target.value);
    $('#ov').onchange=e=>{ Gemini.setOaiVoice(e.target.checked); if(e.target.checked) Reader.speak('Guten Tag! Ich lerne Deutsch.'); }; }
  $('#gks').onclick=()=>{ Gemini.setKey($('#gk').value); toast('Saqlandi ✓'); };
  $('#gkt').onclick=async()=>{ Gemini.setKey($('#gk').value); const o=$('#gout'); o.innerHTML='<span class="spinner"></span> Tekshirilmoqda…'; try{ const t=await Gemini.ask('Bir gap bilan o\'zbekcha salom ber va nemischa "Viel Erfolg!" deb yoz.'); o.innerHTML=`<div class="note tip">✓ Ishlayapti! (${esc(Gemini.model())})<br>${esc(t)}</div>`; }catch(e){ o.innerHTML=errMsg(e); } };
  $('#gm').onchange=e=>Gemini.setModel(e.target.value);
  $('#gml').onclick=async()=>{ try{ const ms=await Gemini.listModels(); $('#gm').innerHTML=ms.map(m=>`<option ${m===Gemini.model()?'selected':''}>${m}</option>`).join(''); toast(ms.length+' ta model'); }catch(e){ $('#gout').innerHTML=errMsg(e); } };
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

/* ---------- Router ---------- */
function route(){
  Reader.closePop(); if(window.speechSynthesis) speechSynthesis.cancel();
  if($('#side').classList.contains('open')) setMenu(false,true);
  // Marshrutlar faqat oddiy #nom: #home, #plan, #k3, #k3-grammar, #k3-all--k3-s2, #tables, #words, #pages, #sozlamalar
  $('#main').classList.remove('hue'); $('#main').style.removeProperty('--hue');
  const h=location.hash.replace(/^#\/?/,'');
  let s=null; const km=h.match(/^k(\d+)(?:-(all|grammar|read|write|speak|words|pages))?(?:--([\w-]+))?$/);
  if(km){ renderChapter(+km[1],km[2]); s=km[3]||null; }
  else if(h==='plan') renderPlan();
  else if(h==='tables') renderTables();
  else if(h==='words') renderWords();
  else if(h==='pages') renderPages();
  else if(h==='sozlamalar') renderSettings();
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
function setMenu(on,instant){ const sd=$('#side'); if(instant){ sd.classList.add('noanim'); requestAnimationFrame(()=>requestAnimationFrame(()=>sd.classList.remove('noanim'))); }
  sd.classList.toggle('open',on); document.body.classList.toggle('menu-open',on); }
(()=>{ const sc=document.createElement('div'); sc.className='scrim'; sc.onclick=()=>setMenu(false); document.body.appendChild(sc); })();
$('#menuBtn').onclick=()=>setMenu(!$('#side').classList.contains('open'));
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&$('#side').classList.contains('open')) setMenu(false); });
window.APP={ST,save,lightbox,toast,feedbackHtml,errMsg};
})();
