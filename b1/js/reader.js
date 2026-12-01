/* Matnni bosiladigan so'zlarga bo'lish, lug'at, artikl/kelishik tahlili. */
(function(){
/* ---------- LUG'AT ---------- */
// Format (har qator): lemma|o'zbekcha|turkum|shakllar (vergul bilan)|qo'shimcha izoh
// turkum: m f n pl (ot va jinsi), v (fe'l), adj, adv, prep, konj, pron, art, num, part, phr, int
const D = {}; const FORMS = {};
const POSN = {m:'ot (maskulin)',f:'ot (feminin)',n:'ot (neutrum)',pl:'ot (faqat ko\'plik)',v:'fe\'l',adj:'sifat',adv:'ravish',prep:'predlog',konj:'bog\'lovchi',pron:'olmosh',art:'artikl',num:'son',part:'yuklama',phr:'ibora',int:'undov'};
const ARTOF = {m:'der',f:'die',n:'das',pl:'die'};
function addLines(src){
  src.split('\n').forEach(line=>{
    line=line.trim(); if(!line||line.startsWith('//')) return;
    const [lemma,uz,pos='',forms='',info=''] = line.split('|').map(s=>s.trim());
    if(!lemma) return;
    const e={l:lemma,u:uz,p:pos,f:forms,i:info};
    const k=lemma.toLowerCase();
    if(!D[k] || (D[k].p===pos)) D[k]=e; else { // gomonim — ikkinchisini ham saqlaymiz
      if(!D[k].alt) D[k].alt=[]; D[k].alt.push(e);
    }
    if(forms) forms.split(',').map(s=>s.trim()).filter(Boolean).forEach(fm=>{
      const fk=fm.toLowerCase(); if(!FORMS[fk]) FORMS[fk]=[]; FORMS[fk].push({e,pl:['m','f','n'].includes(pos)});
    });
  });
}
(window.DICT_SRC||[]).forEach(addLines);
window.addDict=addLines;

const UML = s=>s.replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/äu/g,'au');
const SEP = ['zurück','vorbei','weiter','zusammen','kennen','fertig','statt','teil','fest','fern','nach','hin','her','los','weg','vor','mit','ein','aus','auf','an','ab','zu','um','durch','über','unter','wieder','dabei','dazu','heraus','herein','hinaus','herunter','hinein'];

function lookupExact(w){
  const k=w.toLowerCase();
  if(D[k]) return {e:D[k],how:'exact'};
  if(FORMS[k]) return {e:FORMS[k][0].e,how:'form',pl:FORMS[k][0].pl,all:FORMS[k]};
  return null;
}
function lookup(w){
  if(!w) return null;
  let r=lookupExact(w); if(r) return r;
  const lw=w.toLowerCase(), cap=/^[A-ZÄÖÜ]/.test(w);
  const cands=[];
  // ot: ko'plik / kelishik qo'shimchalari
  if(cap){ for(const suf of ['nen','ern','en','es','er','n','e','s']) if(lw.endsWith(suf)&&lw.length-suf.length>2){ const b=lw.slice(0,-suf.length); cands.push([b,'pl']); cands.push([UML(b),'pl']); } }
  // fe'l: ge...t / ge...en, zu-infinitiv, ajraladigan old qo'shimchalar
  let m;
  if((m=lw.match(/^(.*?)ge(.+?)(t|et|en)$/))){ cands.push([m[1]+m[2]+'en','pp']); cands.push([m[1]+m[2]+'n','pp']); }
  if((m=lw.match(/^(.+?)zu(.+)$/)) && SEP.includes(m[1])) cands.push([m[1]+m[2],'zu']);
  { cands.push([lw+'en','v']); cands.push([lw+'n','v']); }
  for(const suf of ['test','tet','ten','te','est','st','et','t','e','en','n','end']) if(lw.endsWith(suf)&&lw.length-suf.length>1){
    const b=lw.slice(0,-suf.length); cands.push([b+'en','v']); cands.push([b+'n','v']); cands.push([UML(b)+'en','v']);
  }
  // ajraladigan fe'l Nebensatzda: ansieht → an + sieht (sehen)
  if(!cap||true){ for(const p of SEP){ if(lw.startsWith(p) && lw.length>p.length+2){ const rest=lw.slice(p.length); const x=lookupExact(rest)||(()=>{for(const suf of ['t','st','e','en','te','ten'])if(rest.endsWith(suf)){const y=lookupExact(rest.slice(0,-suf.length)+'en')||lookupExact(rest.slice(0,-suf.length)+'n');if(y)return y;}return null;})(); if(x && x.e.p==='v'){ const full=lookupExact(p+x.e.l.toLowerCase()); if(full) return {e:full.e,how:'guess'}; return {e:{l:p+x.e.l.toLowerCase(),u:`${p}- + ${x.e.l} (${x.e.u})`,p:'v',f:'',i:"Ajraladigan fe'l (trennbares Verb) — Nebensatzda yoki infinitivda qo'shilib yoziladi."},how:'guess'}; } } } }
  // sifat: qo'shimcha, qiyosiy, orttirma daraja
  for(const suf of ['sten','ster','stes','stem','ste','esten','erem','eren','erer','eres','ere','er','em','en','es','e']) if(lw.endsWith(suf)&&lw.length-suf.length>2){ const b=lw.slice(0,-suf.length); cands.push([b,'adj']); cands.push([UML(b),'adj']); }
  for(const [c,how] of cands){ const x=lookupExact(c); if(x && (how!=='pl' || ['m','f','n'].includes(x.e.p)) && (how!=='adj'||['adj','adv'].includes(x.e.p)) && (how!=='v'&&how!=='pp'&&how!=='zu'||x.e.p==='v')) return {e:x.e,how:'guess',pl:how==='pl'}; }
  // qo'shma ot: oxirgi qismini qidiramiz (Urlaubsziel → Ziel)
  if(cap && lw.length>6){ for(let i=3;i<lw.length-2;i++){ const tail=lw.slice(i); const x=lookupExact(tail)||(()=>{for(const suf of ['en','n','e','s','er'])if(tail.endsWith(suf)){const y=lookupExact(tail.slice(0,-suf.length)); if(y&&['m','f','n'].includes(y.e.p)) return y;}return null;})(); if(x&&['m','f','n','pl'].includes(x.e.p)){ const head=lookupExact(lw.slice(0,i))||lookupExact(lw.slice(0,i).replace(/s$/,'')); return {e:x.e,how:'compound',head:head&&head.e,headStr:w.slice(0,i)}; } } }
  return null;
}
function nounGender(w){
  const r=lookup(w); if(!r) return null;
  const e=r.e; if(!['m','f','n','pl'].includes(e.p)) return null;
  if(e.p==='pl') return 'p';
  if(r.pl || r.how==='form' && r.pl) {
    // birlik va ko'plik bir xil bo'lishi mumkin (der Lehrer — die Lehrer)
    if(w.toLowerCase()===e.l.toLowerCase()) return e.p;
    // Genitiv birlik: Zug → Zuges, Jahr → Jahres (ko'plik emas)
    const lw=w.toLowerCase(), ll=e.l.toLowerCase();
    if(['m','n'].includes(e.p) && (lw===ll+'s'||lw===ll+'es') && !(e.f||'').toLowerCase().split(',').includes(lw)) return e.p;
    return 'p';
  }
  return e.p;
}

/* ---------- GRAMMATIKA MA'LUMOTLARI ---------- */
const P_AKK=['durch','für','gegen','ohne','um','bis','entlang'];
const P_DAT=['aus','bei','mit','nach','seit','von','zu','gegenüber','ab','außer'];
const P_WEC=['an','auf','hinter','in','neben','über','unter','vor','zwischen'];
const P_GEN=['wegen','trotz','während','statt','anstatt','innerhalb','außerhalb'];
const CONTR={im:['in','dem'],am:['an','dem'],zum:['zu','dem'],zur:['zu','der'],beim:['bei','dem'],vom:['von','dem'],ins:['in','das'],ans:['an','das'],aufs:['auf','das'],übers:['über','das'],unterm:['unter','dem'],hinterm:['hinter','dem']};
const DAT_VERBS=['helfen','gefallen','gehören','danken','gratulieren','schmecken','passen','antworten','fehlen','glauben','folgen','raten','zuhören','wehtun','stehen','begegnen','vertrauen','zustimmen','widersprechen','leidtun','gelingen','zusehen','zuschauen','gut tun','guttun','geben','schenken','zeigen','erklären','sagen','schreiben','bringen','empfehlen','erzählen','leihen','schicken','wünschen','mitteilen','anbieten','verbieten','erlauben'];
const NS_KONJ={weil:'chunki',dass:'-ki, ekanligi',obwohl:'garchi … bo\'lsa ham',wenn:'agar / -ganda (takroriy)',als:'-ganda (o\'tmishda bir marta)',ob:'-mi, yo\'qmi',damit:'… uchun (maqsad)',bevor:'… dan oldin',nachdem:'… dan keyin',während:'… paytida',bis:'… gacha',seit:'… dan beri',seitdem:'… dan beri',da:'chunki (ma\'lum sabab)',sodass:'shunday qilib, natijada',falls:'agar (ehtimol)',indem:'… qilib (usul)',sobald:'… bilanoq'};
const ART={
 der:[['N','m'],['D','f'],['G','f'],['G','p']], die:[['N','f'],['A','f'],['N','p'],['A','p']], das:[['N','n'],['A','n']],
 den:[['A','m'],['D','p']], dem:[['D','m'],['D','n']], des:[['G','m'],['G','n']]
};
const EIN_END={'':[['N','m'],['N','n'],['A','n']],'e':[['N','f'],['A','f'],['N','p'],['A','p']],'en':[['A','m'],['D','p']],'em':[['D','m'],['D','n']],'er':[['D','f'],['G','f'],['G','p']],'es':[['G','m'],['G','n']]};
const DER_END={'er':[['N','m'],['D','f'],['G','f'],['G','p']],'e':[['N','f'],['A','f'],['N','p'],['A','p']],'es':[['N','n'],['A','n'],['G','m'],['G','n']],'en':[['A','m'],['D','p']],'em':[['D','m'],['D','n']]};
const EIN_STEMS={ein:'noaniq artikl',kein:'inkor artikli (hech qanday)',mein:'egalik: mening',dein:'egalik: sening',sein:'egalik: uning (er/es)',ihr:'egalik: uning (sie) / ularning',unser:'egalik: bizning',euer:'egalik: sizlarning',eur:'egalik: sizlarning',Ihr:'egalik: Sizning'};
const DER_STEMS={dies:'bu (dieser)',jed:'har bir (jeder)',welch:'qaysi (welcher)',manch:'ba\'zi (mancher)',all:'hamma (alle)',jen:'o\'sha (jener)',solch:'shunday (solcher)'};
const PERS_MAP={ich:[0,0],mich:[0,1],mir:[0,2],du:[1,0],dich:[1,1],dir:[1,2],er:[2,0],ihn:[2,1],ihm:[2,2],wir:[5,0],uns:[5,1],euch:[6,1],ihnen:[7,2]};
const CN=()=>GT.CN;

function parseArticle(w){
  const lw=w.toLowerCase();
  if(ART[lw]) return {kind:'def',stem:lw,readings:ART[lw],label:'aniq artikl'};
  for(const st of Object.keys(EIN_STEMS)){ const s=st.toLowerCase(); if(lw.startsWith(s)){ const end=lw.slice(s.length); if(EIN_END[end]!==undefined){
    if(s==='ein'&&end==='s') continue;
    let rd=EIN_END[end]; if(s==='ein'&&end==='e') rd=rd.filter(r=>r[1]!=='p'); if(s==='ein') rd=rd.filter(r=>r[1]!=='p');
    return {kind:'ein',stem:st,end,readings:rd,label:EIN_STEMS[st]+(st===w&&st==='Ihr'?'':'')}; } } }
  for(const st of Object.keys(DER_STEMS)){ if(lw.startsWith(st)){ const end=lw.slice(st.length); if(DER_END[end]) return {kind:'der',stem:st,end,readings:DER_END[end],label:DER_STEMS[st]}; } }
  return null;
}

/* ---------- TOKENIZATSIYA ---------- */
const WORD_RE=/[A-Za-zÄÖÜäöüßéèáàâêôûçñšČčćžŠŽ]+(?:[-'][A-Za-zÄÖÜäöüßéèáàâêôûçñšČčćžŠŽ]+)*|\d+(?:[.,:]\d+)*/g;
function tokenize(str){
  const out=[]; let last=0, m;
  WORD_RE.lastIndex=0;
  while((m=WORD_RE.exec(str))){ if(m.index>last) out.push({t:str.slice(last,m.index),p:1}); out.push({t:m[0]}); last=m.index+m[0].length; }
  if(last<str.length) out.push({t:str.slice(last),p:1});
  return out;
}

/* Matn formati: bo'sh qator = yangi abzats; "# " sarlavha; "@Ism:" so'zlovchi; "~ " o'zbekcha tarjima abzatsi (oldingi abzatsga tegishli) */
function render(container, text, opts={}){
  const words=[]; // barcha so'z tokenlari (gaplar bilan)
  let html='';
  const emit=(tag,lines,speaker)=>{
    html+=`<${tag}>${speaker?`<span class="speaker">${esc(speaker)}:</span> `:''}`;
    lines.forEach((line,li)=>{
      if(li>0) html+='<br>';
      tokenize(line).forEach(tok=>{
        if(tok.p){ html+=esc(tok.t); words.push({p:tok.t}); }
        else { const idx=words.length; words.push({w:tok.t}); html+=`<span class="w" data-i="${idx}">${esc(tok.t)}</span>`; }
      });
    });
    html+=`</${tag}>`; words.push({p:'\n'});
  };
  const blocks=text.trim().split(/\n\s*\n/);
  blocks.forEach(b=>{
    let speaker='', para=[];
    b.trim().split('\n').forEach((line,li)=>{
      line=line.trim(); if(!line) return;
      if(line.startsWith('~ ')){ if(para.length){ emit('p',para,speaker); para=[]; speaker=''; } html+=`<div class="trans-block">${esc(line.slice(2))}</div>`; return; }
      if(line.startsWith('# ')){ if(para.length){ emit('p',para,speaker); para=[]; speaker=''; } emit('h4',[line.slice(2)]); return; }
      const sm=line.match(/^@([^:]+):\s*/); if(sm&&!para.length){ speaker=sm[1]; line=line.slice(sm[0].length); }
      para.push(line);
    });
    if(para.length) emit('p',para,speaker);
  });
  container.innerHTML=html;
  container.classList.add('reader');
  // gaplar chegaralari
  let sid=0; words.forEach(x=>{ x.s=sid; if(x.p && /[.!?]/.test(x.p)) sid++; if(x.p==='\n') sid++; });
  // ot ranglari va izohlar
  container.querySelectorAll('.w').forEach(sp=>{
    const i=+sp.dataset.i, w=words[i].w;
    if(/^[A-ZÄÖÜ]/.test(w)){ const g=nounGender(w); if(g) sp.classList.add('a'+(g==='p'?'p':g)); }
  });
  (opts.notes||[]).forEach((n,ni)=>{
    const parts=n.m.split(/\s+/);
    for(let i=0;i<words.length;i++){
      if(words[i].p) continue;
      let j=i,k=0,hit=[];
      while(k<parts.length&&j<words.length){ if(words[j].p){ if(words[j].p==='\n')break; j++; continue;} if(words[j].w!==parts[k]) break; hit.push(j); j++; k++; }
      if(k===parts.length){ hit.forEach(h=>{ words[h].note=(words[h].note||[]); words[h].note.push(ni); const el=container.querySelector(`.w[data-i="${h}"]`); el&&el.classList.add('gnote'); }); }
    }
  });
  const ctx={words,notes:opts.notes||[],title:opts.title||'',container};
  container.addEventListener('click',e=>{ const sp=e.target.closest('.w'); if(!sp) return; e.stopPropagation(); openWord(ctx,+sp.dataset.i,sp); });
  return ctx;
}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}

function sentenceOf(ctx,i){ const s=ctx.words[i].s; return ctx.words.filter(x=>x.s===s).map(x=>x.w||x.p).join('').replace(/\s+/g,' ').trim(); }
function prevWord(ctx,i,n=1){ let j=i-1; while(j>=0){ const x=ctx.words[j]; if(x.p){ if(/[.!?\n]/.test(x.p)) return null; j--; continue;} if(--n===0) return {w:x.w,i:j}; j--; } return null; }
function nextWord(ctx,i,n=1){ let j=i+1; while(j<ctx.words.length){ const x=ctx.words[j]; if(x.p){ if(/[.!?\n]/.test(x.p)) return null; j++; continue;} if(--n===0) return {w:x.w,i:j}; j++; } return null; }
function commaBefore(ctx,i){ let j=i-1; while(j>=0&&ctx.words[j].p){ if(ctx.words[j].p.includes(',')) return true; j--; } return false; }
function sentenceLemmas(ctx,i){ const s=ctx.words[i].s; return ctx.words.filter(x=>x.s===s&&x.w).map(x=>{const r=lookup(x.w);return r?r.e.l.toLowerCase():x.w.toLowerCase();}); }
function findNoun(ctx,i){ // artikldan keyingi otni topish (sifatlarni o'tkazib)
  for(let n=1;n<=4;n++){ const nx=nextWord(ctx,i,n); if(!nx) return null; if(/^[A-ZÄÖÜ]/.test(nx.w)) return nx; const r=lookup(nx.w); if(r && !['adj','adv','num'].includes(r.e.p) && !/(e|en|er|es|em)$/.test(nx.w)) return null; }
  return null;
}
function prepReason(p,self){
  p=p.toLowerCase(); const pre=self?`<b>${p}</b> predlogi`:`Oldida <b>${p}</b> predlogi bor —`;
  if(P_AKK.includes(p)) return {cases:['A'],txt:`${pre} doim <b>Akkusativ</b> talab qiladi (durch, für, gegen, ohne, um).`};
  if(P_DAT.includes(p)) return {cases:['D'],txt:`${pre} doim <b>Dativ</b> talab qiladi (aus, bei, mit, nach, seit, von, zu).`};
  if(P_WEC.includes(p)) return {cases:['A','D'],txt:`${self?`<b>${p}</b>`:`Oldida <b>${p}</b>`} — bu <b>Wechselpräposition</b>: <b>Wo?</b> (qayerda — joy, harakatsiz) → Dativ; <b>Wohin?</b> (qayerga — harakat, yo'nalish) → Akkusativ.`};
  if(P_GEN.includes(p)) return {cases:['G','D'],txt:`${pre} yozma nutqda <b>Genitiv</b> talab qiladi (og'zaki nutqda Dativ ham uchraydi).`};
  return null;
}

/* ---------- TAHLIL ---------- */
function analyze(ctx,i){
  const w=ctx.words[i].w, lw=w.toLowerCase(); const out=[];
  const pv=prevWord(ctx,i), nx=nextWord(ctx,i);
  // qisqartmalar
  if(CONTR[lw]){ const [p,a]=CONTR[lw]; const pr=prepReason(p,true); const rd=ART[a];
    out.push(`<b>${w}</b> = <b>${p} + ${a}</b> (qo'shilib ketgan shakl).<br>${pr?pr.txt:''}`+(a==='dem'?` <b>dem</b> → <b>Dativ</b> (maskulin yoki neutrum).`:a==='das'?` <b>das</b> → <b>Akkusativ</b> (neutrum) — harakat yo'nalishi (wohin?).`:` <b>der</b> → <b>Dativ</b> (feminin).`));
    out.push(GT.caseTable(GT.DEF,{hit:rd.filter(r=>a==='dem'||a==='der'?r[0]==='D':r[0]==='A'),cases:['N','A','D']}));
    return out.join('');
  }
  // predlog
  const pr=prepReason(lw,true); if(pr && ['prep',undefined].includes((lookup(w)||{e:{}}).e.p) && !(lw==='zu'&&nx&&!parseArticle(nx.w)&&!/^[A-ZÄÖÜ]/.test(nx.w))){
    out.push(`<b>${w}</b> — predlog. ${pr.txt}`); out.push(GT.prepTable()); return out.join('');
  }
  // zu + Infinitiv
  if(lw==='zu' && nx && !/^[A-ZÄÖÜ]/.test(nx.w) && !parseArticle(nx.w)){
    return `<b>zu + Infinitiv</b>: «${nx.w}» fe'li infinitivda, oldida <b>zu</b>. Bu konstruktsiya <i>Lust haben, versuchen, vergessen, es ist schön/wichtig…</i> kabi ifodalardan keyin keladi va gap oxirida turadi.<br>Ajraladigan fe'lda <b>zu</b> o'rtaga kiradi: an<b>zu</b>rufen, ein<b>zu</b>kaufen.`;
  }
  if(/^[a-zäöü]+zu[a-zäöü]+en$/.test(lw)){ const m=lw.match(/^(.+?)zu(.+)$/); if(m&&SEP.includes(m[1])) return `<b>${w}</b> = ${m[1]} + <b>zu</b> + ${m[2]} — ajraladigan fe'l <b>${m[1]}${m[2]}</b>ning <b>zu</b>-infinitivi. zu old qo'shimcha va o'zak orasiga kiradi.`; }
  // Nebensatz bog'lovchilari
  if(NS_KONJ[lw] && !(lw==='als'&&pv&&/er$/.test(pv.w)) && !(lw==='bis'&&nx&&/^\d/.test(nx.w)) && !(lw==='seit'&&nx&&(parseArticle(nx.w)||/^[A-ZÄÖÜ\d]/.test(nx.w))) && !(lw==='während'&&nx&&parseArticle(nx.w)) && !(lw==='da'&&!commaBefore(ctx,i)&&pv)){
    // gap qismi oxiridagi fe'lni topamiz
    let j=i+1,lastW=null; while(j<ctx.words.length){ const x=ctx.words[j]; if(x.p&&/[,.!?;:\n]/.test(x.p)) break; if(x.w) lastW=j; j++; }
    if(lastW!==null){ const el=ctx.container.querySelector(`.w[data-i="${lastW}"]`); el&&el.classList.add('sel'); }
    return `<b>${w}</b> — <b>Nebensatz</b> (ergash gap) bog'lovchisi: «${NS_KONJ[lw]}».<br>Qoida: Nebensatzda <b>tuslangan fe'l eng oxirga</b> ketadi${lastW!==null?` (bu yerda: <b>${ctx.words[lastW].w}</b> — sariq bilan belgilandi)`:''}. Ergash gap va bosh gap orasida doim vergul bo'ladi.<div class="ex" style="margin-top:6px">Ich bleibe zu Hause, <b>weil</b> ich krank <span class="verb-end">bin</span>.</div>`;
  }
  // denen / dessen / deren — nisbiy olmosh
  if(['denen','dessen','deren'].includes(lw)){
    const map={denen:[['D','p']],dessen:[['G','m'],['G','n']],deren:[['G','f'],['G','p']]};
    const pr=pv?prepReason(pv.w):null;
    return `<b>${w}</b> — <b>nisbiy olmosh (Relativpronomen)</b>${lw==='denen'?': <b>Dativ ko‘plik</b> (artikldan farqli: den emas, <b>denen</b>!)':': <b>Genitiv</b> — «…ning»'}.${pr?'<br>'+pr.txt:''}<br>Nisbiy gapda tuslangan fe‘l eng oxirida turadi.`+GT.relTable({hit:map[lw]});
  }
  // artikllar
  const art=parseArticle(w);
  const isPossPron = art && art.kind==='ein' && art.stem!=='ein' && art.stem!=='kein';
  if(art && !(lw==='ihr' && !(nx && /^[A-ZÄÖÜa-zäöü]/.test(nx.w) && findNoun(ctx,i))) && !(lw==='sein' && !findNoun(ctx,i))){
    const noun=findNoun(ctx,i); let g=noun?nounGender(noun.w):null; let rd=art.readings.slice();
    // nisbiy olmosh?
    const relLike = art.kind==='def' && commaBefore(ctx,i) && (!noun || (nextWord(ctx,i)&&!/^[A-ZÄÖÜ]/.test(nextWord(ctx,i).w)&&!lookup(nextWord(ctx,i).w)?.e.p==='adj'));
    if(relLike && (!noun || noun.i>i+2)){
      return `<b>${w}</b> — bu yerda ehtimol <b>nisbiy olmosh (Relativpronomen)</b>: vergul bilan boshlangan va oldingi otni tushuntiradigan ergash gap. Jinsi oldingi otdan, kelishigi esa ergash gapdagi vazifasidan (yoki predlogdan) aniqlanadi. Fe'l ergash gap oxirida turadi.`+GT.relTable({hit:rd})+aiHint();
    }
    if(g) rd=rd.filter(r=>r[1]===g);
    if(!rd.length) rd=art.readings.slice();
    // predlog?
    const before=pv?pv.w.toLowerCase():''; const reason=prepReason(before);
    let why='';
    if(reason){ const f=rd.filter(r=>reason.cases.includes(r[0])); if(f.length) rd=f; why=reason.txt;
      if(reason.cases.length===2 && rd.length){ const c=rd[0][0]; why+= c==='D'?` Bu yerda <b>Dativ</b> → demak <b>Wo?</b> (qayerda?) savoliga javob — joy.`:` Bu yerda <b>Akkusativ</b> → demak <b>Wohin?</b> (qayerga?) — harakat yo'nalishi.`; }
    } else {
      const cases=[...new Set(rd.map(r=>r[0]))];
      const lem=sentenceLemmas(ctx,i);
      const dv=lem.find(l=>DAT_VERBS.includes(l));
      if(cases.length===1){
        const c=cases[0];
        if(c==='N') why='Bu <b>Nominativ</b> — gapning egasi (kim? nima?) yoki <i>sein/werden/heißen</i> fe\'llaridan keyingi qism.';
        if(c==='A') why='Bu <b>Akkusativ</b> — oldida predlog yo\'q, demak fe\'lning to\'g\'ri to\'ldiruvchisi (kimni? nimani?). Ko\'p fe\'llar Akkusativ talab qiladi: haben, sehen, kaufen, brauchen, besuchen, finden…';
        if(c==='D') why= dv?`Bu <b>Dativ</b>. Gapdagi <b>${dv}</b> fe'li Dativ to'ldiruvchi talab qiladi (kimga?).`:'Bu <b>Dativ</b> — kimga? savoliga javob (vositasiz to\'ldiruvchi) yoki Dativ talab qiladigan fe\'l bor.';
        if(c==='G') why= pv&&/^[A-ZÄÖÜ]/.test(pv.w)?`Bu <b>Genitiv</b> — egalikni bildiradi: «${pv.w} ${w} ${noun?noun.w:''}» = «…ning ${pv.w}». Maskulin/neutrum otlar Genitivda <b>-(e)s</b> oladi.`:'Bu <b>Genitiv</b> — egalik (kimning? nimaning?).';
      } else if(cases.includes('N')&&cases.includes('A')){
        why='<b>Nominativ</b> va <b>Akkusativ</b>da bu shakl bir xil. Agar bu so\'z gapning <b>egasi</b> bo\'lsa (kim/nima ish qilyapti?) — Nominativ; agar fe\'lning <b>to\'ldiruvchisi</b> bo\'lsa (kimni/nimani?) — Akkusativ. Fe\'l kimga tegishli ekaniga qarang.';
      } else if(cases.includes('D')&&cases.includes('G')){
        why= pv&&/^[A-ZÄÖÜ]/.test(pv.w)&&!dv ? `Oldida ot bor (${pv.w}) — ehtimol <b>Genitiv</b> (…ning). ` : (dv?`Gapda <b>${dv}</b> fe'li bor — ehtimol <b>Dativ</b> (kimga?). `:'Dativ yoki Genitiv bo\'lishi mumkin. ');
      } else why='Bir nechta variant mumkin — kontekstga qarab aniqlanadi.';
    }
    const gtxt = g? `Ot: <b>${noun.w}</b> → ${g==='p'?'<span class="badge p">ko\'plik</span>':`<span class="badge ${g}">${{m:'der',f:'die',n:'das'}[g]}</span> ${lookup(noun.w).e.l}`}` : (noun?`Ot: <b>${noun.w}</b> (jinsi lug'atda topilmadi)`:'');
    const rtxt = rd.map(r=>`<b>${GT.CN[r[0]]}</b>, ${GT.GN[r[1]]}`).join(' yoki ');
    const tbl = art.kind==='def'? GT.caseTable(GT.DEF,{hit:rd}) : art.kind==='ein'? GT.caseTable(art.stem==='ein'?GT.INDEF:(c,gg)=>{const v=GT.KEIN[c][gg];return v.replace('kein',art.stem);},{hit:rd}) : GT.caseTable((c,gg)=>GT.DIES[c][gg].replace('dies',art.stem),{hit:rd});
    let extra='';
    if(rd.length===1&&rd[0][0]==='D'&&rd[0][1]==='p') extra='<br><i>Eslatma:</i> Dativ ko\'plikda otning o\'zi ham <b>-n</b> oladi: mit den Kinder<b>n</b>.';
    if(rd.length===1&&rd[0][0]==='G'&&['m','n'].includes(rd[0][1])) extra='<br><i>Eslatma:</i> Genitivda maskulin/neutrum ot <b>-s / -es</b> oladi: des Mann<b>es</b>, des Auto<b>s</b>.';
    return `<b>${w}</b> — ${art.label}${art.kind!=='def'?` (o'zak <b>${art.stem}-</b>, qo'shimcha <b>-${art.end||'∅'}</b>)`:''}.<br>${gtxt}<br>Bu yerda: ${rtxt}.<br>${why}${extra}${tbl}`;
  }
  // kishilik olmoshlari
  if(PERS_MAP[lw]!==undefined || ['sie','es','ihr','ihnen'].includes(lw)){
    let hit=[]; let t='';
    if(PERS_MAP[lw]){ hit=[PERS_MAP[lw]]; if(lw==='uns') hit=[[5,1],[5,2]]; if(lw==='euch') hit=[[6,1],[6,2]]; if(lw==='ihnen') hit= w==='Ihnen'?[[8,2]]:[[7,2]]; }
    if(lw==='sie') hit = w==='Sie'&&pv? [[8,0],[8,1]] : [[3,0],[3,1],[7,0],[7,1]];
    if(lw==='es') hit=[[4,0],[4,1]];
    if(lw==='ihr') hit=[[6,0],[3,2]];
    const cols=[...new Set(hit.map(h=>h[1]))]; const cname=['Nominativ','Akkusativ','Dativ'];
    t=`<b>${w}</b> — kishilik olmoshi: ${cols.map(c=>'<b>'+cname[c]+'</b>').join(' / ')}.`;
    const before=pv?pv.w.toLowerCase():''; const reason=prepReason(before);
    if(reason) t+='<br>'+reason.txt;
    else if(cols.includes(2)){ const dv=sentenceLemmas(ctx,i).find(l=>DAT_VERBS.includes(l)); t+= dv?`<br>Dativ, chunki <b>${dv}</b> fe'li Dativ talab qiladi (kimga?).`:'<br>Dativ — «kimga?» savoliga javob.'; }
    else if(cols.length===1&&cols[0]===1) t+='<br>Akkusativ — fe\'lning to\'g\'ri to\'ldiruvchisi (kimni?).';
    if(lw==='ihr') t+='<br><i>ihr</i> 3 xil bo\'ladi: 1) «sizlar» (Nominativ), 2) «unga» (sie → Dativ: <i>ich helfe ihr</i>), 3) egalik «uning/ularning» (<i>ihr Auto</i>).';
    return t+GT.persTable({hit});
  }
  if(lw==='sich'){ return `<b>sich</b> — qaytim olmoshi (Reflexivpronomen), 3-shaxs (er/sie/es/sie/Sie). Fe'l harakati egasining o'ziga qaytadi: <i>Er freut sich</i> — U xursand bo'lyapti.`+GT.reflTable({hit:[[2,1],[2,2],[5,1],[5,2]]}); }
  // sifat qo'shimchasi
  const lk=lookup(w);
  if(lk && lk.e.p==='adj' && /(e|en|er|es|em)$/.test(lw) && lw!==lk.e.l.toLowerCase()){
    const noun=nextWord(ctx,i); if(noun && /^[A-ZÄÖÜ]/.test(noun.w)){
      const g=nounGender(noun.w); const end=lw.match(/(em|en|er|es|e)$/)[1];
      let a=null; for(let n=1;n<=3;n++){ const p=prevWord(ctx,i,n); if(!p) break; const pa=parseArticle(p.w); if(pa){a=pa;break;} if(prepReason(p.w)) break; }
      let kind = !a? 'strong' : (a.kind==='ein' && a.end==='') ? 'mixed' : (a.kind==='ein'?'mixed':'weak');
      const table = kind==='weak'?GT.ADJ_WEAK:kind==='mixed'?GT.ADJ_MIXED:GT.ADJ_STRONG;
      let hits=[]; GT.C.forEach(c=>GT.G.forEach(gg=>{ if(table[c][gg]===end && (!g||g===gg)) hits.push([c,gg]); }));
      if(a){ const ar=a.readings; hits=hits.filter(h=>ar.some(r=>r[0]===h[0]&&r[1]===h[1])); }
      const pr=prevWord(ctx,i, a?2:1); const reason=pr?prepReason(pr.w):null; if(reason){ const f=hits.filter(h=>reason.cases.includes(h[0])); if(f.length) hits=f; }
      const kindTxt={weak:'aniq artikl (der/die/das, dieser…) dan keyin — artikl kelishikni ko\'rsatib bo\'lgan, shuning uchun sifat faqat <b>-e</b> yoki <b>-en</b> oladi',mixed:'ein/kein/mein… dan keyin — artikl qo\'shimchasiz bo\'lsa (ein, mein), jinsni sifat ko\'rsatadi (-er, -es)',strong:'artiklsiz — sifat o\'zi kelishik va jinsni ko\'rsatishi kerak, shuning uchun artikl qo\'shimchalarini oladi (-er, -e, -es, -em…)'}[kind];
      return `<b>${w}</b> = <b>${lk.e.l}</b> (${lk.e.u}) + <b>-${end}</b> qo'shimchasi.<br>Sifat ot oldida kelganda qo'shimcha oladi. Bu yerda ${kindTxt}.<br>${hits.length?'Bu yerda: '+hits.map(h=>`<b>${GT.CN[h[0]]}</b>, ${GT.GN[h[1]]}`).join(' yoki ')+'.':''}${reason?'<br>'+reason.txt:''}`+GT.adjTable(kind,{hit:hits});
    }
  }
  return '';
}
function aiHint(){ return ''; }

/* ---------- POPUP ---------- */
let popEl=null, selEl=null;
function closePop(){ if(popEl){popEl.remove();popEl=null;} document.querySelectorAll('.reader .w.sel').forEach(x=>x.classList.remove('sel')); }
document.addEventListener('click',e=>{ if(popEl && !popEl.contains(e.target)) closePop(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closePop(); });

function entryHtml(r,w){
  if(!r) return `<div class="pl">Lug'atda topilmadi${Gemini.ready()?'. Pastdagi «🤖 AI» tugmasini bosing.':'. Sozlamalarda Gemini kalitini kiritsangiz, AI tushuntiradi.'}</div>`;
  const e=r.e; let head='';
  if(['m','f','n','pl'].includes(e.p)){
    const pl=e.f?e.f.split(',')[0]:'';
    head=`<span class="badge ${e.p==='pl'?'p':e.p}">${ARTOF[e.p]}</span> <b>${e.l}</b>${pl&&e.p!=='pl'?`, <span class="uz">ko'plik:</span> die ${pl}`:''}`;
    if(r.pl && w.toLowerCase()!==e.l.toLowerCase()) head+=`<div class="pl">«${w}» — ${['Kinder'].includes(w)?'':''}ko'plik yoki kelishik shakli</div>`;
  } else head=`<b>${e.l}</b> <span class="badge x">${POSN[e.p]||e.p||''}</span>`;
  let s=`<div class="pl">${head}${r.how==='guess'?' <span class="badge x">taxminiy</span>':''}</div>`;
  if(r.how==='compound') s=`<div class="pl">Qo'shma so'z: <b>${r.headStr}</b>${r.head?` (${r.head.u})`:''} + <span class="badge ${e.p==='pl'?'p':e.p}">${ARTOF[e.p]}</span> <b>${e.l}</b> (${e.u}). Qo'shma otning jinsi <b>oxirgi</b> qismidan olinadi.</div>`;
  s+=`<div class="pt">${r.how==='compound'?'':e.u}</div>`;
  if(e.i) s+=`<div class="pl">${e.i}</div>`;
  if(e.p==='v' && e.f) s+=`<div class="pl">Shakllar: ${e.f}</div>`;
  (e.alt||[]).forEach(a=>s+=`<div class="pl">Yana: <b>${a.l}</b> (${POSN[a.p]||a.p}) — ${a.u}</div>`);
  return s;
}
const aiCache=JSON.parse(localStorage.getItem('b1_aicache')||'{}');
function cacheSet(k,v){ aiCache[k]=v; try{ localStorage.setItem('b1_aicache',JSON.stringify(aiCache)); }catch(e){} }

function openWord(ctx,i,el){
  closePop();
  el.classList.add('sel');
  const w=ctx.words[i].w; const r=lookup(w); const sent=sentenceOf(ctx,i);
  let notesHtml=''; (ctx.words[i].note||[]).forEach(ni=>{ notesHtml+=`<div class="note warn" style="margin:8px 0">${ctx.notes[ni].t}</div>`; });
  const gram=analyze(ctx,i);
  popEl=document.createElement('div'); popEl.className='pop';
  popEl.innerHTML=`<div class="ph"><div><div class="pw">${esc(w)}</div></div><button class="px" title="Yopish">×</button></div>
   ${entryHtml(r,w)}${notesHtml}${gram?`<div class="pg">${gram}</div>`:''}
   <div class="pa"><button class="iconbtn" data-a="say">🔊 So'z</button><button class="iconbtn" data-a="says">🔊 Gap</button><button class="iconbtn" data-a="save">⭐ Lug'atimga</button><button class="iconbtn" data-a="ai">🤖 AI: shu gapda tushuntir</button><button class="iconbtn" data-a="ais">🤖 Gapni tahlil qil</button></div>
   <div class="ai" style="display:none"></div>`;
  document.body.appendChild(popEl);
  place(popEl,el);
  const aiBox=popEl.querySelector('.ai');
  const runAI=async(kind)=>{
    aiBox.style.display='block';
    const ck=kind+'|'+w+'|'+sent; if(aiCache[ck]){ aiBox.innerHTML=fmt(aiCache[ck]); return; }
    if(!Gemini.ready()){ aiBox.innerHTML= Gemini.inArtifact()?'AI hali ulanmagan — bir oz kutib qayta bosing.':'Gemini kaliti kiritilmagan. <a href="#sozlamalar">Sozlamalar</a>ga o\'ting.'; return; }
    aiBox.innerHTML='<span class="spinner"></span> AI o\'ylayapti…';
    try{ const t= kind==='w'? await Gemini.explainWord(w,sent,ctx.title) : await Gemini.explainSentence(sent); cacheSet(ck,t); if(popEl&&popEl.contains(aiBox)) aiBox.innerHTML=fmt(t); }
    catch(e){ aiBox.innerHTML=`<span style="color:var(--bad)">${esc(e.message==='NOKEY'?'Gemini kaliti yo\'q':e.message)}</span>`; }
  };
  popEl.querySelector('.px').onclick=closePop;
  popEl.querySelector('.pa').onclick=e=>{
    const a=e.target.dataset.a; if(!a) return;
    if(a==='say') speak(w); if(a==='says') speak(sent);
    if(a==='save'){ saveWord({w, l:r?r.e.l:w, u:r?r.e.u:'', p:r?r.e.p:'', s:sent}); e.target.textContent='✓ Saqlandi'; }
    if(a==='ai') runAI('w'); if(a==='ais') runAI('s');
  };
  if(!r && Gemini.key() && !Gemini.inArtifact()) runAI('w');
}
function fmt(t){ return esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>'); }
function place(p,el){
  const r=el.getBoundingClientRect(); const pw=p.offsetWidth, ph=p.offsetHeight;
  let x=Math.min(Math.max(8,r.left), window.innerWidth-pw-8);
  let y=r.bottom+8; if(y+ph>window.innerHeight-8) y=Math.max(8,r.top-ph-8);
  p.style.left=x+'px'; p.style.top=y+'px';
}
/* ---------- TTS ---------- */
let deVoice=null;
function pickVoice(){ const vs=speechSynthesis.getVoices(); deVoice=vs.find(v=>/de[-_]DE/i.test(v.lang)&&/natural|online|neural/i.test(v.name))||vs.find(v=>/de[-_]DE/i.test(v.lang))||vs.find(v=>/^de/i.test(v.lang)); }
if('speechSynthesis' in window){ pickVoice(); speechSynthesis.onvoiceschanged=pickVoice; }
function speak(t,rate){ if(!t) return; if(window.OAI_SPEAK&&window.OAI_SPEAK(t,rate)) return;
  const R=rate||+(localStorage.getItem('b1_rate')||0.9); const hasSS='speechSynthesis' in window;
  if(hasSS&&!deVoice) pickVoice();
  const viaSS=()=>{ if(!hasSS) return false; try{ speechSynthesis.cancel(); speechSynthesis.resume(); }catch(e){}
    setTimeout(()=>{ const u=new SpeechSynthesisUtterance(t); u.lang='de-DE'; if(deVoice) u.voice=deVoice; u.rate=R; u.onerror=ev=>{ if(window.__tts&&ev.error!=='interrupted'&&ev.error!=='canceled') window.__tts.speak(t,{language:'de',rate:R}).catch(()=>{}); }; speechSynthesis.speak(u); },80); return true; };
  if((!hasSS||!deVoice)&&window.__tts){ window.__tts.speak(t,{language:'de',rate:R}).catch(()=>{ viaSS(); }); return; }
  if(!viaSS()&&window.toastB1) window.toastB1('Bu brauzerda ovoz chiqarish imkoni yo\'q.'); }
/* ---------- Lug'atim ---------- */
function saved(){ try{return JSON.parse(localStorage.getItem('b1_saved')||'[]');}catch(e){return [];} }
function saveWord(o){ const s=saved(); if(!s.some(x=>x.l===o.l)) { o.d=Date.now(); s.unshift(o); localStorage.setItem('b1_saved',JSON.stringify(s)); } }

window.Reader={render,lookup,nounGender,speak,saved,saveWord,closePop,esc,D,ARTOF,POSN,
  removeSaved:l=>localStorage.setItem('b1_saved',JSON.stringify(saved().filter(x=>x.l!==l)))};
})();
