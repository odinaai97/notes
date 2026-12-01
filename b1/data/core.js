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
/* Grammatika video darslari: tanlangan videolar + YouTube'da eng ko'p ko'rilganlar bo'yicha qidiruv */
const VIDEO_PICKS={
 'k1-g1':[{id:'gl_4x0S4XyE',t:'Урок 8. Частица ZU + Infinitiv — когда ставить и когда нет?',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k1-g2':[{id:'8P5ZLKj77hk',t:'Урок 16. Союзы da, weil, denn — «потому что». В чём разница?',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k2-g2':[{id:'sqky64-k4sw',t:'Урок 13. Немецкие союзы и порядок слов в предложении',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k2-g3':[{id:'j8jgbF_E2Gw',t:'Урок 7. Genitiv — родительный падеж. Предлоги entlang, wegen, trotz, während',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k2-g4':[{id:'j8jgbF_E2Gw',t:'Урок 7. Genitiv + предлоги wegen, trotz, während',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k3-g2':[{id:'j8jgbF_E2Gw',t:'Урок 7. Genitiv + предлоги während, wegen, trotz',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k4-g1':[{id:'tsVb6eykQBA',t:'Урок 9. Konjunktiv II с würde — разбор примеров, отличия от hätte, wäre',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k8-g2':[{id:'fRhmJUJaM8g',t:'Урок 15. Возвратные глаголы — Reflexive Verben',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k8-g3':[{id:'neyskfjy65w',t:'Урок 14. Двойные союзы — Doppelte Konjunktionen',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k10-g1':[{id:'hympXuc0ELE',t:'Урок 4. Passiv — пассивный залог',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k10-g2':[{id:'hympXuc0ELE',t:'Урок 4. Passiv — пассивный залог (Modalverb bilan ham)',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}],
 'k12-g2':[{id:'n1eCkn1pzsk',t:'Урок 11. Partizip I und II als Adjektiv',c:'DEUTSCH mit SVETA RUDEK · 2023–24',l:'ru'}]
};
window.VIDEO_PICKS=VIDEO_PICKS;
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q)+'&sp=CAMSAggF';
function videoBlock(g){ const t=topicOf(g); const P=VIDEO_PICKS[g.id]||[];
  return `<div class="vbox"><h4 style="margin:.2em 0 .5em">📺 Video dars: «${esc(t)}»</h4>${P.map(v=>`<a class="vid" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><span class="vplay" aria-hidden="true">▶</span><div><div class="vt">${esc(v.t)}</div><div class="vd">${v.l==='uz'?'O\'zbekcha':'Ruscha'} · ${esc(v.c||'')}</div></div></a>`).join('')}
  <div class="exr-actions"><a class="btn small ghost" href="${yt('nemis tili '+t)}" target="_blank" rel="noopener">🇺🇿 O'zbekcha videolar</a><a class="btn small ghost" href="${yt('немецкий язык '+t)}" target="_blank" rel="noopener">🇷🇺 Ruscha videolar</a></div>
  <p class="uz" style="font-size:.85rem;margin:.3em 0 0">Tugmalar YouTube'da shu mavzu bo'yicha <b>shu yili yuklangan</b> videolarni <b>eng ko'p ko'rilganidan</b> boshlab ochadi.</p></div>`; }
Object.keys(CH).forEach(k=>{ const n=+k, c=CH[n]; c.allSections=c.sections;
  c.sections.forEach(s=>{ if(s.kind==='grammar'&&!s._v){ s._v=1; const h0=s.html; s.html=()=>videoBlock(s)+(typeof h0==='function'?h0():(h0||'')); } });
  const base=FULL?c.sections:pickCore(n,c); const out=[];
  base.forEach(s=>{ out.push(s); if(s.kind==='grammar') out.push(grammarSpeak(c,s)); });
  const hd=hordiktat(n,c); if(hd){ const li=out.map(s=>s.kind).lastIndexOf('grammar'); out.splice(li+2,0,hd); }
  c.sections=out;
});
})();
