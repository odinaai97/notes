/* Grammatika jadvallari: artikllar, olmoshlar, sifat qo'shimchalari.
   Har bir jadval kataklari [case][gender] kalit bilan belgilanadi — reader.js kerakli katakni yoritadi. */
(function(){
const C = ['N','A','D','G'];
const CN = {N:'Nominativ',A:'Akkusativ',D:'Dativ',G:'Genitiv'};
const CQ = {N:'Kim? Nima? (ega)',A:'Kimni? Nimani? (to\'ldiruvchi)',D:'Kimga? Qayerda? (Dativ)',G:'Kimning? Nimaning?'};
const GN = {m:'maskulin (der)',f:'feminin (die)',n:'neutrum (das)',p:'ko\'plik (die)'};
const G = ['m','f','n','p'];

const DEF = {N:{m:'der',f:'die',n:'das',p:'die'},A:{m:'den',f:'die',n:'das',p:'die'},D:{m:'dem',f:'der',n:'dem',p:'den'},G:{m:'des',f:'der',n:'des',p:'der'}};
const INDEF = {N:{m:'ein',f:'eine',n:'ein',p:'—'},A:{m:'einen',f:'eine',n:'ein',p:'—'},D:{m:'einem',f:'einer',n:'einem',p:'—'},G:{m:'eines',f:'einer',n:'eines',p:'—'}};
const KEIN = {N:{m:'kein',f:'keine',n:'kein',p:'keine'},A:{m:'keinen',f:'keine',n:'kein',p:'keine'},D:{m:'keinem',f:'keiner',n:'keinem',p:'keinen'},G:{m:'keines',f:'keiner',n:'keines',p:'keiner'}};
const DIES = {N:{m:'dieser',f:'diese',n:'dieses',p:'diese'},A:{m:'diesen',f:'diese',n:'dieses',p:'diese'},D:{m:'diesem',f:'dieser',n:'diesem',p:'diesen'},G:{m:'dieses',f:'dieser',n:'dieses',p:'dieser'}};
const NOUN_EX = {m:'Mann',f:'Frau',n:'Kind',p:'Kinder'};
const NOUN_END = {N:{m:'',f:'',n:'',p:''},A:{m:'',f:'',n:'',p:''},D:{m:'',f:'',n:'',p:'n'},G:{m:'(e)s',f:'',n:'(e)s',p:''}};

// sifat qo'shimchalari
const ADJ_WEAK = {N:{m:'e',f:'e',n:'e',p:'en'},A:{m:'en',f:'e',n:'e',p:'en'},D:{m:'en',f:'en',n:'en',p:'en'},G:{m:'en',f:'en',n:'en',p:'en'}};
const ADJ_MIXED = {N:{m:'er',f:'e',n:'es',p:'en'},A:{m:'en',f:'e',n:'es',p:'en'},D:{m:'en',f:'en',n:'en',p:'en'},G:{m:'en',f:'en',n:'en',p:'en'}};
const ADJ_STRONG = {N:{m:'er',f:'e',n:'es',p:'e'},A:{m:'en',f:'e',n:'es',p:'e'},D:{m:'em',f:'er',n:'em',p:'en'},G:{m:'en',f:'er',n:'en',p:'er'}};

const PERS = [
 ['ich','mich','mir','men'],['du','dich','dir','sen'],['er','ihn','ihm','u (erkak)'],['sie','sie','ihr','u (ayol)'],['es','es','ihm','u (neytral)'],
 ['wir','uns','uns','biz'],['ihr','euch','euch','sizlar'],['sie','sie','ihnen','ular'],['Sie','Sie','Ihnen','Siz (hurmat)']];
const POSS = [['ich','mein','mening'],['du','dein','sening'],['er','sein','uning (erkak)'],['sie','ihr','uning (ayol)'],['es','sein','uning (neytral)'],['wir','unser','bizning'],['ihr','euer','sizlarning'],['sie','ihr','ularning'],['Sie','Ihr','Sizning']];
const REFL = [['ich','mich','mir'],['du','dich','dir'],['er/sie/es','sich','sich'],['wir','uns','uns'],['ihr','euch','euch'],['sie/Sie','sich','sich']];
const REL = {N:{m:'der',f:'die',n:'das',p:'die'},A:{m:'den',f:'die',n:'das',p:'die'},D:{m:'dem',f:'der',n:'dem',p:'denen'},G:{m:'dessen',f:'deren',n:'dessen',p:'deren'}};

function caseTable(data, opts={}){
  const hit = opts.hit || []; // [['D','m'],...]
  const isHit=(c,g)=>hit.some(h=>h[0]===c&&h[1]===g);
  let h = `<div class="tbl-wrap"><table class="gt">${opts.caption?`<caption>${opts.caption}</caption>`:''}<thead><tr><th></th>`;
  G.forEach(g=>h+=`<th class="${g}">${GN[g]}</th>`); h+='</tr></thead><tbody>';
  (opts.cases||C).forEach(c=>{
    h+=`<tr><th title="${CQ[c]}">${CN[c]}${opts.q?`<div class="uz" style="font-weight:400">${CQ[c]}</div>`:''}</th>`;
    G.forEach(g=>{
      let v = typeof data==='function'? data(c,g) : data[c][g];
      if(opts.noun && v!=='—') v = `<b>${v}</b> ${opts.adj?opts.adj+'<b>'+ (opts.adjData[c][g]) +'</b> ':''}${NOUN_EX[g]}${NOUN_END[c][g]?'<b>'+NOUN_END[c][g]+'</b>':''}`;
      h+=`<td class="${g}${isHit(c,g)?' hit':''}">${v}</td>`;
    });
    h+='</tr>';
  });
  return h+'</tbody></table></div>';
}
function adjTable(kind, opts={}){
  const map={weak:[ADJ_WEAK,c=>DEF[c],'aniq artikldan keyin (der/die/das, dieser, jeder, welcher...)'],
             mixed:[ADJ_MIXED,c=>INDEF[c],'noaniq artikldan keyin (ein, kein, mein, dein...)'],
             strong:[ADJ_STRONG,c=>({m:'',f:'',n:'',p:''}),'artiklsiz (nol artikl)']};
  const [end,art,cap]=map[kind]; const hit=opts.hit||[];
  const isHit=(c,g)=>hit.some(h=>h[0]===c&&h[1]===g);
  let h=`<div class="tbl-wrap"><table class="gt"><caption>${opts.caption||('Sifat qo\'shimchalari — '+cap)}</caption><thead><tr><th></th>`;
  G.forEach(g=>h+=`<th class="${g}">${GN[g]}</th>`); h+='</tr></thead><tbody>';
  C.forEach(c=>{h+=`<tr><th>${CN[c]}</th>`;G.forEach(g=>{
    let a=art(c)[g]; if(kind==='mixed'&&g==='p') a=KEIN[c].p;
    const ex={m:'gut',f:'schön',n:'neu',p:'alt'}[g];
    h+=`<td class="${g}${isHit(c,g)?' hit':''}">${a?a+' ':''}${ex}<b>-${end[c][g]}</b></td>`;});h+='</tr>';});
  return h+'</tbody></table></div>';
}
function persTable(opts={}){
  const hit=opts.hit||[]; // [[row,colIndex]]
  const isHit=(r,c)=>hit.some(h=>h[0]===r&&h[1]===c);
  let h='<div class="tbl-wrap"><table class="gt"><caption>Kishilik olmoshlari (Personalpronomen)</caption><thead><tr><th>Nominativ<div class="uz" style="font-weight:400;text-transform:none">kim?</div></th><th>Akkusativ<div class="uz" style="font-weight:400;text-transform:none">kimni?</div></th><th>Dativ<div class="uz" style="font-weight:400;text-transform:none">kimga?</div></th><th>o\'zbekcha</th></tr></thead><tbody>';
  PERS.forEach((r,i)=>{h+='<tr>';[0,1,2].forEach(c=>h+=`<td class="${isHit(i,c)?'hit':''}"><b>${r[c]}</b></td>`);h+=`<td class="uz">${r[3]}</td></tr>`;});
  return h+'</tbody></table></div>';
}
function possTable(opts={}){
  let h='<div class="tbl-wrap"><table class="gt"><caption>Egalik olmoshlari (Possessivartikel) — ein kabi turlanadi</caption><thead><tr><th>kishi</th><th>o\'zak</th><th>misol</th><th>o\'zbekcha</th></tr></thead><tbody>';
  POSS.forEach(r=>h+=`<tr><td>${r[0]}</td><td><b>${r[1]}</b>-</td><td class="de">${r[1]} Vater, ${r[1]}e Mutter, ${r[1]} Kind, ${r[1]}e Kinder</td><td class="uz">${r[2]}</td></tr>`);
  return h+'</tbody></table></div>';
}
function reflTable(opts={}){
  const hit=opts.hit||[]; const isHit=(r,c)=>hit.some(h=>h[0]===r&&h[1]===c);
  let h='<div class="tbl-wrap"><table class="gt"><caption>Qaytim olmoshlari (Reflexivpronomen)</caption><thead><tr><th>kishi</th><th>Akkusativ</th><th>Dativ</th></tr></thead><tbody>';
  REFL.forEach((r,i)=>h+=`<tr><td>${r[0]}</td><td class="${isHit(i,1)?'hit':''}"><b>${r[1]}</b></td><td class="${isHit(i,2)?'hit':''}"><b>${r[2]}</b></td></tr>`);
  return h+'</tbody></table></div>';
}
function prepTable(){
  return `<div class="tbl-wrap"><table class="gt"><caption>Predloglar va kelishiklar</caption><thead><tr><th>Kelishik</th><th>Predloglar</th><th>Eslab qolish</th></tr></thead><tbody>
  <tr><th>Akkusativ</th><td class="de"><b>durch, für, gegen, ohne, um, bis, entlang</b></td><td class="uz">"DOGFU" — <i>durch, ohne, gegen, für, um</i></td></tr>
  <tr><th>Dativ</th><td class="de"><b>aus, bei, mit, nach, seit, von, zu, gegenüber, ab, außer</b></td><td class="uz">"aus-bei-mit-nach-seit-von-zu" — qo'shiqdek yodlang</td></tr>
  <tr><th>Wechsel<br>(A yoki D)</th><td class="de"><b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b></td><td class="uz"><b>Wohin?</b> (harakat, qayerga) → Akkusativ<br><b>Wo?</b> (joy, qayerda) → Dativ</td></tr>
  <tr><th>Genitiv</th><td class="de"><b>wegen, trotz, während, statt, innerhalb, außerhalb</b></td><td class="uz">og'zaki nutqda ko'pincha Dativ bilan ham ishlatiladi</td></tr>
  </tbody></table></div>`;
}
function relTable(opts={}){ return caseTable(REL,Object.assign({caption:'Nisbiy olmoshlar (Relativpronomen)'},opts)); }

window.GT = {C,CN,CQ,GN,G,DEF,INDEF,KEIN,DIES,REL,ADJ_WEAK,ADJ_MIXED,ADJ_STRONG,PERS,POSS,REFL,
  caseTable, adjTable, persTable, possTable, reflTable, prepTable, relTable,
  def:(o)=>caseTable(DEF,Object.assign({caption:'Aniq artikl (bestimmter Artikel)',noun:true},o||{})),
  indef:(o)=>caseTable(INDEF,Object.assign({caption:'Noaniq artikl (unbestimmter Artikel)',noun:true},o||{})),
  kein:(o)=>caseTable(KEIN,Object.assign({caption:'Inkor artikli kein (egalik olmoshlari mein, dein... ham shunday)'},o||{})),
  dies:(o)=>caseTable(DIES,Object.assign({caption:'dieser / jeder / welcher / mancher / alle'},o||{})),
};
})();
