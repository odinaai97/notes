/* Asosiy (qisqartirilgan) kurs: har bobda grammatika + gapirish, tinglash, 1–2 o'qish, 1 yozish.
   "To'liq kitob" rejimi Sozlamalarda yoqiladi (localStorage b1_full=1). */
(function(){
const CH=window.CHAPTERS; let FULL=false; try{ FULL=localStorage.getItem('b1_full')==='1'; }catch(e){}
window.B1_FULL=FULL;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fillGap=s=>String(s).replace(/\{([^}]+)\}/g,(m,a)=>a.split('|')[0]).replace(/\s*\([^)]*\)\s*\.?$/,'.').replace(/\s+\(\w+\)/g,'');

function topicOf(g){ let t=g.title.split(' — ')[0]; t=t.replace(/\([^)]*\)/g,'').replace(/\s+va\s+/g,' / ').replace(/\s+/g,' ').trim(); return t; }
function grammarSpeak(c,g){
  const ex=[]; (g.ex||[]).forEach(e=>{ if(e.t==='gap') e.items.slice(0,3).forEach(it=>ex.push(fillGap(it))); else if(e.t==='trans'||e.t==='form'||e.t==='order') e.items.slice(0,2).forEach(it=>ex.push(String(it.a).split('||')[0])); });
  const topic=topicOf(g);
  return {id:g.id+'-sp',kind:'speak',ref:'Gapirish',min:15,synthetic:true,
    title:`Gapiring: «${topic}» ni ishlatib`,
    prompt:`Mavzu: <b>${esc(c.title)}</b>. 1–2 daqiqa o'zingiz haqingizda gapiring va <b>${esc(topic)}</b> konstruksiyasini kamida <b>5 marta</b> ishlating. Avval gapni ichingizda tuzing, keyin baland ovozda, to'xtamasdan ayting. (Baholovchi: grammatika «${esc(topic)}» to'g'ri ishlatilganini alohida tekshiring.)`,
    hints:ex.slice(0,6)};
}
// Hördiktat: matndan gaplar → TTS o'qiydi → eshitib yozasiz
function sentencesOf(c){
  const out=[]; c.sections.filter(s=>s.text).forEach(s=>s.text.split('\n').forEach(l=>{ if(/^(~ |#)/.test(l)) return; l=l.replace(/^@[^:]+:\s*/,'').replace(/[*_]/g,'');
    (l.match(/[^.!?]+[.!?]/g)||[]).forEach(x=>{ x=x.trim(); const n=x.split(/\s+/).length; if(n>=5&&n<=13&&!/[0-9]{3,}|http/.test(x)) out.push(x); }); }));
  const pick=[]; const step=Math.max(1,Math.floor(out.length/8)); for(let i=0;i<out.length&&pick.length<8;i+=step) pick.push(out[i]);
  return pick;
}
function hordiktat(n,c){
  const S=sentencesOf(c); if(S.length<4) return null;
  return {id:`k${n}-hd`,kind:'listen',ref:'Hörtraining',min:20,synthetic:true,title:'Eshitib yozing (Hördiktat) — bob so\'zlari bilan',
    html:()=>`<p class="uz">🔊 tugmasini bosing, gapni eshiting va yozing. Avval normal tezlikda, kerak bo'lsa 🐢 sekin. Matnni ko'rmasdan yozing — bu eshitib tushunishni tez rivojlantiradi.</p>`,
    ex:[{t:'form',title:'Eshitgan gapingizni yozing',instr:'Katta-kichik harf va tinish belgilari hisobga olinmaydi.',items:S.map(s=>({q:'',a:s,audio:s}))}]};
}
function pickCore(n,c){
  const S=c.sections; const keep=new Set();
  S.filter(s=>['grammar','bg','speak','listen'].includes(s.kind)).forEach(s=>keep.add(s));
  const reads=S.filter(s=>s.kind==='read'&&s.ex&&s.ex.length).sort((a,b)=>(b.text||'').length-(a.text||'').length).slice(0,2);
  (reads.length?reads:S.filter(s=>s.kind==='read').slice(0,1)).forEach(s=>keep.add(s));
  const w=S.filter(s=>s.kind==='write').sort((a,b)=>(!!b.model-!!a.model)||(b.min-a.min))[0]; if(w) keep.add(w);
  return S.filter(s=>keep.has(s));
}
Object.keys(CH).forEach(k=>{ const n=+k, c=CH[n]; c.allSections=c.sections;
  const base=FULL?c.sections:pickCore(n,c); const out=[];
  base.forEach(s=>{ out.push(s); if(s.kind==='grammar') out.push(grammarSpeak(c,s)); });
  const hd=hordiktat(n,c); if(hd){ const li=out.map(s=>s.kind).lastIndexOf('grammar'); out.splice(li+2,0,hd); }
  c.sections=out;
});
})();
