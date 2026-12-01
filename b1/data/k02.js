/* ===== 2-BOB: Das ist ja praktisch! ===== */
CHAPTERS[2]={
n:2, title:'Das ist ja praktisch!', uz:'Bu juda qulay! — texnika, ta\'mirlash, reklamatsiya, reklama',
kb:[18,27], ub:[18,29], bgPages:[50,51,105,106,107,161,162,197,198,207],
topics:['lassen + Infinitiv','deshalb / sodass / so … dass','Genitiv','wegen / trotz + Genitiv'],
intro:`<p>Bu bobda <b>kundalik texnika</b>, narsalarni <b>ta'mirlatish</b>, do'konda <b>buyumni qaytarish (reklamatsiya)</b>, "aqlli uy" (Smart Home) va <b>reklama</b> haqida gaplashamiz.</p>
<p><b>Grammatika:</b> 1) <b>lassen</b> — biror ishni boshqaga qildirish (<i>Ich lasse mein Handy reparieren</i>); 2) natija bildirish: <b>deshalb, deswegen, darum, daher, sodass, so … dass</b>; 3) <b>Genitiv</b> — «…ning» (<i>das Haus <b>der Familie</b></i>); 4) <b>wegen</b> va <b>trotz</b> + Genitiv.</p>`,
sections:[
{id:'k2-s1', kind:'read', ref:'KB 1', page:['kb',18], min:20, title:'Praktische Dinge — qulay buyumlar va slogan\'lar',
 html:`<p><b>1a:</b> Suratlarga qarang: yuk velosipedi (Lastenfahrrad), turib-o'tirib ishlash stoli (Steh-Sitz-Tisch), ovozli yordamchi (Sprachassistent), simsiz quloqchin (Funkkopfhörer), barmoq izi bilan ochiladigan eshik. Nima uchun ular qulay?</p>
 ${H.ex('Mit Funkkopfhörern kann man Musik hören und stört andere nicht. | Simsiz quloqchin bilan musiqa eshitish mumkin va boshqalarni bezovta qilmaysan.','Ein großer Vorteil ist, dass man kein Kabel benötigt. | Katta afzalligi — kabel kerak emas.')}
 <p><b>1b:</b> Slogan → surat. <b>2 (Hören):</b> Radiodagi odamlar nimadan foydalanadi va nega yoqadi (javoblar pastda).</p>`,
 text:`@1: Schlüssel vergessen? Das Problem kenne ich nicht!
~ Kalitni unutdingmi? Men bu muammoni bilmayman!

@2: Transport ohne Motor, praktisch für alle!
~ Motorsiz transport — hamma uchun qulay!

@3: Alles hören und keinen stören!
~ Hammasini eshit va hech kimni bezovta qilma!

@4: Der Rücken dankt!
~ Belingiz rahmat aytadi!

@5: Nie wieder Tasten drücken, meine Stimme ist genug!
~ Boshqa hech qachon tugma bosmayman — ovozim yetarli!`,
 notes:[{m:'ohne Motor',t:'<b>ohne + Akkusativ</b> — «…siz». der Motor → ohne (den) Motor; artiklsiz ham ishlatiladi.'},{m:'für alle',t:'<b>für + Akkusativ</b> — «… uchun».'},{m:'keinen stören',t:'<b>keinen</b> — bu yerda olmosh: «hech kimni» (Akkusativ, maskulin).'}],
 ex:[{t:'match',title:'1b — Slogan → buyum',items:[['1. Schlüssel vergessen?','E — Türöffner mit Fingerabdruck'],['2. Transport ohne Motor','A — Lastenfahrrad'],['3. Alles hören und keinen stören','C — Funkkopfhörer'],['4. Der Rücken dankt!','B — Steh-Sitz-Tisch'],['5. Nie wieder Tasten drücken','D — Sprachassistent']]}],
 after:`${H.sol('2-mashq (Hören) javoblari','**Türöffner mit Fingerabdruck:** kalitsiz eshik ochish — kalitni unutish muammo emas, sumka kerak emas.<br>**Steh-Sitz-Tisch:** turib ishlash mumkin — kechqurun kamroq charchaysan, bel kam og\'riydi.<br>**Lastenfahrrad:** xaridlar uchun joy, mashinadan arzon, ekologiya va sog\'liq uchun foydali.<br>**Sprachassistent:** musiqa qo\'yadi, gaplashadi, qiziqarli.<br>**Funkkopfhörer:** sifat zo\'r, kabel kerak emas, raqs uchun qulay (Silent Disco).')}`},

{id:'k2-s2', kind:'speak', ref:'KB 2c', page:['kb',19], min:15, title:'Siz uchun eng qulay 3 ta buyum',
 html:`${H.ex('Ich finde meine Smartwatch total praktisch, **weil** ich dort sofort alle Nachrichten lesen [[kann]]. Außerdem ist sie beim Sport toll. | Aqlli soatimni juda qulay deb bilaman, chunki unda barcha xabarlarni darhol o\'qiy olaman. Bundan tashqari, sportda ham zo\'r.')}`,
 prompt:'Welche drei Dinge finden Sie im Alltag besonders praktisch? Warum? Erzählen Sie 1–2 Minuten. Benutzen Sie weil, deshalb und „Ein großer Vorteil ist, dass …".',
 hints:['Ich finde … total praktisch, weil …','Ein großer Vorteil ist, dass …','Damit kann man …','Ohne … kann ich mir meinen Alltag nicht vorstellen.','Außerdem …']},

{id:'k2-s3', kind:'read', ref:'KB 3a–c', page:['kb',20], min:30, title:'Reparieren oder neu kaufen? — maqola',
 html:`<p><b>3a:</b> Kim yangi buyum sotib oladi, kim o'zi ta'mirlaydi, kim ta'mirlatadi? <b>3b:</b> Sabablarini belgilang. <b>3c:</b> Rasmlarni grammatika jadvaliga moslang.</p>`,
 text:`# Reparieren oder neu kaufen?
Ständig kommen neue Produkte auf den Markt. Und ständig geht irgendetwas kaputt: mal die Waschmaschine, mal das Handy, mal der Staubsauger. Dann steht man vor der Frage: Lässt man das kaputte Gerät reparieren oder kauft man gleich ein neues und moderneres Produkt?
~ Bozorga doim yangi mahsulotlar chiqadi. Va doim nimadir buziladi: goh kir yuvish mashinasi, goh telefon, goh changyutgich. Keyin savol oldida turasan: buzilgan qurilmani ta'mirlatasanmi yoki darhol yangi, zamonaviyroq mahsulot sotib olasanmi?

@Makoto M., 45: Warum sollte jemand mein Handy reparieren, wenn es kaputt ist? Das ist wirklich teuer und lohnt sich nicht. Da schaffe ich mir lieber gleich ein neues Handy an und habe dann sogar noch ein moderneres und technisch besseres Gerät. Ich finde, das ist sinnvoller und gilt für alle Produkte. Außerdem gibt es oft auch Sonderangebote.
~ Telefonim buzilsa, nega kimdir uni ta'mirlashi kerak? Bu rostdan qimmat va arzimaydi. Undan ko'ra darhol yangi telefon olaman va hatto zamonaviyroq, texnik jihatdan yaxshiroq qurilmaga ega bo'laman. Menimcha, bu oqilonaroq va barcha mahsulotlarga taalluqli. Bundan tashqari, ko'pincha chegirmalar ham bo'ladi.

@Lisana P., 34: Also, wenn bei uns zu Hause etwas kaputtgeht, repariere ich es immer selbst. Heute findet man im Internet zu jedem Problem ein Video mit einer Anleitung, wie man etwas repariert. So kann man kleine Reparaturen selbst machen. Eine Reparatur in der Werkstatt kostet auch immer viel Geld, deshalb versuche ich es lieber selbst. Und es macht Spaß!
~ Xullas, uyimizda nimadir buzilsa, doim o'zim ta'mirlayman. Bugun internetda har bir muammo bo'yicha qanday ta'mirlash haqida yo'riqnomali video topasan. Shunday qilib kichik ta'mirlarni o'zing qila olasan. Ustaxonada ta'mirlash doim ko'p pul turadi, shuning uchun o'zim urinib ko'rishni afzal ko'raman. Va bu qiziqarli!

@Caroline K., 27: Es ist normal, dass Geräte kaputtgehen. Aber man sollte nicht immer sofort ein neues kaufen. Ich lasse kaputte Geräte immer reparieren. Mein Handy ist z. B. letzte Woche heruntergefallen und ich habe es im Handyladen reparieren lassen. Die Reparatur hat bloß 80 Euro gekostet. Ein neues Handy ist viel teurer. Und für die Umwelt ist es auch besser.
~ Qurilmalarning buzilishi normal holat. Lekin har doim darhol yangisini sotib olmaslik kerak. Men buzilgan qurilmalarni doim ta'mirlataman. Masalan, telefonim o'tgan hafta yerga tushib ketdi va uni telefon do'konida ta'mirlatdim. Ta'mir atigi 80 yevro turdi. Yangi telefon ancha qimmatroq. Va atrof-muhit uchun ham yaxshiroq.`,
 notes:[{m:'Lässt man das kaputte Gerät reparieren',t:'<b>lassen + Infinitiv</b>: biror ishni <b>boshqa odamga qildirish</b>. «man lässt reparieren» — ta\'mirlatasan (o\'zing emas, usta qiladi).'},{m:'lohnt sich nicht',t:'<b>sich lohnen</b> — arzimoq, foydali bo\'lmoq. «Das lohnt sich nicht» — bunga arzimaydi.'},{m:'schaffe ich mir lieber gleich ein neues Handy an',t:'<b>sich (D) etwas anschaffen</b> — o\'ziga biror narsa sotib olmoq (ajraladigan fe\'l: schaffe … an).'},{m:'deshalb versuche ich',t:'<b>deshalb</b> + fe\'l (versuche) + ega (ich) — natija: «shuning uchun».'},{m:'Ich lasse kaputte Geräte immer reparieren',t:'<b>lassen</b> tuslanadi (ich lasse), <b>reparieren</b> infinitivda gap oxirida.'},{m:'reparieren lassen',t:'<b>Perfekt</b>da: <i>ich habe … reparieren <b>lassen</b></i> — ikki infinitiv! (❌ gelassen emas).'}],
 ex:[{t:'mc',title:'3a — Kim?',items:[{q:'… kauft immer ein neues und besseres Gerät.',o:['Makoto','Lisana','Caroline'],a:0},{q:'… repariert kaputte Geräte selbst.',o:['Makoto','Lisana','Caroline'],a:1},{q:'… lässt kaputte Geräte reparieren.',o:['Makoto','Lisana','Caroline'],a:2}]}]},

{id:'k2-g1', kind:'grammar', ref:'KB 3c–e', page:['kb',20], min:40, title:'lassen + Infinitiv — «qildirmoq»',
 html:()=>`
 <p>O'zbek tilida «sochimni <b>oldirdim</b>», «mashinani <b>yuvdirdim</b>», «telefonni <b>ta'mirlatdim</b>» deymiz — ishni boshqa odam qiladi. Nemis tilida buning uchun <b>lassen + Infinitiv</b> ishlatiladi.</p>
 ${H.tbl(['Kim qiladi?','Nemischa','O\'zbekcha'],[['o\'zi','Sie **repariert** ihr Handy.','U telefonini o\'zi ta\'mirlaydi.'],['boshqa odam (usta)','Sie **lässt** ihr Handy **reparieren**.','U telefonini ta\'mirlatadi.'],['o\'tgan zamon (Perfekt)','Sie **hat** ihr Handy reparieren **lassen**.','U telefonini ta\'mirlatdi.']],'lassen + Infinitiv')}
 <h4>lassen tuslanishi (kuchli fe'l: a → ä)</h4>
 ${H.tbl(['Shaxs','lassen','Shaxs','lassen'],[['ich','lasse','wir','lassen'],['du','**lässt**','ihr','lasst'],['er/sie/es','**lässt**','sie/Sie','lassen']])}
 <h4>So'z tartibi</h4>
 ${H.note('**lassen** — 2-o\'rinda (tuslangan), **ikkinchi fe\'l** — infinitivda, gap oxirida. Perfektda: **haben + … + Infinitiv + lassen** (ikki infinitiv!).')}
 ${H.ex('Ich **lasse** mir die Haare [[schneiden]]. | Sochimni oldiraman (sartaroshda).','**Lässt** du dein Fahrrad [[reparieren]]? — Nein, ich mache das selbst. | Velosipedingni ta\'mirlatasanmi? — Yo\'q, o\'zim qilaman.','Wir **haben** die Wohnung streichen [[lassen]]. | Kvartirani bo\'yatdik.','Ich **möchte** meinen Mantel reinigen [[lassen]]. | Paltomni tozalatmoqchiman.')}
 ${H.tip('**lassen** ning boshqa ma\'nolari ham bor: «qoldirmoq» (*Ich lasse das Handy zu Hause* — telefonni uyda qoldiraman) va «ruxsat bermoq» (*Lass mich schlafen!* — Uxlashimga qo\'y!). lassen dan keyin **zu ishlatilmaydi**!')}`,
 ex:[
  {t:'gap',title:'lassen ning to\'g\'ri shakli',items:['Ich {lasse} mein Auto in der Werkstatt reparieren.','{Lässt} du deine Haare beim Friseur schneiden?','Herr Mair {lässt} sein Auto waschen.','Wir {lassen} die Wohnung putzen.','{Lasst} ihr eure Fotos für die Bewerbung machen?','Meine Eltern {lassen} ihre Fenster putzen.']},
  {t:'order',title:'Selbst oder lassen? (3e)',instr:'Berilgan so\'zlardan gap tuzing.',items:[
   {w:'Herr Mair / putzen / sein Auto / selbst — aber: reparieren lassen',a:'Herr Mair putzt sein Auto selbst, aber er lässt es reparieren.||Herr Mair putzt sein Auto selbst. Aber er lässt sein Auto reparieren.'},
   {w:'ich / lassen / die Haare / schneiden / beim Friseur',a:'Ich lasse mir beim Friseur die Haare schneiden.||Ich lasse die Haare beim Friseur schneiden.||Ich lasse beim Friseur die Haare schneiden.'},
   {w:'wir / haben / die Fenster / putzen / lassen (Perfekt)',a:'Wir haben die Fenster putzen lassen.'},
   {w:'ich / haben / ein Virenprogramm / installieren / lassen (Perfekt)',a:'Ich habe ein Virenprogramm installieren lassen.'}]},
  {t:'trans',title:'Tarjima qiling',items:[{uz:'Men mashinamni yuvdiraman.',a:'Ich lasse mein Auto waschen.'},{uz:'Sen kvartirangni bo\'yatyapsanmi?',a:'Lässt du deine Wohnung streichen?'},{uz:'U (ayol) kiyimini tiktirdi. (Perfekt)',a:'Sie hat ein Kleid nähen lassen.||Sie hat ihr Kleid nähen lassen.'}]}],
 bg:{title:'1.2.3 Modalverbähnliche Verben (lassen)',pages:[50,51],ex:'lassen mashqlari'}},

{id:'k2-s4', kind:'speak', ref:'KB 3d–e', page:['kb',20], min:15, title:'Nimani o\'zingiz qilasiz, nimani qildirasiz?',
 html:`<p>Kitobdagi iboralar: <i>das Fahrrad reparieren | neue Programme installieren | die Wohnung putzen | den Mantel reinigen | das Auto waschen | Fotos für eine Bewerbung machen | die Wohnung streichen | die Haare schneiden | einen Knopf an die Hose nähen</i></p>`,
 prompt:'Was machen Sie selbst? Was lassen Sie machen? Erzählen Sie über mindestens 6 Dinge (Fahrrad, Programme, Wohnung, Mantel, Auto, Haare …). Benutzen Sie: Ich mache … selbst, weil … / Ich lasse … , weil … / Letztes Jahr habe ich … lassen.',
 hints:['Ich repariere mein Fahrrad selbst, weil das nicht schwer ist.','Ich lasse mir die Haare beim Friseur schneiden.','Die Wohnung putze ich selbst, aber streichen lasse ich sie.','Letzten Monat habe ich meinen Mantel reinigen lassen.']},

{id:'k2-s5', kind:'listen', ref:'KB 4a–b', page:['kb',21], min:15, title:'Ich möchte das umtauschen — texnik aksessuarlar',
 html:`${H.tbl(['Nemischa','O\'zbekcha'],[['die Powerbank','tashqi akkumulyator (powerbank)'],['der Kopfhörer','quloqchin'],['das Ladekabel','zaryad kabeli'],['der Lautsprecher','karnay (kolonka)'],['der USB-Stick','fleshka']])}
 <p><b>4b (Hören) — javoblar:</b> 1C (Tarikning akkumulyatori tez-tez bo'shab qoladi, <b>shuning uchun</b> powerbank sotib olmoqchi), 2E (Marlaning quloqchini ishlamaydi, <b>shuning uchun</b> ta'mirlatmoqchi), 3B (Maxning karnayi ishlamaydi, <b>shu sababli</b> almashtirmoqchi), 4A (Fabioning kabeli shunchalik eskiki, endi yaxshi ishlamaydi), 5D (Elena fleshkasini yo'qotdi, <b>natijada</b> yangisini olishi kerak).</p>`,
 ex:[{t:'match',title:'4b — gap qismlarini moslang',items:[['1. Tariks Handyakku ist oft leer,','darum will er eine Powerbank kaufen.'],['2. Marlas Kopfhörer funktioniert nicht,','deswegen will sie ihn reparieren lassen.'],['3. Max\' Lautsprecher geht nicht,','daher will er ihn umtauschen.'],['4. Fabios Ladekabel ist so alt,','dass es nicht mehr richtig funktioniert.'],['5. Elena hat ihren Stick verloren,','sodass sie einen neuen besorgen muss.']]}]},

{id:'k2-g2', kind:'grammar', ref:'KB 4c–d', page:['kb',21], min:45, title:'Natija bildirish: deshalb / deswegen / darum / daher, sodass, so … dass',
 html:()=>`
 <p>1-bobda <b>weil</b> (sabab) ni o'rgandik. Endi teskarisi — <b>natija</b> (Folge): «… shuning uchun …».</p>
 ${H.ex('Tarik ist viel unterwegs. → **Grund** (sabab)','Er braucht eine Powerbank. → **Folge** (natija)')}
 <h4>1) deshalb / deswegen / darum / daher — Hauptsatz (oddiy gap)</h4>
 <p>To'rttalasining ma'nosi bir xil: «shuning uchun». Ular <b>1-o'rinda</b> turadi, keyin darhol <b>fe'l</b>, keyin ega:</p>
 ${H.tbl(['Gap 1','1-o\'rin','2: fe\'l','ega','qolgani'],[['Tarik ist viel unterwegs,','**darum**','**braucht**','er','eine Powerbank.'],['Mein Handy ist alt,','**deshalb**','**will**','ich','ein neues kaufen.'],['Ich habe kein Geld,','**deswegen**','**bleibe**','ich','zu Hause.']],'deshalb + FE\'L + ega')}
 ${H.warn('Eng ko\'p xato: ❌ *deshalb ich will…* — ✅ *deshalb **will** ich …*. deshalb dan keyin **fe\'l** keladi!')}
 <h4>2) sodass — Nebensatz (fe'l oxirida)</h4>
 ${H.ex('Online gibt es keine Beratung, **sodass** Tarik lieber ins Geschäft [[geht]]. | Onlayn maslahat yo\'q, shuning uchun Tarik do\'konga borishni afzal ko\'radi.','Elena hat ihren Stick verloren, **sodass** sie einen neuen besorgen [[muss]]. | Elena fleshkasini yo\'qotdi, natijada yangisini olishi kerak.')}
 <h4>3) so + sifat + dass — «shunchalik …ki»</h4>
 ${H.ex('Der Kopfhörer war **so teuer, dass** sie lange sparen [[musste]]. | Quloqchin shunchalik qimmat ediki, u uzoq pul yig\'ishga majbur bo\'ldi.','Ich habe das Lied **so oft** gehört, **dass** ich es auswendig [[kann]]. | Qo\'shiqni shunchalik ko\'p eshitdimki, yoddan bilaman.')}
 ${H.tbl(['','Turi','Fe\'l o\'rni','Misol'],[['deshalb, deswegen, darum, daher','Hauptsatz','1-o\'rindan keyin darhol','…, darum **braucht** er …'],['sodass','Nebensatz','oxirida','…, sodass er … **braucht**.'],['so + Adj. … dass','Nebensatz','oxirida','so teuer, dass sie … **musste**.']],'Xulosa')}
 ${H.tip('Solishtiring: **weil** = sabab ← | **deshalb** = natija →. <br>*Ich bin krank, **deshalb** bleibe ich zu Hause.* = *Ich bleibe zu Hause, **weil** ich krank bin.*')}`,
 ex:[
  {t:'order',title:'deshalb bilan birlashtiring (ÜB 4a)',items:[
   {w:'Mein Handy ist alt. Ich will ein neues kaufen. (deshalb)',a:'Mein Handy ist alt, deshalb will ich ein neues kaufen.'},
   {w:'Ich brauche mehr Informationen. Ich recherchiere im Internet. (darum)',a:'Ich brauche mehr Informationen, darum recherchiere ich im Internet.'},
   {w:'Ich habe meinen Schlüssel vergessen. Ich habe bei den Nachbarn geklingelt. (deswegen)',a:'Ich habe meinen Schlüssel vergessen, deswegen habe ich bei den Nachbarn geklingelt.'},
   {w:'Ich will niemanden stören. Ich höre Musik mit Kopfhörer. (daher)',a:'Ich will niemanden stören, daher höre ich Musik mit Kopfhörer.'}]},
  {t:'order',title:'sodass va so … dass (ÜB 4c)',items:[
   {w:'Marias Herd ist sehr alt. Sie kauft ein neues Gerät im Internet. (so … dass)',a:'Marias Herd ist so alt, dass sie ein neues Gerät im Internet kauft.'},
   {w:'Sie kann nicht mehr zu Hause kochen. Sie muss Essen bestellen. (sodass)',a:'Sie kann nicht mehr zu Hause kochen, sodass sie Essen bestellen muss.'},
   {w:'Das Essen schmeckt super. Sie bestellt fast täglich dort. (so … dass)',a:'Das Essen schmeckt so super, dass sie fast täglich dort bestellt.'}]},
  {t:'mc',title:'To\'g\'ri variantni tanlang',items:[
   {q:'Ich brauche ein neues Handy, deswegen ___ .',o:['ich spare Geld','spare ich Geld','ich Geld spare'],a:1},
   {q:'Mein Computer ist kaputt, sodass ich nicht ___ .',o:['arbeiten kann','kann arbeiten','kann ich arbeiten'],a:0},
   {q:'Der Film war ___ langweilig, dass ich eingeschlafen bin.',o:['so','sodass','deshalb'],a:0},
   {q:'Es regnet, ___ nehme ich den Bus.',o:['weil','darum','sodass'],a:1}]}],
 bg:{title:'8.1.2 Konjunktionaladverbien + 8.2.4 Konsekutive Nebensätze',pages:[197,198,207],ex:'deshalb/sodass mashqlari'}},

{id:'k2-s6', kind:'speak', ref:'KB 5', page:['kb',21], min:25, title:'Reklamatsiya: do\'konda buyumni qaytarish',
 html:`<p><b>5a javob:</b> Max karnayni almashtirmoqchi (qaytarmoqchi).</p>
 ${H.tbl(['Mijoz (Kunde)','Sotuvchi (Verkäufer)'],[
  ['… funktioniert nicht (richtig). <span class="uz">— … (to\'g\'ri) ishlamayapti.</span>','Kann ich Ihnen helfen? <span class="uz">— Yordam bera olamanmi?</span>'],
  ['… ist kaputt. <span class="uz">— … buzilgan.</span>','Was ist denn das Problem? <span class="uz">— Muammo nimada?</span>'],
  ['Ich bin mit … leider gar nicht zufrieden.','Kann ich … bitte mal sehen?'],
  ['Ich möchte … umtauschen. <span class="uz">— … ni almashtirmoqchiman.</span>','Haben Sie … kontrolliert / geladen?'],
  ['Kann ich … zurückgeben? <span class="uz">— … ni qaytarsam bo\'ladimi?</span>','Haben Sie den Kassenzettel noch? <span class="uz">— Chek hali bormi?</span>'],
  ['Ich habe die Quittung noch.','Möchten Sie ein neues Gerät oder das Geld zurück?'],
  ['Ich habe noch ein Jahr Garantie.','Haben Sie noch Garantie?']])}`,
 prompt:'Rollenspiel (Situation A): Sie haben letzte Woche eine Powerbank gekauft. Sie lädt nicht, obwohl das Kabel in Ordnung ist. Sie möchten sie umtauschen und eine neue Powerbank bekommen. Spielen Sie das Gespräch mit dem Verkäufer (sprechen Sie beide Rollen): Problem beschreiben, Fragen des Verkäufers beantworten (richtig angeschlossen? Kabel getestet? Kassenzettel?), Lösung finden.',
 hints:['Guten Tag, ich habe letzte Woche diese Powerbank gekauft.','Leider funktioniert sie nicht richtig — sie lädt nicht.','Ja, ich habe sie richtig angeschlossen und das Kabel getestet.','Hier ist der Kassenzettel.','Ich möchte die Powerbank umtauschen.','Vielen Dank für Ihre Hilfe!']},

{id:'k2-s7', kind:'read', ref:'KB 6', page:['kb',22], min:35, title:'Smartes Wohnen — aqlli uy',
 html:`<p><b>6a:</b> Smart-texnologiyali uy nima qila oladi? <b>6b:</b> Maqolani o'qing va imkoniyatlarni yozing. <b>6c:</b> Genitiv qoidasini o'qing va gaplarni to'ldiring.</p>${H.tip('Matnda ko\'p <b>Genitiv</b> bor: <i>des Hauses, der Gäste, des Kühlschranks…</i> — ularni bosib qarang!')}`,
 text:`# Smartes Wohnen
Neue Technik verändert das Wohnen. Vielleicht nutzen Sie bereits „smarte" Geräte zu Hause? Wir haben eine Familie besucht, die ihr Zuhause zu einem echten Smart Home gemacht hat.
~ Yangi texnika yashash tarzini o'zgartiryapti. Balki siz uyda allaqachon «aqlli» qurilmalardan foydalanayotgandirsiz? Biz uyini haqiqiy «aqlli uy»ga aylantirgan bir oilaga tashrif buyurdik.

Wir klingeln an der Tür von Familie Singer in einem Neubau in Berlin. Die Bewohner des Hauses sehen in jedem Raum auf einem Bildschirm, wer vor der Tür steht. Wenn der Besucher hereinkommen soll, öffnen sie die Haustür durch Berühren des Bildschirms. Wenn niemand zu Hause ist, kann man eine Videonachricht aufnehmen. Herr und Frau Singer bekommen die Nachrichten der Gäste direkt auf ihr Handy. Mit dem Handy können die Bewohner auch den Inhalt des Kühlschranks kontrollieren. Sie sehen, was da ist und was sie noch kaufen müssen.
~ Berlindagi yangi binoda Zinger oilasining eshigini chalamiz. Uy aholisi har bir xonada ekranda eshik oldida kim turganini ko'radi. Agar mehmon kirishi kerak bo'lsa, ular ekranga tegib kirish eshigini ochishadi. Uyda hech kim bo'lmasa, video-xabar yozib qoldirish mumkin. Janob va xonim Zinger mehmonlarning xabarlarini to'g'ridan-to'g'ri telefonlariga olishadi. Telefon bilan aholi muzlatgich ichidagini ham nazorat qila oladi. Nima borligini va yana nima sotib olishlari kerakligini ko'rishadi.

Im Flur des Hauses fällt ein großer Monitor auf. „Alle haben ja einen anderen Tagesablauf und hier findet der Austausch der Informationen statt", erklärt Frau Singer. „Das ist die Zentrale der Familie", lacht sie. Wenn man die Tür öffnet, sieht man sofort die Nachrichten der Mitbewohner. Auch das Wohnzimmer ist keine Ausnahme, auch hier gibt es neue Technologie. An der Wand hängt ein großes Bild. Wenn man genau hinsieht, bemerkt man, dass das Bild gleichzeitig ein Bildschirm ist. Frau Singer klickt auf ihr Handy und die Anzeige des Bildschirms und das Licht der Lampen verändern sich – die Atmosphäre des Raums wirkt komplett anders. „Die Farbe des Lichts und die Bilder hier im Wohnzimmer kann jeder in der Familie an die eigene Stimmung anpassen." Im Haus kann man fast alles über eine App steuern: die Heizung, die Jalousien und die Alarmanlage – so fühlen sich die Singers vor Einbrüchen sicher. Die Nutzung der App ist einfach und die ganze Familie verwendet sie gern und oft.
~ Uyning dahlizida katta monitor ko'zga tashlanadi. «Hammaning kun tartibi har xil, ma'lumot almashinuvi shu yerda bo'ladi», — tushuntiradi xonim Zinger. «Bu oilaning markazi», — deb kuladi u. Eshikni ochishing bilan darhol birga yashovchilarning xabarlarini ko'rasan. Mehmonxona ham istisno emas, bu yerda ham yangi texnologiya bor. Devorda katta rasm osilgan. Yaxshilab qarasang, rasm bir vaqtning o'zida ekran ekanini sezasan. Xonim Zinger telefonini bosadi va ekrandagi tasvir hamda chiroqlarning yorug'ligi o'zgaradi — xonaning muhiti butunlay boshqacha bo'lib qoladi. «Yorug'lik rangini va mehmonxonadagi rasmlarni oiladagi har kim o'z kayfiyatiga moslashtira oladi.» Uyda deyarli hamma narsani ilova orqali boshqarish mumkin: isitish, jalyuzi va signalizatsiya — shuning uchun Zingerlar o'zlarini o'g'rilikdan xavfsiz his qilishadi. Ilovadan foydalanish oson va butun oila undan mamnuniyat bilan tez-tez foydalanadi.`,
 notes:[{m:'die ihr Zuhause zu einem echten Smart Home gemacht hat',t:'<b>Relativsatz</b> (nisbiy gap): <i>die</i> = eine Familie. Fe\'l oxirida: gemacht <b>hat</b>.'},{m:'des Hauses',t:'<b>Genitiv</b>: das Haus → <b>des Hauses</b> (bir bo\'g\'inli ot → <b>-es</b>). «uyning».'},{m:'des Bildschirms',t:'Genitiv: der Bildschirm → <b>des Bildschirms</b> (ko\'p bo\'g\'inli → <b>-s</b>).'},{m:'der Gäste',t:'Genitiv ko\'plik: die Gäste → <b>der Gäste</b> (otga qo\'shimcha qo\'shilmaydi).'},{m:'des Kühlschranks',t:'der Kühlschrank → des Kühlschrank<b>s</b>: «muzlatgichning ichidagi».'},{m:'der Familie',t:'Genitiv feminin: die Familie → <b>der Familie</b> (otga qo\'shimcha qo\'shilmaydi).'},{m:'fällt ein großer Monitor auf',t:'<b>auffallen</b> — ko\'zga tashlanmoq (ajraladigan: fällt … auf).'},{m:'findet der Austausch der Informationen statt',t:'<b>stattfinden</b> — bo\'lib o\'tmoq (ajraladigan: findet … statt).'},{m:'des Raums',t:'der Raum → des Raum<b>s</b> yoki des Raum<b>es</b> — ikkalasi ham to\'g\'ri.'},{m:'an die eigene Stimmung anpassen',t:'<b>anpassen an + Akkusativ</b> — … ga moslashtirmoq.'}],
 ex:[{t:'gap',title:'6c — Genitiv bilan to\'ldiring',items:['Familie Singer kann in jedem Raum sehen, wer zu Besuch kommt. Die Bewohner {des Hauses} sehen alles auf dem Bildschirm.','Die Tür kann man durch das Berühren {des Bildschirms} öffnen.','Auf dem Bildschirm im Flur sieht man die Nachrichten {der Mitbewohner}.','Man kann die Atmosphäre {des Raums|des Raumes} durch Licht ändern.','Familie Singer ist mit der Nutzung {der App} zufrieden.']}]},

{id:'k2-g3', kind:'grammar', ref:'KB 6c–d', page:['kb',22], min:45, title:'Genitiv — «kimning? nimaning?»',
 html:()=>`
 <p><b>Genitiv</b> — egalikni bildiradi, o'zbekchadagi <b>«-ning»</b> qo'shimchasiga to'g'ri keladi. Savoli: <b>Wessen?</b> (Kimning?).</p>
 ${H.ex('das Haus **der Familie** | oilaning uyi','der Inhalt **des Kühlschranks** | muzlatgichning ichidagisi','die Nachrichten **der Gäste** | mehmonlarning xabarlari')}
 ${H.warn('**So\'z tartibi teskari!** O\'zbekchada: *oila**ning** uyi* (egasi oldin). Nemischada: *das Haus **der Familie*** (egasi **keyin**).')}
 ${GT.caseTable(GT.DEF,{caption:'Genitiv — aniq artikl va ot',noun:true,cases:['N','G'],hit:[['G','m'],['G','f'],['G','n'],['G','p']]})}
 ${H.tbl(['','maskulin','neutrum','feminin','ko\'plik'],[['aniq','**des** Raum**es**','**des** Zimmer**s**','**der** Familie','**der** Gäste'],['noaniq','**eines** Raum**es**','**eines** Zimmer**s**','**einer** Familie','—'],['kein','**keines** Raum**es**','**keines** Zimmer**s**','**keiner** Familie','**keiner** Gäste'],['mein','**meines** Raum**es**','**meines** Zimmer**s**','**meiner** Familie','**meiner** Gäste']],'Genitiv artikllari')}
 <h4>Qoidalar</h4>
 ${H.steps('**Maskulin va neutrum** otlar Genitivda **-s** yoki **-es** oladi: des Vater**s**, des Auto**s**.','**Bir bo\'g\'inli** otlar ko\'pincha **-es** oladi: des Haus**es**, des Mann**es**, des Tag**es**. **-s, -ß, -z, -x** bilan tugasa — doim **-es**: des Bus**ses**, des Platz**es**.','**Feminin va ko\'plik** otlar hech narsa olmaydi — faqat artikl **der** bo\'ladi.','Sifatlar Genitivda artikldan keyin doim **-en** oladi: des neu**en** Handys, der smart**en** Technik.','Ismlarga **-s** qo\'shiladi (apostrofsiz!): **Annas** Handy, **Berlins** Straßen.')}
 <h4>Og'zaki nutqda: von + Dativ</h4>
 ${H.ex('Das ist das Haus **der** Eltern. = Das ist das Haus **von den** Eltern. | Bu ota-onaning uyi.','Wessen Handy ist das? — Das ist **Marias** Handy. / Das ist das Handy **von** Maria. | Bu kimning telefoni? — Mariyaning.')}
 ${H.tip('Genitiv asosan yozma nutqda (gazeta, rasmiy matn) ishlatiladi. Gapirganda nemislar ko\'pincha **von + Dativ** deydi. B1 imtihonida ikkalasini ham tushunishingiz kerak.')}`,
 ex:[
  {t:'gap',title:'Genitiv shaklini yozing',instr:'Qavsdagi so\'zni Genitivga qo\'ying (artikl + ot).',items:['die Form {des Sofas} (das Sofa)','die Farbe {der Wände} (die Wände)','die Größe {des Gartens} (der Garten)','das Licht {des Zimmers} (das Zimmer)','die Adresse {der Firma} (die Firma)','der Preis {des Hauses} (das Haus)','das Auto {meines Vaters} (mein Vater)','die Wohnung {meiner Schwester} (meine Schwester)']},
  {t:'trans',title:'Tarjima qiling (Genitiv bilan)',items:[{uz:'Bu do\'stimning (erkak) mashinasi.',a:'Das ist das Auto meines Freundes.'},{uz:'Xonaning rangi chiroyli.',a:'Die Farbe des Zimmers ist schön.||Die Farbe des Raums ist schön.||Die Farbe des Raumes ist schön.'},{uz:'Bu kimning kitobi? (Wessen…)',a:'Wessen Buch ist das?'}]}],
 bg:{title:'2.3 Kasus — Deklination der Nomen (Genitiv)',pages:[105,106,107],ex:'Genitiv mashqlari'}},

{id:'k2-s8', kind:'read', ref:'KB 7a–c', page:['kb',23], min:20, title:'Kommentare — maqolaga izohlar (wegen / trotz)',
 text:`@Julius M. V.: Ich habe gedacht, so viel Technik macht eine Wohnung kühl und streng. Aber vielleicht ist es trotz der smarten Technik gemütlich.
~ O'ylagandim, bunchalik ko'p texnika kvartirani sovuq va qat'iy qiladi deb. Lekin balki aqlli texnikaga qaramay shinamdir.

@Claudia C.: Ich finde das Haus von Familie Singer wegen der tollen Möglichkeiten super. Ich hätte auch gern eine smarte Wohnung.
~ Zinger oilasining uyini zo'r imkoniyatlari tufayli ajoyib deb bilaman. Menda ham aqlli kvartira bo'lishini xohlardim.

@Niko Berger: Es ist toll, wenn man so viel kontrollieren kann. Aber was geschieht mit den Daten? Ich mache mir trotz der strengen Regeln Sorgen.
~ Bunchalik ko'p narsani nazorat qila olish zo'r. Lekin ma'lumotlar bilan nima bo'ladi? Qat'iy qoidalarga qaramay xavotirlanaman.

@Anonym: So ein Smart Home können sich wegen der hohen Kosten nicht alle leisten. Und was ist, wenn es mal keinen Strom gibt?
~ Bunday aqlli uyni yuqori xarajatlar tufayli hamma ham sotib ola olmaydi. Agar bir kuni elektr bo'lmasa-chi?`,
 notes:[{m:'trotz der smarten Technik',t:'<b>trotz + Genitiv</b> — «… ga qaramay». die Technik → der smart<b>en</b> Technik (Genitiv feminin; sifat -en).'},{m:'wegen der tollen Möglichkeiten',t:'<b>wegen + Genitiv</b> — «… tufayli, sababli». die Möglichkeiten (ko\'plik) → der toll<b>en</b> Möglichkeiten.'},{m:'trotz der strengen Regeln',t:'trotz + Genitiv ko\'plik: der streng<b>en</b> Regeln.'},{m:'wegen der hohen Kosten',t:'die Kosten (faqat ko\'plik) → wegen der hoh<b>en</b> Kosten. (hoch → hohe: c tushib qoladi!)'},{m:'mache mir … Sorgen',t:'<b>sich (D) Sorgen machen</b> — xavotirlanmoq.'},{m:'Ich hätte auch gern',t:'<b>hätte gern</b> — Konjunktiv II: «… bo\'lishini xohlardim» (4-bob).'}],
 ex:[{t:'match',title:'7b — Ibora ↔ Nebensatz',items:[['trotz der smarten Technik (Julius)','obwohl es smarte Technik gibt'],['wegen der tollen Möglichkeiten (Claudia)','weil es tolle Möglichkeiten gibt'],['trotz der strengen Regeln (Niko)','obwohl es strenge Regeln gibt'],['wegen der hohen Kosten','weil es viel kostet']]}]},

{id:'k2-g4', kind:'grammar', ref:'KB 7c–d', page:['kb',23], min:35, title:'wegen + Genitiv (sabab) va trotz + Genitiv (qarama-qarshilik)',
 html:()=>`
 <p><b>wegen</b> = weil ning qisqa "ot shakli"; <b>trotz</b> = obwohl ning qisqa "ot shakli". Nebensatz o'rniga bitta ot birikmasi ishlatiladi:</p>
 ${H.tbl(['Nebensatz (fe\'l bilan)','Präposition + Genitiv'],[
  ['Wir haben kein Smart Home, **weil** die Kosten hoch [[sind]].','Wir haben **wegen der hohen Kosten** kein Smart Home.'],
  ['Die Wohnung ist gemütlich, **obwohl** es smarte Technik [[gibt]].','Die Wohnung ist **trotz der smarten Technik** gemütlich.']],'weil → wegen, obwohl → trotz')}
 ${H.ex('**Wegen des Regens** bleiben wir zu Hause. | Yomg\'ir tufayli uyda qolamiz.','**Trotz des Regens** gehen wir spazieren. | Yomg\'irga qaramay sayrga chiqamiz.','**Wegen der Arbeit** habe ich keine Zeit. | Ish tufayli vaqtim yo\'q.','**Trotz der hohen Miete** wohnen wir gern hier. | Yuqori ijara haqiga qaramay bu yerda yashashni yoqtiramiz.')}
 ${H.note('**Sifat qoidasi:** Genitivda artikldan keyin sifat **doim -en** oladi: des neu**en** Handys, der hoh**en** Kosten, des schlecht**en** Wetters.')}
 ${H.tip('Og\'zaki nutqda ko\'pincha Dativ ham eshitiladi: *wegen **dem** Regen*. Lekin yozganda (imtihonda!) Genitiv ishlating: *wegen **des** Regens*.')}`,
 ex:[
  {t:'gap',title:'7c — wegen yoki trotz + Genitiv',items:['Herr Knapp spült {trotz der sparsamen Spülmaschine} das Geschirr von Hand. (die sparsame Spülmaschine)','Frau Brem braucht {wegen des neuen Handys} keine Kamera mehr. (das neue Handy)','Herr Simic schreibt {trotz des smarten Kühlschranks} eine Einkaufsliste. (der smarte Kühlschrank)','Herr Ortner arbeitet {wegen des großen Bildschirms} lieber am Computer. (der große Bildschirm)']},
  {t:'gap',title:'ÜB 7b — Genitiv shakllari',items:['Wir ziehen um, wegen {des ständigen Lärms} (der ständige Lärm).','Wir haben die Wohnung wegen {der guten Lage} genommen (die gute Lage).','Trotz {der teuren Miete} sind wir zufrieden (die teure Miete).','Wegen {der modernen Technik} fühlen wir uns sicher (die moderne Technik).']},
  {t:'order',title:'Nebensatzni wegen/trotz ga aylantiring',items:[{w:'Wir bleiben zu Hause, weil das Wetter schlecht ist. (wegen)',a:'Wir bleiben wegen des schlechten Wetters zu Hause.||Wegen des schlechten Wetters bleiben wir zu Hause.'},{w:'Er kauft das Handy, obwohl der Preis hoch ist. (trotz)',a:'Er kauft das Handy trotz des hohen Preises.||Trotz des hohen Preises kauft er das Handy.'}]}],
 bg:{title:'5.4 Präpositionen mit dem Genitiv',pages:[161,162],ex:'wegen/trotz mashqlari'}},

{id:'k2-s9', kind:'write', ref:'KB 7d', page:['kb',23], min:30, title:'Kommentar yozing: Smart Home — ha yoki yo\'q?',
 html:`${H.tip('Tuzilma: 1) fikringiz (Ich finde …), 2) afzallik (wegen …, weil …), 3) kamchilik (trotz …, obwohl …), 4) xulosa (Deshalb …).')}`,
 prompt:'Schreiben Sie einen Kommentar (ca. 80–100 Wörter) zum Artikel „Smartes Wohnen". Schreiben Sie über Möglichkeiten, Kosten oder Gefahren. Benutzen Sie mindestens einmal wegen + Genitiv, trotz + Genitiv und deshalb.', min:80,
 criteria:'wegen/trotz + Genitiv shakllari (artikl va sifat -en), deshalb dan keyin so\'z tartibi, fikr bildirish iboralari.',
 hints:['Ich finde Smart Homes …, weil …','Wegen der vielen Möglichkeiten …','Trotz der hohen Kosten …','Ein Nachteil ist, dass …','Deshalb möchte ich (k)eine smarte Wohnung haben.']},

{id:'k2-s10', kind:'task', ref:'KB 8', page:['kb',23], min:10, title:'Aussprache: ts va tst',
 html:`<p><b>ts</b> = [ts] (z, tz, ts): <i>die Heizung, nichts, trotz, zwei, rechts</i>. <b>tst</b> = [tst]: <i>genutzt, jetzt, getanzt</i>.</p>${H.say('die Heizung','genutzt','jetzt','nichts','trotz','zwei','Habt ihr jetzt um zehn kurz Zeit?','Fritz nutzt die Heizung in seinem Zimmer.')}${H.sol('8a javoblari','1 ts, 2 tst, 3 tst, 4 ts, 5 ts, 6 ts')}`},

{id:'k2-s11', kind:'read', ref:'KB 9–10', page:['kb',25], min:35, title:'Wie funktioniert Werbung? — reklama qanday ishlaydi',
 html:`<p><b>9 (KB 24):</b> 4 ta reklama: A — MVG (Myunxen jamoat transporti), B — shokolad, C — supermarket, D — Deutsche Bahn yozgi chiptasi. Har biri haqida fikr bildiring (pastdagi iboralar).</p>
 <p><b>Strategiya — Stichpunkte notieren:</b> ma'lumotni qisqa yozing: ikki fe'l (<i>soll gefallen/auffallen</i>), ot + fe'l (<i>in Erinnerung bleiben</i>), sifat + fe'l (<i>neugierig machen</i>).</p>`,
 text:`# Wie funktioniert Werbung?
Unternehmen wollen, dass wir ein bestimmtes Produkt kaufen oder nutzen – und dabei hilft Werbung. Werbung soll gefallen oder zumindest auffallen. Dafür gibt es ein paar typische Tricks:
~ Kompaniyalar ma'lum bir mahsulotni sotib olishimizni yoki undan foydalanishimizni xohlaydi — bunda reklama yordam beradi. Reklama yoqishi yoki hech bo'lmaganda ko'zga tashlanishi kerak. Buning uchun bir nechta odatiy usullar bor:

Natürlich will Werbung Wünsche wecken. Wir sehen eine Werbung und möchten zum Beispiel an diesem Ort Urlaub machen. Und natürlich arbeitet Werbung mit Bildern. Bilder können uns Informationen geben, aber auch unsere Emotionen wecken. Wir bekommen Lust auf etwas und später im Supermarkt oder im Internet kaufen wir dann genau dieses Produkt.
~ Albatta, reklama istaklar uyg'otmoqchi. Reklamani ko'ramiz va, masalan, o'sha joyda dam olishni xohlaymiz. Va albatta reklama rasmlar bilan ishlaydi. Rasmlar bizga ma'lumot berishi, lekin hissiyotlarimizni ham uyg'otishi mumkin. Biror narsaga xohish paydo bo'ladi va keyin supermarketda yoki internetda aynan shu mahsulotni sotib olamiz.

Oft ist die Sprache witzig. Häufig findet man Slogans, Wortspiele oder auch neue Wörter. Manchmal versteht man den Text erst, wenn man das Foto dazu genauer ansieht. Werbung spricht uns häufig direkt an und arbeitet oft mit persönlichen Anreden und dem Imperativ wie „Spar dir den Flug!" oder mit Fragen wie „Haben Sie heute schon …?". Ebenfalls typisch für Werbesprache ist, dass sie meist einfach und kurz ist. Manche Sprüche oder kurze Sätze verbindet man dann automatisch mit diesem Produkt oder Unternehmen.
~ Ko'pincha til kulgili bo'ladi. Tez-tez shiorlar, so'z o'yinlari yoki hatto yangi so'zlar uchraydi. Ba'zan matnni faqat unga tegishli suratga yaxshilab qaraganingdagina tushunasan. Reklama ko'pincha bizga to'g'ridan-to'g'ri murojaat qiladi va shaxsiy murojaatlar hamda buyruq mayli bilan ishlaydi, masalan «Parvozni tejang!» yoki «Bugun allaqachon …mi?» kabi savollar bilan. Reklama tili uchun odatda sodda va qisqa bo'lishi ham xos. Ba'zi iboralar yoki qisqa gaplarni keyin avtomatik ravishda shu mahsulot yoki kompaniya bilan bog'laysan.

Werbung spricht sehr oft Gefühle an, denn sie soll in Erinnerung bleiben. Die Unternehmen möchten, dass die Kunden ihnen und ihren Produkten vertrauen. Wenn Menschen Werbung sehen, sollen sie überrascht sein, gute Laune bekommen oder auch neugierig werden. Manchmal reicht dafür schon ein originelles Foto: Man wird aufmerksam, liest interessiert den Text und schon hat die Werbung funktioniert.
~ Reklama juda tez-tez hissiyotlarga murojaat qiladi, chunki u esda qolishi kerak. Kompaniyalar mijozlar o'zlariga va mahsulotlariga ishonishini xohlaydi. Odamlar reklamani ko'rganda hayron qolishi, kayfiyati ko'tarilishi yoki qiziqib qolishi kerak. Ba'zan buning uchun bitta original surat yetarli: e'tibor berasan, matnni qiziqib o'qiysan — va reklama allaqachon ish berdi.

Egal, wie die Werbung am Ende aussieht, sie hat ein Ziel: Sie will unser (Kauf-)Verhalten beeinflussen.
~ Reklama oxir-oqibat qanday ko'rinishidan qat'i nazar, uning bitta maqsadi bor: u bizning (xarid) xulq-atvorimizga ta'sir qilmoqchi.`,
 notes:[{m:'dass wir ein bestimmtes Produkt kaufen oder nutzen',t:'<b>dass</b>-gap: fe\'llar oxirida (kaufen oder nutzen).'},{m:'Lust auf etwas',t:'<b>Lust auf + Akkusativ</b> — biror narsaga xohish.'},{m:'spricht uns häufig direkt an',t:'<b>ansprechen</b> — murojaat qilmoq (ajraladigan: spricht … an).'},{m:'in Erinnerung bleiben',t:'<b>in Erinnerung bleiben</b> — esda qolmoq.'},{m:'dass die Kunden ihnen und ihren Produkten vertrauen',t:'<b>vertrauen + Dativ</b> — ishonmoq: ihnen (ularga), ihren Produkten (Dativ ko\'plik → -n).'}],
 after:`<h4>Reklama haqida fikr bildirish (9c–d)</h4>${H.tbl(['Ijobiy','Salbiy'],[['Ich finde die Werbung … am lustigsten / besten, weil …','Ich finde die Werbung … sehr langweilig / seltsam, weil …'],['Die Werbung für … gefällt mir am besten, weil …','Die Werbung für … gefällt mir am wenigsten, weil …'],['… wirkt auf mich am modernsten / kreativsten.','Ich finde sie unmodern.'],['Ich finde den Text / die Idee ausgezeichnet / witzig / frech.','Ich mag bei dieser Werbung das Foto / die Farbe nicht.']])}
 ${H.note('**Gut gesagt — brend nomlari:** Taschentücher → **Tempo**, Klebefilm → **Tesa** (D) / Tixo (A), Schmerztabletten → **Aspirin**.')}`},

{id:'k2-s12', kind:'speak', ref:'KB 10a, 11', page:['kb',25], min:20, title:'O\'z mamlakatingizdagi reklama',
 prompt:'Stellen Sie eine Werbung aus Ihrem Land vor (Produkt, Bild, Text/Slogan, Idee). Warum gefällt sie Ihnen (nicht)? Sprechen Sie dann über: Wofür gibt es in Ihrem Land oft Werbung? Sollte man Werbung für Kinderprodukte oder ungesunde Produkte verbieten?',
 hints:['In Usbekistan gibt es oft Werbung für …','Die Werbung für … gefällt mir am besten, weil …','Das Foto ist witzig / der Slogan ist kurz und einfach.','Ich finde, man sollte Werbung für … verbieten, weil …','Werbung soll Wünsche wecken / in Erinnerung bleiben.']},

{id:'k2-s13', kind:'task', ref:'KB 12–13', page:['kb',26], min:15, title:'Die Netzwerk-WG: Zu Besuch im Repair Café',
 html:`<p><b>Repair Café</b> — ko'ngillilar bepul yordam berib, buzilgan narsalarni birga ta'mirlaydigan joy. Film javoblari:</p>
 ${H.ul('**12b:** 1. … man etwas reparieren will. 2. … alle Dinge reparieren. 3. … öffnet einmal pro Monat. 4. … sind keine Profis. 5. … etwas beim Reparieren kaputtgeht. 6. … Dinge nicht in der Mülltonne landen.','**13a:** Nora: 2, 5 (to\'g\'ri asbob oladi, velosipedini ta\'mirlamoqchi); yordamchilar: 3, 6; Iolanda: 1, 4.','**13b:** 1b (xayriyalar — Spenden), 2b (ijara va asboblar), 3a (yordam berish va atrof-muhitni himoya qilish).')}`},

{id:'k2-s14', kind:'task', ref:'KB 27', page:['kb',27], min:15, title:'Kurz und klar — xulosa',
 html:()=>`${H.tbl(['Mavzu','Asosiy narsa'],[['Reklamatsiya','… funktioniert nicht. Ich möchte … umtauschen. Kann ich … zurückgeben? Ich habe die Quittung noch.'],['Reklama haqida fikr','Die Werbung für … gefällt mir am besten / am wenigsten, weil …'],['lassen + Inf.','Sie **lässt** ihr Handy **reparieren**. (= boshqa odam qiladi)'],['Natija','deshalb/deswegen/darum/daher **+ fe\'l**; sodass / so … dass **+ fe\'l oxirida**'],['Genitiv','des Raum**es** / des Zimmer**s** / der Familie / der Gäste'],['wegen / trotz','+ Genitiv: wegen der hoh**en** Kosten, trotz der smart**en** Technik']])}`},

{id:'k2-ub', kind:'ub', ref:'ÜB 18–27', page:['ub',18], min:120, title:'Übungsbuch — 2-bob mashqlari',
 html:`${H.tbl(['Sahifa','Mashqlar','Mavzu'],[['ÜB 18–19','1–2','Qurilmalar va ular bilan fe\'llar (anschließen, aufladen…)'],['ÜB 19–20','3a–e','**lassen**'],['ÜB 21','4a–e','**deshalb / sodass / so … dass**'],['ÜB 22','5a–d','Pul, bank, reklamatsiya xati (E-Mail)'],['ÜB 23','6a–f','Smart Home, **Genitiv**'],['ÜB 24','7a–c','**wegen / trotz**'],['ÜB 25–26','9–11','Reklama haqida fikr'],['ÜB 27','Das kann ich','O\'zingizni tekshiring']])}
 ${H.sol('Übungsbuch javoblari (2-bob)',`<b>3a</b> 1c, 2a, 3b <b>3b</b> 1. Lässt, lasse, lässt, lassen, 2. Lassen<br><b>3c</b> 1. Aber er lässt sich die Haare schneiden. 2. Herr Mair putzt sein Auto selbst. Aber er lässt sein Auto reparieren. 3. Frau Pawlowski hält ihre Präsentation selbst. Aber sie lässt die Präsentation vorbereiten.<br><b>3d</b> 1. Wir haben am Wochenende die Fenster putzen lassen. 2. Ich habe ein Virenprogramm auf dem Laptop installieren lassen. 3. Meine Schwester hat ein Kleid nähen lassen. 4. Vor dem Urlaub haben meine Eltern ihre Fahrräder reparieren lassen.<br><b>3e</b> 1. Putz deine Fenster bitte selbst. 2. Drucken Sie die Dokumente bitte selbst aus! 3. Wascht ihr bitte das Auto! 4. Renoviert eure Küche doch selbst!<br><b>4a</b> 1. Mein Handy ist alt, deshalb will ich ein neues kaufen. 2. Ich repariere mein Fahrrad selbst, deshalb sehe ich mir ein Videotutorial an. 3. Ich brauche mehr Informationen, deshalb recherchiere ich im Internet. 4. Ich habe meinen Schlüssel vergessen, deshalb habe ich bei den Nachbarn geklingelt. 5. Ich will mehr trainieren, deshalb lade ich eine Fitness-App herunter. 6. Ich will niemanden stören, deshalb höre ich Musik mit Kopfhörer.<br><b>4b</b> 1E, 2C, 3A, 4B, 5D<br><b>4c</b> 1. Marias Herd ist so alt, dass sie ein neues Gerät im Internet kauft. 2. …, sodass sie Essen bestellen muss. 3. Das Essen schmeckt so super, dass sie fast täglich dort bestellt. 4. …, sodass die Kellner sie schon kennen.<br><b>4d</b> 1. deshalb, 2. sodass, 3. dass, 4. deshalb, 5. deswegen<br><b>5a</b> 1. Sonderangebot, 2. Kauf, 3. Portemonnaie, 4. EC-Karte, 5. Geheimzahl, 6. Geldautomat, 7. kaputt, 8. Rechnung, 9. Gebrauchsanweisung, 10. gratis<br><b>5c</b> 6-10-5-9-3-4-2-8-7-1<br><b>6a</b> 1E, 2C, 3B, 4A, 5D, 6F<br><b>6c</b> 2. die Form des Sofas, 3. die Farbe der Wände, 4. die Größe des Gartens, 5. die Form der Küche, 6. das Licht des Zimmers<br><b>6e</b> 1. einer, 2. meiner, 3. seines, 4. eines, 5. eines<br><b>6f</b> 1. Wessen Handy ist das? 2. Wessen Kamera ist das? 3. Wessen Fotos sind das? 4. Wessen Laptop ist das?<br><b>7a</b> wegen, Trotz, wegen, trotz<br><b>7b</b> 1. des ständigen Lärms, 2. der guten Lage, 3. der modernen Technik, 4. der höheren Sicherheit, 5. unserer schönen Terrasse, 6. der teuren Miete<br><b>7c</b> Marco C, Franz A, Linda B<br><b>9a</b> 1. Ich finde diese Werbung am witzigsten. 2. Die Werbung gefällt mir am wenigsten. 3. Ich mag das Foto bei dieser Werbung nicht. 4. Am liebsten mag ich den Text dieser Werbung. 5. Ich finde die Idee dieser Werbung sehr aktuell.<br><b>10</b> 1. gut, 2. einfach, 3. gesund, 4. aktiv, 5. fröhlich, 6. modern, 7. günstig, 8. interessant, 9. neu, 10. schnell, 11. sicher, 12. toll`)}`},
],
words:[
['der Staubsauger, -','changyutgich'],['die Waschmaschine, -n','kir yuvish mashinasi'],['der Kopfhörer, -','quloqchin'],['die Powerbank, -s','powerbank, tashqi akkumulyator'],['der USB-Stick, -s','fleshka'],['der Knopf, ¨-e','tugma (kiyimda); knopka'],['die Taste, -n','tugma (klaviaturada)'],['der Monitor, -e','monitor'],['ein|schalten','yoqmoq'],['installieren','o\'rnatmoq (dastur)'],['das Ladekabel, -','zaryad kabeli'],['an|schließen, er schließt an, hat angeschlossen','ulamoq'],['der Handyakku, -s','telefon akkumulyatori'],['auf|laden, er lädt auf, hat aufgeladen','zaryadlamoq'],['laden, er lädt, hat geladen','zaryadlamoq; yuklamoq'],['sparsam','tejamkor'],['stumm schalten','ovozsiz rejimga qo\'ymoq'],['sich an|schaffen','(o\'ziga) sotib olmoq'],['dabei|haben, er hat dabei, hat dabeigehabt','yonida bo\'lmoq (olib yurmoq)'],
['reklamieren','shikoyat qilmoq (buyum bo\'yicha)'],['um|tauschen','almashtirmoq'],['zurück|geben, er gibt zurück, hat zurückgegeben','qaytarib bermoq'],['die Garantie, -n','kafolat'],['die Quittung, -en','kvitansiya, chek'],['kaputt|gehen, er geht kaputt, ist kaputtgegangen','buzilmoq'],['reparieren','ta\'mirlamoq'],['zufrieden','mamnun'],['testen','sinab ko\'rmoq'],['benötigen','muhtoj bo\'lmoq, kerak bo\'lmoq'],['die Anleitung, -en','yo\'riqnoma'],['die Gebrauchsanweisung, -en','foydalanish yo\'riqnomasi'],
['automatisch','avtomatik'],['bedienen','boshqarmoq (qurilmani); xizmat qilmoq'],['steuern','boshqarmoq'],['an|passen (an + A.)','moslashtirmoq'],['berühren','tegmoq'],['reinigen','tozalamoq (kimyoviy)'],['technisch','texnik'],['die Technologie, -n','texnologiya'],['smart','aqlli'],['die Alarmanlage, -n','signalizatsiya'],['der Einbruch, ¨-e','o\'g\'rilik (uyga bostirib kirish)'],['die Gefahr, -en','xavf'],['sicher','xavfsiz; aniq'],['der Neubau, -ten','yangi bino'],['die Haustür, -en','kirish eshigi'],['der Fingerabdruck, ¨-e','barmoq izi'],['der Sprachassistent, -en','ovozli yordamchi'],['auf|nehmen, er nimmt auf, hat aufgenommen','yozib olmoq'],['gleichzeitig','bir vaqtning o\'zida'],['der Tagesablauf, ¨-e','kun tartibi'],
['das Produkt, -e','mahsulot'],['auf den Markt kommen','bozorga chiqmoq'],['das Kaufverhalten (Sg.)','xarid xulqi'],['das Verhalten (Sg.)','xulq-atvor'],['der Slogan, -s','shior, slogan'],['an|sprechen, er spricht an, hat angesprochen','murojaat qilmoq'],['auf|fallen, er fällt auf, ist aufgefallen','ko\'zga tashlanmoq'],['wirken (auf + A.)','ta\'sir qilmoq, tuyulmoq'],['wecken','uyg\'otmoq'],['beeinflussen','ta\'sir ko\'rsatmoq'],['der Rabatt, -e','chegirma'],['das Sonderangebot, -e','maxsus taklif, aksiya'],['das Merkmal, -e','belgi, xususiyat'],['frech','surbet, dadil'],['ausgezeichnet','a\'lo'],['bemerken','sezmoq'],['verbieten, er verbietet, hat verboten','taqiqlamoq'],['vertrauen','ishonmoq'],['reichen','yetmoq, yetarli bo\'lmoq'],['aufmerksam','diqqatli'],['interessiert','qiziqqan'],['die Erinnerung, -en','xotira, eslash'],['das Magazin, -e','jurnal'],['die Vorstellung, -en','tasavvur; taqdimot'],
['die EC-Karte, -n','bank kartasi'],['die Geheimzahl, -en','PIN-kod'],['der Geldautomat, -en','bankomat'],['das Girokonto, -konten','hisob raqam'],['gratis','bepul'],['genügen','yetarli bo\'lmoq'],['sich lohnen','arzimoq, foydali bo\'lmoq'],['sich leisten','(pulga) qurbi yetmoq'],['das Portemonnaie, -s','hamyon'],
['an|haben, er hat an, hat angehabt','kiyib olgan bo\'lmoq'],['die Ausnahme, -n','istisno'],['bereits','allaqachon'],['bloß','faqat, atigi'],['diesmal','bu safar'],['ebenfalls','shuningdek'],['vor einer Frage stehen','savol oldida turmoq'],['geschehen, es geschieht, ist geschehen','sodir bo\'lmoq'],['merkwürdig','g\'alati'],['seltsam','g\'alati'],['nähen','tikmoq'],['rein','toza, sof'],['sich Sorgen machen','xavotirlanmoq'],['das Taschentuch, ¨-er','ro\'molcha'],['der Transport, -e','transport, tashish'],['verraten, er verrät, hat verraten','sirini ochmoq, xiyonat qilmoq'],['die Wand, ¨-e','devor'],['streichen, er streicht, hat gestrichen','bo\'yamoq'],['wegen (+ G.)','… tufayli'],['trotz (+ G.)','… ga qaramay'],['daher / darum / deswegen','shuning uchun'],['sodass','natijada, shunday qilib']
],
};
DICT_SRC.push(`
praktisch|qulay, amaliy|adj
Schlüssel|kalit|m|Schlüssel
Problem|muammo|n|Probleme
Transport|transport|m
Motor|motor|m|Motoren
alle|hamma|pron
keinen|hech kimni; hech qanday (Akk. m)|pron
stören|bezovta qilmoq|v
Rücken|bel, orqa|m
danken|rahmat aytmoq (+Dativ)|v
Taste|tugma|f|Tasten
drücken|bosmoq|v
Stimme|ovoz|f|Stimmen
Lastenfahrrad|yuk velosipedi|n
Funkkopfhörer|simsiz quloqchin|m
Vorteil|afzallik|m|Vorteile
Nachteil|kamchilik|m|Nachteile
Kabel|kabel|n|Kabel
Smartwatch|aqlli soat|f
Nachricht|xabar|f|Nachrichten
ständig|doim|adj
Markt|bozor|m|Märkte
irgendetwas|nimadir|pron
kaputt|buzilgan|adj
Gerät|qurilma, asbob|n|Geräte
modern|zamonaviy|adj|moderneres,moderner
jemand|kimdir|pron
lohnen|arzimoq (sich lohnen)|v
anschaffen|sotib olmoq (sich etw. anschaffen)|v|schaffe an,schafft an
sinnvoll|oqilona, ma'noli|adj|sinnvoller
gelten|amal qilmoq, taalluqli bo'lmoq|v|gilt,galt,gegolten
Sonderangebot|maxsus taklif|n|Sonderangebote
kaputtgehen|buzilmoq|v|geht kaputt
Anleitung|yo'riqnoma|f
Reparatur|ta'mir|f|Reparaturen
Werkstatt|ustaxona|f
normal|odatiy|adj
heruntergefallen|tushib ketgan (herunterfallen)|v
Handyladen|telefon do'koni|m
bloß|atigi|adv
Umwelt|atrof-muhit|f
Friseur|sartarosh|m
Haar|soch|n|Haare
schneiden|kesmoq|v|schnitt,geschnitten
putzen|tozalamoq|v
waschen|yuvmoq|v|wäscht,wusch,gewaschen
Mantel|palto|m|Mäntel
Bewerbung|ish uchun ariza|f|Bewerbungen
Programm|dastur|n|Programme
leer|bo'sh|adj
verloren|yo'qotgan (verlieren)|v
besorgen|topib olmoq, xarid qilmoq|v
Beratung|maslahat, konsultatsiya|f
Geschäft|do'kon; biznes|n|Geschäfte
sparen|tejamoq, pul yig'moq|v
Verkäuferin|sotuvchi (ayol)|f
Kassenzettel|kassa cheki|m
Umwelt|atrof-muhit|f
verändern|o'zgartirmoq|v
Wohnen|yashash|n
nutzen|foydalanmoq|v
Zuhause|uy (o'z uying)|n
echt|haqiqiy|adj
klingeln|qo'ng'iroq chalmoq|v
Tür|eshik|f|Türen
Bewohner|aholi, yashovchi|m|Bewohner
Raum|xona|m|Räume
Bildschirm|ekran|m|Bildschirme
Besucher|mehmon, tashrif buyuruvchi|m|Besucher
hereinkommen|ichkariga kirmoq|v
Berühren|tegish|n
niemand|hech kim|pron
Videonachricht|video-xabar|f
Gast|mehmon|m|Gäste
direkt|to'g'ridan-to'g'ri|adj
Inhalt|ichidagi, mazmun|m
Kühlschrank|muzlatgich|m|Kühlschränke
kontrollieren|tekshirmoq|v
Flur|dahliz|m
auffallen|ko'zga tashlanmoq|v|fällt auf,fiel auf
Austausch|almashinuv|m
Information|ma'lumot|f|Informationen
stattfinden|bo'lib o'tmoq|v|findet statt,fand statt
Zentrale|markaz|f
lachen|kulmoq|v
Mitbewohner|birga yashovchi|m|Mitbewohner
Wohnzimmer|mehmonxona (xona)|n
Ausnahme|istisno|f
hängen|osilib turmoq|v
Bild|rasm|n|Bilder
hinsehen|qaramoq|v|sieht hin
bemerken|sezmoq|v
klicken|bosmoq (sichqoncha)|v
Anzeige|ko'rsatkich; e'lon|f
Licht|yorug'lik, chiroq|n
Lampe|chiroq|f|Lampen
Atmosphäre|muhit|f
wirken|tuyulmoq, ta'sir qilmoq|v
Farbe|rang|f|Farben
Stimmung|kayfiyat|f
anpassen|moslashtirmoq|v|passt an
App|ilova|f|Apps
steuern|boshqarmoq|v
Heizung|isitish|f
Jalousie|jalyuzi|f|Jalousien
Alarmanlage|signalizatsiya|f
Einbruch|o'g'rilik|m|Einbrüche
Nutzung|foydalanish|f
verwenden|ishlatmoq|v
Technik|texnika|f
kühl|sovuq, salqin|adj
streng|qat'iy|adj
gemütlich|shinam|adj
smarten|aqlli (smart)|adj
Möglichkeit|imkoniyat|f|Möglichkeiten
Daten|ma'lumotlar|pl
Regel|qoida|f|Regeln
Sorge|xavotir|f|Sorgen
Kosten|xarajatlar|pl
Strom|elektr toki|m
leisten|qurbi yetmoq (sich leisten)|v
Unternehmen|kompaniya|n
bestimmt|ma'lum, aniq; albatta|adj
zumindest|hech bo'lmaganda|adv
Trick|usul, nayrang|m|Tricks
typisch|odatiy, xos|adj
Wunsch|istak|m|Wünsche
wecken|uyg'otmoq|v
Emotion|hissiyot|f|Emotionen
Supermarkt|supermarket|m
witzig|kulgili|adj
häufig|tez-tez|adj
Wortspiel|so'z o'yini|n|Wortspiele
ansehen|qaramoq|v|sieht an
ansprechen|murojaat qilmoq|v|spricht an
persönlich|shaxsiy|adj
Anrede|murojaat|f|Anreden
Imperativ|buyruq mayli|m
sparen|tejamoq|v|spar,spart,spare
Flug|parvoz|m|Flüge
ebenfalls|shuningdek|adv
Werbesprache|reklama tili|f
Spruch|ibora, shior|m|Sprüche
verbinden|bog'lamoq|v|verband,verbunden
Gefühl|tuyg'u|n|Gefühle
Erinnerung|xotira|f
Kunde|mijoz|m|Kunden|n-Deklination
überrascht|hayron qolgan|adj
Laune|kayfiyat|f
neugierig|qiziquvchan|adj
reichen|yetarli bo'lmoq|v
originell|original|adj
aufmerksam|diqqatli|adj
egal|farqi yo'q|adj
aussehen|ko'rinmoq|v|sieht aus
Ziel|maqsad|n|Ziele
Verhalten|xulq|n
beeinflussen|ta'sir qilmoq|v
Werbung|reklama|f
`);
