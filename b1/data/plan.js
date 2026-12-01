/* Kunlik reja: boblardagi asosiy bo'limlar daqiqalariga qarab avtomatik taqsimlanadi.
   Kunlik: 30 daqiqa shadowing + ~90 daqiqa dars ≈ 2 soat. */
(function(){
/* Yengil reja: kuniga ~30 daq shadowing + ~90 daq dars. Bajarilmagan vazifalar keyingi kunga o'tadi
   (bugungi kun = birinchi tugallanmagan kun). Bo'lim "bajarildi" deb belgilansa, rejadagi vazifa ham o'zi belgilanadi. */
const LESSON_MIN = 90, SHADOW = 30;
const CH = window.CHAPTERS;
const VIDEOS = window.VIDEOS || [];
const PLATTFORM = {3:{kb:[38,43],t:'Plattform 1: takrorlash'},6:{kb:[74,79],t:'Plattform 2: takrorlash'},9:{kb:[110,115],t:'Plattform 3: takrorlash'},12:{kb:[146,151],t:'Plattform 4: takrorlash'}};
const days=[]; let vi=0; const POOLS=window.VIDEO_POOLS||{}; const used={};
const take=(pool)=>{ const arr=POOLS[pool]; if(arr&&arr.length){ used[pool]=used[pool]||0; if(used[pool]<arr.length) return arr[used[pool]++]; } const v=VIDEOS[vi%Math.max(1,VIDEOS.length)]; vi++; return v; };
const SH={t:`Shadowing: video (pastda), ${SHADOW} daqiqa — diktor bilan bir vaqtda gapiring`,min:SHADOW};
const REV={t:'Takrorlash: xatolar va so\'zlar kartochkalari',href:'#takror',min:10};
const addDay=(o,pool)=>{ o.n=days.length+1; o.videos=[take(pool)].filter(Boolean); days.push(o); };

Object.keys(CH).map(Number).sort((a,b)=>a-b).forEach(n=>{
  const c=CH[n]; const items=[];
  c.sections.forEach(s=>{ const m=s.min||20;
    if(m>70){ const parts=Math.ceil(m/50); for(let p=1;p<=parts;p++) items.push({t:`${s.title} (${p}/${parts})`,sec:s.id,part:p,min:Math.round(m/parts)}); }
    else items.push({t:s.title,sec:s.id,min:m}); });
  items.splice(Math.min(1,items.length),0,{t:`So'zlar: ${c.words?c.words.length:''} ta so'z kartochkalari`,k:n,tab:'words',min:20});
  items.push({t:'Bobning 10–15 ta so\'zi bilan gap tuzish → AI tekshiradi',k:n,tab:'words',min:25});
  let cur=[],sum=0; const chDays=[];
  items.forEach(it=>{ if(sum+it.min>LESSON_MIN+10 && cur.length){ chDays.push(cur); cur=[]; sum=0; } cur.push(it); sum+=it.min; });
  if(cur.length){ if(sum<35 && chDays.length) chDays[chDays.length-1].push(...cur); else chDays.push(cur); }
  chDays.forEach((its,i)=>addDay({ch:n,week:`${n}-bob: ${c.title}`,title:`${n}-bob — ${i+1}-kun`,items:[SH,REV,...its]},String(n)));
  if(PLATTFORM[n]){ const p=PLATTFORM[n];
    addDay({ch:n,week:`${n}-bob: ${c.title}`,title:p.t,items:[SH,{t:'Takrorlash: barcha kartochkalar (xatolar + so\'zlar)',href:'#takror',min:30},{t:'B1 imtihon mashqi: bitta Sprechen + bitta Schreiben',href:'#imtihon',min:45}]},"P"+n);
  }
});
addDay({week:'Yakun',title:'Umumiy takrorlash: grammatika',items:[SH,{t:'Grammatika jadvallarini takrorlash',href:'#tables',min:40},{t:'Takrorlash kartochkalari',href:'#takror',min:40}]},"final");
addDay({week:'Yakun',title:'B1 imtihon sinovi',items:[SH,{t:'B1 imtihon: Sprechen 1–3-qismlar',href:'#imtihon',min:45},{t:'B1 imtihon: Schreiben 1–3-qismlar',href:'#imtihon',min:60}]},"final");
window.PLAN=days;

const tot=days.length, lessonH=days.reduce((a,d)=>a+d.items.reduce((x,y)=>x+(y.min||0),0),0)/60;
window.PLAN_INFO=`<div class="card"><h3 style="margin-top:0">Reja qanday ishlaydi</h3>
<p>Har bobda faqat asosiysi qoldi: <b>grammatika mavzusi + mashqi</b>, har mavzudan keyin <b>shu grammatika bilan gapirish</b>, <b>eshitib yozish</b> (Hördiktat), <b>1–2 o'qish</b> va <b>1 yozish</b>. Kitobning boshqa vazifalari <a href="#sozlamalar">Sozlamalar</a>da "To'liq kitob" yoqilsa ko'rinadi.</p>
<dl class="kv"><dt>Kunlik vaqt</dt><dd>${SHADOW} daq shadowing + ~${LESSON_MIN} daq dars = <b>~2 soat</b></dd>
<dt>Bir bob</dt><dd>o'rtacha <b>${(days.filter(d=>d.ch&&!/Plattform/.test(d.title)).length/12).toFixed(1)} kun</b></dd>
<dt>Jami</dt><dd><b>${tot} o'quv kuni</b> ≈ ${Math.round(lessonH)} soat</dd></dl>
<p class="uz"><b>Ulgurmasangiz — muammo emas:</b> bugungi kun har doim birinchi tugallanmagan kun. Bajarilmagan vazifalar ertaga o'sha yerda kutib turadi. Bo'limda "bajarildi" belgilansa, rejada ham o'zi belgilanadi.</p></div>`;
window.HOME_HELP=`<div class="card"><h2 style="margin-top:0">📌 Saytdan qanday foydalanish</h2>${H.steps('**Kunlik reja** ochiladi → bugungi kun vazifalarini ketma-ket bajaring va belgilang.','**Shadowing:** videoni oching, 2–3 soniya orqada qolib diktor bilan **bir vaqtda** baland ovozda takrorlang. Avval subtitr bilan, keyin subtitrsiz.','**O\'qish matnlari:** tushunmagan so\'zni bosing → tarjima, artikl, kelishik va "nega dem?" tushuntirishi chiqadi. 🤖 tugmasi — AI aniq shu gap ichida tushuntiradi.','**Grammatika:** tushuntirishni o\'qing → mashqlarni bajaring → B Grammatik sahifalarini daftarda ishlang va javoblar bilan solishtiring.','**Yozish / Gapirish:** yozing yoki mikrofonga gapiring → AI ball qo\'yadi, xatolarni tushuntiradi.','**So\'zlar:** har bob oxirida har bir so\'z bilan gap tuzing — AI tekshiradi.')}</div>`;
})();
