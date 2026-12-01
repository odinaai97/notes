/* Gemini (Google AI Studio) bepul API bilan ishlash. Kalit faqat shu brauzerda (localStorage) saqlanadi. */
(function(){
const LS_KEY='b1_gemini_key', LS_MODEL='b1_gemini_model';
const DEFAULT_MODELS=['gemini-2.5-flash','gemini-flash-latest','gemini-2.0-flash','gemini-2.5-flash-lite'];
const API='https://generativelanguage.googleapis.com/v1beta';

const SYS = `Sen tajribali nemis tili o'qituvchisisan. O'quvchi o'zbek, B1 darajasini (Netzwerk neu B1 kitobi) o'rganmoqda.
Doim O'ZBEK tilida (lotin yozuvida), sodda va do'stona tushuntir. Nemischa misollarni nemischa yoz.
Grammatik atamalarni nemischa nomi bilan ber (Nominativ, Akkusativ, Dativ, Genitiv, Nebensatz va h.k.), lekin ma'nosini o'zbekcha tushuntir.
Xatolarni qattiq, lekin rag'batlantiruvchi tarzda ko'rsat. B1 darajasidan yuqori murakkab so'zlarni ishlatma.`;

/* ---- ChatGPT (OpenAI) — sayt Claude'dan tashqarida (masalan GitHub'da) ochilganda ---- */
const LS_OAI='b1_openai_key', LS_OAI_MODEL='b1_openai_model', LS_OAI_VOICE='b1_openai_voice';
const OAI_MODELS=['gpt-4o-mini','gpt-4.1-mini','gpt-4o','gpt-4.1'];
function oaiKey(){ try{ return (localStorage.getItem(LS_OAI)||'').trim(); }catch(e){ return ''; } }
function oaiModel(){ try{ return localStorage.getItem(LS_OAI_MODEL)||OAI_MODELS[0]; }catch(e){ return OAI_MODELS[0]; } }
function oaiErr(st,msg){
  if(st===401) return new Error("ChatGPT kaliti noto'g'ri. Sozlamalarda tekshiring.");
  if(st===429) return new Error(/quota|billing/i.test(msg)?"OpenAI hisobingizda pul tugagan yoki to'lov ulanmagan (platform.openai.com → Billing).":"Juda ko'p so'rov (429). Bir oz kutib qayta urinib ko'ring.");
  return new Error('ChatGPT xatosi '+st+': '+msg);
}
async function oaiTranscribe(b64,mime){
  const bin=atob(b64), u8=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
  const ext=/webm/.test(mime)?'webm':/ogg/.test(mime)?'ogg':/mp4|m4a|aac/.test(mime)?'m4a':/wav/.test(mime)?'wav':'webm';
  const fd=new FormData(); fd.append('file',new Blob([u8],{type:mime}),'audio.'+ext); fd.append('model','whisper-1'); fd.append('language','de');
  let r; try{ r=await fetch('https://api.openai.com/v1/audio/transcriptions',{method:'POST',headers:{Authorization:'Bearer '+oaiKey()},body:fd}); }catch(e){ throw new Error("Internet aloqasi yo'q yoki so'rov bloklandi."); }
  if(!r.ok){ let m=''; try{ m=(await r.json()).error?.message||''; }catch(e){} throw oaiErr(r.status,m); }
  return (await r.json()).text||'';
}
async function callOpenAI(parts,{json,temperature,sys}){
  let text=parts.filter(p=>p.text).map(p=>p.text).join('\n\n');
  const au=parts.find(p=>p.inline_data);
  if(au){ const tr=await oaiTranscribe(au.inline_data.data,au.inline_data.mime_type);
    text="O'quvchining nemischa og'zaki javobi (Whisper orqali matnga aylantirilgan; talaffuzni faqat matndan taxmin qiling):\n\""+tr+"\"\n\n"+text.replace("Yuqoridagi audio — o'quvchining nemischa javobi. Avval aytilganlarni so'zma-so'z nemischa yozib ol (transcript).","Transcript sifatida yuqoridagi matnni qaytaring."); }
  const body={model:oaiModel(),temperature,messages:[{role:'system',content:sys},{role:'user',content:text+(json?'\n\nFaqat bitta toza JSON qiymat qaytaring.':'')}]};
  if(json) body.response_format={type:'json_object'};
  let r; try{ r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+oaiKey()},body:JSON.stringify(body)}); }catch(e){ throw new Error("Internet aloqasi yo'q yoki so'rov bloklandi."); }
  if(!r.ok){ let m=''; try{ m=(await r.json()).error?.message||''; }catch(e){} throw oaiErr(r.status,m); }
  const d=await r.json(); const txt=d.choices?.[0]?.message?.content||'';
  if(!txt) throw new Error("ChatGPT bo'sh javob qaytardi.");
  if(json){ try{ let o=JSON.parse(txt.replace(/^```json\s*|```\s*$/g,'')); if(o&&!Array.isArray(o)){ const ks=Object.keys(o); if(ks.length===1&&Array.isArray(o[ks[0]])) o=o[ks[0]]; } return o; }catch(e){ return {raw:txt}; } }
  return txt;
}
/* ChatGPT ovozi (nemischa talaffuz) — Sozlamalarda yoqiladi */
const ttsCache=new Map(); let ttsAudio=null;
window.OAI_SPEAK=function(t,rate){
  let on=false; try{ on=localStorage.getItem(LS_OAI_VOICE)==='1'; }catch(e){}
  if(!on||!oaiKey()||IN_ART||!t) return false;
  const play=url=>{ try{ if(ttsAudio) ttsAudio.pause(); ttsAudio=new Audio(url); ttsAudio.playbackRate=Math.max(.6,Math.min(1.3,(rate||+(localStorage.getItem('b1_rate')||0.9))/0.9)); ttsAudio.play().catch(()=>{}); }catch(e){} };
  if(ttsCache.has(t)){ play(ttsCache.get(t)); return true; }
  fetch('https://api.openai.com/v1/audio/speech',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+oaiKey()},body:JSON.stringify({model:'gpt-4o-mini-tts',voice:'coral',input:t,instructions:'Sprich klares, natürliches Hochdeutsch in ruhigem Lerntempo.'})})
    .then(r=>{ if(!r.ok) throw 0; return r.blob(); }).then(b=>{ const u=URL.createObjectURL(b); ttsCache.set(t,u); play(u); })
    .catch(()=>{ try{ localStorage.setItem(LS_OAI_VOICE,'0'); }catch(e){} if(window.Reader) Reader.speak(t,rate); });
  return true;
};

function key(){ try{ return (localStorage.getItem(LS_KEY)||'').trim(); }catch(e){ return ''; } }
function model(){ try{ return localStorage.getItem(LS_MODEL)||DEFAULT_MODELS[0]; }catch(e){ return DEFAULT_MODELS[0]; } }

/* claude.ai Artifact ichida: Claude (sample), diktovka va TTS imkoniyatlari */
const IN_ART = !!(window.claude && typeof window.claude.use==='function');
let sampleFn=null, sampleChecked=false;
if(IN_ART){
  window.claude.use('sample').then(s=>{ sampleFn=s; sampleChecked=true; window.dispatchEvent(new Event('b1-ai')); }).catch(()=>{ sampleChecked=true; });
  window.claude.use('dictation').then(d=>{ window.__dict=d; if(d) window.dispatchEvent(new Event('b1-dict')); }).catch(()=>{});
  window.claude.use('tts').then(t=>{ window.__tts=t; }).catch(()=>{});
}
const CLAUDE_ERR={not_granted:'AI ga ruxsat berilmadi. Artifact menyusidagi «Permissions» dan ruxsat bering.',rate_limited:'Juda ko\'p so\'rov yoki limit tugadi. Bir oz kutib qayta urinib ko\'ring.',prompt_too_large:'Matn juda uzun. Qisqartiring.',refused:'AI bu so\'rovga javob bermadi.',cancelled:'Bekor qilindi.',session_expired:'Sessiya tugadi — sahifani yangilang.',sampling_disabled:'AI bu yerda o\'chirilgan.',invalid_json:'AI javobini o\'qib bo\'lmadi — qayta bosing.',empty_completion:'AI bo\'sh javob qaytardi — qayta bosing.',upstream_error:'AI xizmatida xato — qayta urinib ko\'ring.',queue_overflow:'Navbat to\'ldi — biroz kuting.'};
async function callClaude(parts,{json,sys}){
  const text=parts.filter(p=>p.text).map(p=>p.text).join('\n\n');
  const prompt=`${sys}\n\n${text}`;
  try{
    if(json){ return await sampleFn.json(prompt+'\n\nFaqat bitta toza JSON qiymat qaytaring, boshqa hech narsa yozmang.'); }
    const r=await sampleFn(prompt); return r.text;
  }catch(e){ throw new Error(CLAUDE_ERR[e&&e.code]||('AI xatosi: '+((e&&(e.code||e.message))||e))); }
}

async function call(parts, {json=false, temperature=0.4, sys=SYS}={}){
  if(sampleFn) return callClaude(parts,{json,sys});
  if(IN_ART && !sampleChecked){ await new Promise(r=>setTimeout(r,1500)); if(sampleFn) return callClaude(parts,{json,sys}); }
  if(!IN_ART && oaiKey()) return callOpenAI(parts,{json,temperature,sys});
  if(parts.some(p=>p.inline_data) && sampleFn) throw new Error('Audio bu rejimda qo\'llanmaydi');
  const k=key();
  if(!k) throw new Error('NOKEY');
  const body={
    systemInstruction:{parts:[{text:sys}]},
    contents:[{role:'user',parts}],
    generationConfig:{temperature, ...(json?{responseMimeType:'application/json'}:{})}
  };
  const tried=[]; let models=[model(),...DEFAULT_MODELS.filter(m=>m!==model())];
  let lastErr;
  models=[...models,...models]; let busy=0;
  for(let mi=0;mi<models.length;mi++){ const m=models[mi];
    if(mi===models.length/2){ if(!busy) break; await new Promise(res=>setTimeout(res,2500)); }
    tried.push(m);
    let r;
    try{
      r=await fetch(`${API}/models/${m}:generateContent?key=${encodeURIComponent(k)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    }catch(e){ throw new Error('Internet aloqasi yo\'q yoki so\'rov bloklandi.'); }
    if(r.ok){
      const d=await r.json();
      const txt=(d.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');
      if(!txt) throw new Error('Gemini bo\'sh javob qaytardi'+(d.promptFeedback?.blockReason?' ('+d.promptFeedback.blockReason+')':'')+'.');
      if(m!==model()) localStorage.setItem(LS_MODEL,m);
      if(json){ try{ return JSON.parse(txt.replace(/^```json\s*|```\s*$/g,'')); }catch(e){ return {raw:txt}; } }
      return txt;
    }
    let msg=''; try{ msg=(await r.json()).error?.message||''; }catch(e){}
    lastErr=new Error(`Gemini xatosi ${r.status}: ${msg}`);
    if(r.status===404 || (r.status===400 && /model/i.test(msg))) continue; // boshqa modelni sinash
    if(r.status===503 || r.status===500 || r.status===429){ busy++; lastErr = r.status===429 ? new Error('Bepul limit vaqtincha tugadi (429). 1 daqiqa kutib qayta urinib ko\'ring.') : new Error('Gemini serverlari hozir band ('+r.status+'). Bir necha daqiqadan keyin qayta urinib ko\'ring.'); continue; } // boshqa modelga o'tish
    if(false) throw new Error('Bepul limit vaqtincha tugadi (429). 1 daqiqa kutib qayta urinib ko\'ring. Sozlamalarda boshqa model (masalan, flash-lite) tanlash ham mumkin.');
    if(r.status===400 && /API key/i.test(msg)) throw new Error('API kalit noto\'g\'ri. Sozlamalarda tekshiring.');
    throw lastErr;
  }
  throw lastErr||new Error('Model topilmadi: '+tried.join(', '));
}

async function listModels(){
  const r=await fetch(`${API}/models?pageSize=200&key=${encodeURIComponent(key())}`);
  if(!r.ok) throw new Error('Modellar ro\'yxatini olib bo\'lmadi ('+r.status+')');
  const d=await r.json();
  return (d.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace('models/','')).filter(n=>/gemini/.test(n));
}

/* ---- Tayyor topshiriqlar ---- */
const EVAL_SCHEMA = `JSON formatida javob ber:
{"score": 0-100 butun son, "level": "A2/B1-/B1/B1+/B2", "summary": "2-3 gapli umumiy baho (o'zbekcha)",
 "errors": [{"wrong":"xato qism", "right":"to'g'ri varianti", "why":"nega xato — qoida bilan qisqa tushuntirish (o'zbekcha)"}],
 "good": ["yaxshi chiqqan narsalar (o'zbekcha)"],
 "improved": "matnning to'liq tuzatilgan va biroz yaxshilangan nemischa varianti",
 "tips": ["keyingi safar uchun 1-3 ta aniq maslahat (o'zbekcha)"]}`;

function evalWriting(task, text, extra=''){
  return call([{text:`TOPSHIRIQ (Schreiben): ${task}\n${extra?('Baholash mezonlari: '+extra+'\n'):''}\nO'QUVCHI MATNI:\n"""${text}"""\n\nMatnni B1 imtihoni (telc/Goethe B1 Schreiben) mezonlari bo'yicha baholang: topshiriqni bajarish, izchillik (bog'lovchilar), so'z boyligi, grammatika. Har bir grammatik va imlo xatosini alohida ko'rsating (artikl, kelishik, fe'l o'rni, qo'shimchalar).\n${EVAL_SCHEMA}`}],{json:true});
}
function evalSentence(word, uz, sentence, topic=''){
  return call([{text:`O'quvchi "${word}" (${uz}) so'zi bilan gap tuzdi${topic?` (mavzu: ${topic})`:''}:\n"${sentence}"\n\nTekshiring: 1) so'z to'g'ri ma'noda ishlatilganmi, 2) grammatika (artikl, kelishik, fe'l shakli va o'rni), 3) gap tabiiymi.\nJSON: {"score":0-10, "ok": true/false, "corrected":"to'g'ri varianti", "why":"qisqa tushuntirish o'zbekcha (1-3 gap)", "example":"shu so'z bilan yana bitta tabiiy B1 misol + o'zbekcha tarjimasi"}`}],{json:true,temperature:.3});
}
function evalSentencesBatch(items, topic=''){
  const list=items.map((x,i)=>`${i+1}. So'z: "${x.word}" (${x.uz}) — Gap: "${x.sentence}"`).join('\n');
  return call([{text:`O'quvchi har bir so'z bilan bittadan nemischa gap tuzdi${topic?` (mavzu: ${topic})`:''}:\n${list}\n\nHar bir gapni tekshiring: so'z to'g'ri ma'noda ishlatilganmi, grammatika (artikl, kelishik, fe'l shakli va o'rni, qo'shimchalar), gap tabiiymi.\nJSON massiv qaytaring, tartib saqlansin: [{"n":1, "score":0-10, "ok":true/false, "corrected":"to'g'ri varianti (agar to'g'ri bo'lsa o'zi)", "why":"qisqa tushuntirish o'zbekcha (1-2 gap)"}]`}],{json:true,temperature:.2});
}
function checkFree(lines, topic=''){
  const list=lines.map((x,i)=>`${i+1}. "${x}"`).join('\n');
  return call([{text:`O'quvchi o'zi tanlagan so'zlar bilan nemischa gaplar yozdi${topic?` (bob mavzusi: ${topic})`:''}:\n${list}\n\nHar bir gapni B1 darajasida tekshiring: grammatika (artikl, kelishik, fe'l shakli va o'rni, qo'shimchalar), so'zlar to'g'ri ma'noda ishlatilganmi, gap tabiiymi.\nJSON massiv qaytaring, tartib saqlansin: [{"n":1, "ok":true/false, "score":0-10, "corrected":"to'g'ri varianti (to'g'ri bo'lsa o'zi)", "why":"o'zbekcha qisqa izoh (1-2 gap): xato bo'lsa — qaysi qoida; to'g'ri bo'lsa — qanday qilib yanada tabiiy aytish mumkin"}]`}],{json:true,temperature:.2});
}
function evalSpeaking(task, audioB64, mime){
  return call([
    {inline_data:{mime_type:mime,data:audioB64}},
    {text:`TOPSHIRIQ (Sprechen): ${task}\n\nYuqoridagi audio — o'quvchining nemischa javobi. Avval aytilganlarni so'zma-so'z nemischa yozib ol (transcript). So'ng B1 Sprechen mezonlari bo'yicha baho ber: topshiriqni bajarish, ravonlik, so'z boyligi, grammatika, talaffuz.\nJSON: {"transcript":"...", "score":0-100, "level":"A2/B1-/B1/B1+", "summary":"...", "pronunciation":"talaffuz bo'yicha aniq kuzatuvlar (qaysi tovushlar, urg'u) o'zbekcha", "errors":[{"wrong":"...","right":"...","why":"..."}], "good":["..."], "improved":"shu fikrni B1 darajada qanday aytish mumkin (nemischa)", "tips":["..."]}`}
  ],{json:true});
}
function evalSpeakingText(task, transcript){
  return call([{text:`TOPSHIRIQ (Sprechen): ${task}\nO'quvchining og'zaki javobi (brauzer nutqni matnga aylantirgan, tinish belgilari bo'lmasligi mumkin):\n"""${transcript}"""\nB1 Sprechen mezonlari bo'yicha baholang.\nJSON: {"transcript":"...", "score":0-100, "level":"...", "summary":"...", "pronunciation":"(matndan taxmin qilib bo'lmasa bo'sh qoldiring)", "errors":[{"wrong":"...","right":"...","why":"..."}], "good":["..."], "improved":"...", "tips":["..."]}`}],{json:true});
}
function explainWord(word, sentence, title=''){
  return call([{text:`Matn: "${title}". Gap: "${sentence}"\nShu gapdagi "${word}" so'zini tushuntiring:\n1) tarjimasi (aynan shu gapdagi ma'nosi), 2) lug'aviy shakli (infinitiv / artikl+birlik+ko'plik), 3) GRAMMATIKA: agar artikl, olmosh, sifat yoki ot bo'lsa — qaysi kelishikda (Nominativ/Akkusativ/Dativ/Genitiv), jinsi va soni, va NEGA aynan shu kelishikda turibdi (qaysi predlog yoki fe'l talab qilyapti). Agar fe'l bo'lsa — zamoni, shaxsi, nega gapda shu o'rinda turgani (Nebensatz, Modalverb va h.k.). 4) gapning to'liq o'zbekcha tarjimasi.\nQisqa, aniq, markdown ishlatmasdan, 4 ta raqamlangan band bilan yozing.`}],{temperature:.2});
}
function explainSentence(sentence){
  return call([{text:`Gap: "${sentence}"\n1) O'zbekcha tarjimasi. 2) Gap tuzilishi: ega, fe'l (va uning o'rni), to'ldiruvchilar, kelishiklar. 3) Bu gapdagi eng muhim B1 grammatik hodisasi va qoidasi. Qisqa, raqamlangan bandlarda, markdown ishlatmasdan.`}],{temperature:.2});
}
function ask(q){ return call([{text:q}],{temperature:.5}); }

function checkTranslation(uz, de, model){
  return call([{text:`O'zbekcha gap: "${uz}"\nO'quvchining nemischa tarjimasi: "${de}"\nNamunaviy javob: "${model}"\nTarjima to'g'rimi? Ma'no va grammatikani tekshiring (namunadan farq qilsa ham to'g'ri bo'lishi mumkin).\nJSON: {"ok":true/false, "score":0-10, "corrected":"...", "why":"o'zbekcha qisqa izoh"}`}],{json:true,temperature:.2});
}
window.Gemini={key,model,call,inArtifact:()=>IN_ART,hasClaude:()=>!!sampleFn,ready:()=>!!sampleFn||(!IN_ART&&(!!key()||!!oaiKey())),provider:()=>sampleFn?'Claude':(!IN_ART&&oaiKey())?'ChatGPT':(!IN_ART&&key())?'Gemini':'',
  oaiKey,oaiModel,OAI_MODELS,setOaiKey:k=>localStorage.setItem(LS_OAI,k.trim()),setOaiModel:m=>localStorage.setItem(LS_OAI_MODEL,m),oaiVoice:()=>{try{return localStorage.getItem(LS_OAI_VOICE)==='1';}catch(e){return false;}},setOaiVoice:v=>localStorage.setItem(LS_OAI_VOICE,v?'1':'0'),listModels,evalWriting,evalSentence,evalSentencesBatch,checkFree,checkTranslation,evalSpeaking,evalSpeakingText,explainWord,explainSentence,ask,
  setKey:k=>localStorage.setItem(LS_KEY,k.trim()), setModel:m=>localStorage.setItem(LS_MODEL,m), DEFAULT_MODELS};
})();
