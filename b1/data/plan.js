/* Kunlik reja: boblardagi bo'limlar daqiqalariga qarab avtomatik taqsimlanadi.
   Kunlik: 60 daqiqa shadowing (2 × 30 daq video) + ~150–170 daqiqa dars = 3,5–4 soat. */
(function(){
const LESSON_MIN = 165;           // kunlik dars daqiqasi (shadowingsiz)
const CH = window.CHAPTERS;
const VIDEOS = window.VIDEOS || [];
const PLATTFORM = {3:{kb:[38,43],t:'Plattform 1: takrorlash, Sprachmittlung, Berlin tarixi'},6:{kb:[74,79],t:'Plattform 2: takrorlash, D-A-CH viktorina'},9:{kb:[110,115],t:'Plattform 3: takrorlash, aka-uka Grimm ertaklari'},12:{kb:[146,151],t:'Plattform 4: takrorlash, she\'rlar'}};
const days=[]; let vi=0; const POOLS=window.VIDEO_POOLS||{}; const used={};
const take=(pool)=>{ const arr=POOLS[pool]; if(arr&&arr.length){ used[pool]=used[pool]||0; if(used[pool]<arr.length) return arr[used[pool]++]; } const v=VIDEOS[vi%Math.max(1,VIDEOS.length)]; vi++; return v; };
const addDay=(o,pool)=>{ o.n=days.length+1; o.videos=[take(pool),take(pool)].filter(Boolean); days.push(o); };

Object.keys(CH).map(Number).sort((a,b)=>a-b).forEach(n=>{
  const c=CH[n]; const items=[];
  c.sections.forEach(s=>{
    const m=s.min||20;
    if(m>90){ const parts=Math.ceil(m/60); for(let p=1;p<=parts;p++) items.push({t:`${s.title} (${p}/${parts})`,sec:s.id,min:Math.round(m/parts)}); }
    else items.push({t:s.title,sec:s.id,min:m});
  });
  // so'zlar: boshida o'rganish, oxirida gap tuzish
  const wordsLearn={t:`Lernwortschatz: ${c.words?c.words.length:''} ta so'zni o'rganish (kartochkalar)`,k:n,tab:'words',min:35};
  const wordsWrite={t:'Har bir so\'z bilan gap tuzish → AI tekshiradi',k:n,tab:'words',min:50};
  items.splice(Math.min(2,items.length),0,wordsLearn);
  // UB qismlarini oxirgi kunlarga emas, grammatikadan keyin taqsimlash uchun: UB qismlarini ajratib, oraliqqa joylaymiz
  const ub=items.filter(i=>/^k\d+-ub/.test(i.sec||'')); const rest=items.filter(i=>!/^k\d+-ub/.test(i.sec||''));
  const merged=[]; const step=Math.max(1,Math.floor(rest.length/(ub.length+1)));
  rest.forEach((it,i)=>{ merged.push(it); if(ub.length && (i+1)%step===0 && i>2) merged.push(ub.shift()); });
  merged.push(...ub, wordsWrite);
  merged.push({t:`${n}-bob yakuni: "Kurz und klar" sahifasini takrorlash + lug'atimdagi so'zlar`,k:n,min:20});
  // kunlarga bo'lish
  let cur=[],sum=0,part=1; const chDays=[];
  merged.forEach(it=>{ if(sum+it.min>LESSON_MIN+15 && cur.length){ chDays.push(cur); cur=[]; sum=0; } cur.push(it); sum+=it.min; });
  if(cur.length){ if(sum<60 && chDays.length) chDays[chDays.length-1].push(...cur); else chDays.push(cur); }
  chDays.forEach((its,i)=>addDay({ch:n,week:`${n}-bob: ${c.title}`,title:`${n}-bob — ${i+1}-kun`,items:[{t:'Shadowing: 2 ta video (pastda), har biri 30 daqiqa',min:60},...its]},String(n)));
  if(PLATTFORM[n]){ const p=PLATTFORM[n];
    addDay({ch:n,week:`${n}-bob: ${c.title}`,title:p.t,items:[{t:'Shadowing: 2 ta video, har biri 30 daqiqa',min:60},{t:`Kursbuch ${p.kb[0]}–${p.kb[1]}-betlar: Plattform mashqlari`,href:'#pages',min:90},{t:'Oxirgi 3 bobning grammatik mashqlarini qayta ishlash (xato qilinganlarini)',min:45},{t:'Oxirgi 3 bobning so\'zlarini takrorlash',min:30}]},"P"+n);
  }
});
addDay({week:'Yakun',title:'Umumiy takrorlash: grammatika',items:[{t:'Shadowing: 2 ta video',min:60},{t:'Grammatika jadvallari sahifasini to\'liq takrorlash',href:'#tables',min:60},{t:'Kursbuch 152–169: Grammatikübersicht',href:'#pages',min:60},{t:'Eng ko\'p xato qilgan mashqlaringizni qayta bajaring',min:45}]},"final");
addDay({week:'Yakun',title:'Imtihonga tayyorgarlik (B1 formatida)',items:[{t:'Shadowing: 2 ta video',min:60},{t:'Übungsbuch 160: Prüfungsvorbereitung — imtihon tuzilishi',href:'#pages',min:30},{t:'Bitta Schreiben topshirig\'ini qayta yozib AI ga baholatish',min:45},{t:'Bitta Sprechen topshirig\'ini qayta yozib baholatish',min:45},{t:'Lug\'atimdagi barcha so\'zlar',href:'#words',min:30}]},"final");
window.PLAN=days;

const tot=days.length, lessonH=days.reduce((a,d)=>a+d.items.reduce((x,y)=>x+(y.min||0),0),0)/60;
window.PLAN_INFO=`<div class="card"><h3 style="margin-top:0">🧮 Hisob-kitob: necha kunda tugatasiz?</h3>
<p>Kitobda <b>12 ta bob</b> + <b>4 ta Plattform</b> (takrorlash) bor. Har bir bob: Kursbuch 10 bet, Übungsbuch 12 bet, 2–3 ta grammatika mavzusi + B Grammatik mashqlari, o'qish matnlari, yozish, gapirish va 80–120 ta yangi so'z.</p>
<dl class="kv"><dt>Kunlik vaqt</dt><dd>1 soat shadowing (2 × 30 daq video) + 2,5–3 soat dars = <b>3,5–4 soat</b></dd>
<dt>Bir bob</dt><dd>o'rtacha <b>${(days.filter(d=>d.ch&&!/Plattform/.test(d.title)).length/12).toFixed(1)} kun</b></dd>
<dt>Jami</dt><dd><b>${tot} o'quv kuni</b> ≈ ${Math.round(lessonH)} soat (≈ ${Math.ceil(tot/7)} hafta har kuni, yoki haftada 6 kun o'qisangiz ≈ ${Math.ceil(tot/6)} hafta)</dd></dl>
<p class="uz">Agar biror kun 4 soatdan ko'p vaqtingiz bo'lsa — keyingi kun vazifalarini boshlang; reja o'zi "bugungi kun"ni birinchi tugallanmagan kun deb hisoblaydi.</p></div>`;
window.HOME_HELP=`<div class="card"><h2 style="margin-top:0">📌 Saytdan qanday foydalanish</h2>${H.steps('**Kunlik reja** ochiladi → bugungi kun vazifalarini ketma-ket bajaring va belgilang.','**Shadowing:** videoni oching, 2–3 soniya orqada qolib diktor bilan **bir vaqtda** baland ovozda takrorlang. Avval subtitr bilan, keyin subtitrsiz.','**O\'qish matnlari:** tushunmagan so\'zni bosing → tarjima, artikl, kelishik va "nega dem?" tushuntirishi chiqadi. 🤖 tugmasi — AI aniq shu gap ichida tushuntiradi.','**Grammatika:** tushuntirishni o\'qing → mashqlarni bajaring → B Grammatik sahifalarini daftarda ishlang va javoblar bilan solishtiring.','**Yozish / Gapirish:** yozing yoki mikrofonga gapiring → AI ball qo\'yadi, xatolarni tushuntiradi.','**So\'zlar:** har bob oxirida har bir so\'z bilan gap tuzing — AI tekshiradi.')}</div>`;
})();
