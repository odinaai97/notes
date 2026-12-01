/* Kontent yozish uchun qisqa yordamchilar. **x** → qalin, [[x]] → qizil (fe'l o'rni), __x__ → sariq marker */
/* localStorage ba'zan (maxfiy oyna, oldindan ko'rish) ishlamaydi — xotiradagi o'rinbosar */
(function(){ try{ const k='__b1t'; window.localStorage.setItem(k,'1'); window.localStorage.removeItem(k); }catch(e){
  const m={}; const shim={getItem:k=>(k in m?m[k]:null),setItem:(k,v)=>{m[k]=String(v);},removeItem:k=>{delete m[k];},clear:()=>{for(const k in m) delete m[k];}};
  try{ Object.defineProperty(window,'localStorage',{value:shim,configurable:true}); }catch(err){} } })();
(function(){
const fmt=s=>String(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\[\[(.+?)\]\]/g,'<span class="verb-end">$1</span>').replace(/__(.+?)__/g,'<span class="hl">$1</span>');
window.H={
  fmt,
  // H.ex('Nemischa gap | o\'zbekcha tarjima', ...)
  ex:(...items)=>'<ul class="examples">'+items.map(s=>{const i=s.indexOf(' | ');const de=i<0?s:s.slice(0,i), uz=i<0?'':s.slice(i+3);return `<li><span class="de">${fmt(de)}</span> <button class="iconbtn" style="padding:0 6px;font-size:.75rem" onclick="Reader.speak(this.parentElement.querySelector('.de').textContent)">🔊</button>${uz?`<span class="uz">${fmt(uz)}</span>`:''}</li>`;}).join('')+'</ul>',
  note:(t,cls='')=>`<div class="note ${cls}">${fmt(t)}</div>`,
  tip:t=>`<div class="note tip">💡 ${fmt(t)}</div>`,
  warn:t=>`<div class="note warn">⚠️ ${fmt(t)}</div>`,
  // H.tbl(['ustun1','ustun2'], [['a','b'],...], 'sarlavha')
  tbl:(head,rows,cap)=>`<div class="tbl-wrap"><table class="gt">${cap?`<caption>${cap}</caption>`:''}<thead><tr>${head.map(h=>`<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>i===0?`<th>${fmt(c)}</th>`:`<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  steps:(...a)=>'<ol class="steps">'+a.map(x=>`<li>${fmt(x)}</li>`).join('')+'</ol>',
  ul:(...a)=>'<ul>'+a.map(x=>`<li>${fmt(x)}</li>`).join('')+'</ul>',
  sol:(title,html)=>`<details><summary>✅ ${title||'Javoblar (Lösungen)'}</summary><div style="padding:8px 0">${fmt(html)}</div></details>`,
  say:(...words)=>'<div class="chips">'+words.map(w=>`<button class="iconbtn" onclick="Reader.speak('${w.replace(/'/g,"\\'")}')">🔊 ${w}</button>`).join('')+'</div>',
};
})();
