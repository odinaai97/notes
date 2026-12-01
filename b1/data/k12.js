/* ===== 12-BOB: Geld regiert die Welt? ===== */
CHAPTERS[12]={
n:12, title:'Geld regiert die Welt?', uz:'Pul dunyoni boshqaradimi? — bank, onlayn-banking, globallashuv, vijdon savollari',
kb:[136,145], ub:[138,149], bgPages:[139,140,141,142,210],
topics:['je …, desto / umso …','Partizip II als Adjektiv','Partizip I als Adjektiv'],
intro:`<p>Oxirgi bobda <b>pul</b> haqida: bankda gaplashish, onlayn-banking, <b>globallashuv</b> — tarafdor va qarshi dalillar, vijdon savollari va Augsburgdagi qadimiy ijtimoiy turar-joy «Fuggerei».</p>
<p><b>Grammatika:</b> 1) <b>je …, desto / umso …</b> — «qancha …, shuncha …»; 2) <b>Partizip II</b> sifat sifatida (<i>die gespeicherte PIN</i>); 3) <b>Partizip I</b> sifat sifatida (<i>steigende Preise</i>).</p>`,
sections:[
{id:'k12-s1', kind:'speak', ref:'KB 1–2', page:['kb',136], min:20, title:'Pul nimaga kerak?',
 html:`<p><b>1a:</b> Suratlarni tasvirlang: nima uchun ko'p pul kerak, nima uchun kerak emas? <b>1b–c (Hören):</b> to'rtta sahna — odamlar uchun eng muhimi nima (1-sahna: mototsikl, stress va g'azabni unutish…).</p>${H.ex('Wenn ich viel Geld **hätte**, **würde** ich … | Ko\'p pulim bo\'lganida, … qilardim.')}`,
 prompt:'Was ist Ihnen im Leben besonders wichtig und was brauchen Sie dazu — braucht man dafür viel Geld? Was würden Sie machen, wenn Sie plötzlich viel Geld bekommen würden? Wofür würden Sie es ausgeben, was wäre Ihnen nicht so wichtig?',
 hints:['Mir ist besonders wichtig, dass …','Dafür braucht man (nicht) viel Geld, weil …','Wenn ich plötzlich viel Geld bekommen würde, würde ich zuerst …','Ein teures Auto wäre mir nicht so wichtig.','Ich würde auch anderen Menschen helfen.']},

{id:'k12-s2', kind:'listen', ref:'KB 3', page:['kb',138], min:30, title:'Bankgeschäfte — bankda',
 html:`${H.tbl(['Ot','Fe\'l bilan','O\'zbekcha'],[['das Konto','eröffnen, sperren, überziehen','hisob: ochmoq, bloklamoq, minusga tushmoq'],['der Kredit','beantragen, aufnehmen','kredit: so\'ramoq, olmoq'],['das Geld','einzahlen, abheben, überweisen, sparen','pul: kiritmoq, yechmoq, o\'tkazmoq, tejamoq'],['der Kontoauszug','drucken, verlangen','hisob ko\'chirmasi: chop etmoq'],['die Bankkarte / Kreditkarte','beantragen, sperren','bank kartasi: so\'ramoq, bloklamoq'],['die Gebühr / die Zinsen','zahlen','to\'lov / foizlar: to\'lamoq'],['die Rate','zahlen','bo\'lib to\'lash qismi'],['der Betrag','überweisen','summa'],['der Beleg','drucken','chek, kvitansiya']],'Bank so\'zlari')}
 <p><b>3b–c (Hören):</b> 1-suhbat — xonim Ramon hisob ochmoqchi (to'lovlar, karta bilan pul yechish). 2-suhbat — janob Rixter kredit so'raydi (foiz, oylik to'lov).</p>
 ${H.tbl(['Mijoz','Bank xodimi'],[['Ich möchte gern ein Konto eröffnen / einen Kredit aufnehmen.','Was kann ich für Sie tun?'],['Ich habe noch Fragen zu den Konditionen.','Zu Ihrem Konto bekommen Sie …'],['Wie hoch sind die Gebühren / Zinsen?','Wir empfehlen Ihnen Online-Banking.'],['Ich könnte monatlich … Euro zurückzahlen.','Wie hoch soll der Kredit sein?'],['Wie bekomme ich einen Kontoauszug / das Geld?','Die Gebühren / Zinsen betragen …']],'Redemittel — bankda')}`},

{id:'k12-g1', kind:'grammar', ref:'KB 3d–e', page:['kb',138], min:40, title:'je …, desto / umso … — «qancha …, shuncha …»',
 html:()=>`
 ${H.tbl(['Nebensatz: je + Komparativ … fe\'l oxirida','Hauptsatz: desto/umso + Komparativ + fe\'l + …'],[['**Je öfter** man Online-Banking [[macht]],','**desto leichter** **wird** es.'],['**Je größer** der Kredit [[ist]],','**umso günstiger** **sind** die Zinsen.'],['**Je mehr** Geld Frau Ramon [[abhebt]],','**desto weniger** Gebühr **zahlt** sie.']],'je …, desto / umso …')}
 ${H.note('**Formula:** **Je** + Komparativ + … + **fe\'l (oxirida)**, **desto/umso** + Komparativ + **fe\'l** + ega … <br>desto va umso — bir xil ma\'no. Har ikki qismda ham **Komparativ** (qiyosiy daraja)!')}
 ${H.ex('**Je mehr** ich lerne, **desto besser** spreche ich Deutsch. | Qancha ko\'p o\'qisam, shuncha yaxshi nemischa gapiraman.','**Je älter** man wird, **umso ruhiger** wird man. | Inson qancha qarisa, shuncha xotirjam bo\'ladi.')}
 <h4>Gut gesagt: qisqa gaplar</h4>${H.ex('Je schneller, desto besser! | Qancha tez bo\'lsa, shuncha yaxshi!','Je früher, desto lieber! | Qancha erta bo\'lsa, shuncha yaxshi!')}`,
 ex:[
  {t:'order',title:'3e — Gapni tugating',items:[
   {w:'Je mehr Geld Anna verdient, … (mehr ausgeben)',a:'Je mehr Geld Anna verdient, desto mehr gibt sie aus.||Je mehr Geld Anna verdient, umso mehr gibt sie aus.'},
   {w:'Je weniger Bargeld man dabei hat, … (weniger ausgeben)',a:'Je weniger Bargeld man dabei hat, desto weniger gibt man aus.||Je weniger Bargeld man dabei hat, umso weniger gibt man aus.'},
   {w:'Je länger man den Kredit zurückzahlt, … (geringer ist die Rate)',a:'Je länger man den Kredit zurückzahlt, desto geringer ist die Rate.||Je länger man den Kredit zurückzahlt, umso geringer ist die Rate.'},
   {w:'Ich lerne viel. Ich spreche gut Deutsch. (je … desto)',a:'Je mehr ich lerne, desto besser spreche ich Deutsch.||Je mehr ich lerne, umso besser spreche ich Deutsch.'}]},
  {t:'gap',title:'Komparativni yozing',items:['Je {schneller} du fährst, desto gefährlicher ist es. (schnell)','Je {älter} das Auto ist, desto billiger ist es. (alt)','Je {mehr} Sport ich mache, desto {fitter} bin ich. (viel, fit)','Je {früher} wir losfahren, desto {besser}. (früh, gut)']}],
 bg:{title:'Doppelter Komparativ + modale Nebensätze',pages:[139,210],ex:'Übungen'}},

{id:'k12-s3', kind:'speak', ref:'KB 4', page:['kb',138], min:20, title:'Bankda: hisob ochish yoki kredit',
 prompt:'Situation 2: Sie brauchen diesen Monat einen Kredit für einen neuen, großen Kleiderschrank. Spielen Sie das Gespräch in der Bank (beide Rollen): Höhe des Kredits, Zinsen, monatliche Rate, Rückzahlung. Benutzen Sie auch einen Satz mit je …, desto …',
 hints:['Guten Tag, ich möchte gern einen Kredit aufnehmen.','Wie hoch sind die Zinsen?','Ich könnte monatlich 100 Euro zurückzahlen.','Je schneller Sie zurückzahlen, desto weniger Zinsen zahlen Sie.','Gut, dann nehme ich den Kredit.']},

{id:'k12-s4', kind:'read', ref:'KB 5', page:['kb',139], min:30, title:'Online-Banking — savol-javoblar',
 text:`# Ihre Fragen — unsere Antworten
A: Wir bieten Ihnen eine Standardübersicht über Ihre Konten. Diese können Sie jederzeit anpassen. Beim nächsten Log-in sehen Sie die geänderte Ansicht.
~ Sizga hisoblaringiz bo'yicha standart ko'rinishni taklif qilamiz. Uni istalgan vaqtda moslashtirishingiz mumkin. Keyingi kirishda o'zgartirilgan ko'rinishni ko'rasiz.

B: Laden Sie eine fotografierte Rechnung mit Betrag und Kontodaten hoch. Die übernommenen Daten können anschließend bei Bedarf von Ihnen korrigiert werden.
~ Summa va hisob ma'lumotlari bo'lgan suratga olingan hisob-fakturani yuklang. O'tkazilgan ma'lumotlarni keyin kerak bo'lsa o'zingiz tuzatishingiz mumkin.

C: Sie haben über unsere Webseite oder über unsere App gesicherten Zugang auf Ihr Konto. Melden Sie sich einfach mit Ihrem Benutzernamen und Ihrem Passwort an.
~ Saytimiz yoki ilovamiz orqali hisobingizga himoyalangan kirish imkoniyatiga egasiz. Shunchaki foydalanuvchi nomingiz va parolingiz bilan kiring.

D: Überweisungen im Inland sind kostenlos, ebenso wie Daueraufträge. Der überwiesene Betrag kommt innerhalb eines Tages beim Empfänger an.
~ Mamlakat ichidagi o'tkazmalar bepul, doimiy topshiriqlar ham. O'tkazilgan summa bir kun ichida oluvchiga yetib boradi.

E: Eine gespeicherte PIN können Sie jederzeit ändern, wenn Sie eingeloggt sind. Klicken Sie dafür im Menü „Mein Konto" an und tragen Sie Ihre Wunsch-PIN ein.
~ Saqlangan PIN-kodni tizimga kirgan bo'lsangiz istalgan vaqtda o'zgartirishingiz mumkin. Buning uchun menyuda «Mening hisobim»ni bosing va xohlagan PIN-kodingizni kiriting.`,
 notes:[{m:'die geänderte Ansicht',t:'<b>Partizip II sifat sifatida</b>: die Ansicht, die geändert wurde → die geändert<b>e</b> Ansicht.'},{m:'eine fotografierte Rechnung',t:'Partizip II: eine Rechnung, die fotografiert wurde → eine fotografiert<b>e</b> Rechnung.'},{m:'Die übernommenen Daten',t:'Partizip II: die Daten, die übernommen wurden → die übernommen<b>en</b> Daten.'},{m:'gesicherten Zugang',t:'Partizip II: gesichert<b>en</b> Zugang (Akk. m, artiklsiz).'},{m:'Der überwiesene Betrag',t:'Partizip II: der Betrag, der überwiesen wurde → der überwiesen<b>e</b> Betrag.'},{m:'Eine gespeicherte PIN',t:'Partizip II: eine PIN, die gespeichert wurde.'},{m:'können anschließend bei Bedarf von Ihnen korrigiert werden',t:'<b>Passiv + Modalverb</b> (10-bob).'}],
 ex:[{t:'match',title:'5a — Savol → javob',items:[['1. Wie kann ich mich einloggen?','C'],['2. Wie kann ich meine PIN ändern?','E'],['3. Kann ich meine Kontoübersicht selbst ändern?','A'],['4. Welche Gebühren fallen für Überweisungen an?','D'],['5. Wie funktioniert die Fotoüberweisung?','B']]}]},

{id:'k12-g2', kind:'grammar', ref:'KB 5b–d, 8', page:['kb',139], min:50, title:'Partizip II va Partizip I sifat sifatida',
 html:()=>`
 <p>Partizip'lar (fe'l shakllari) ot oldida <b>sifat</b> kabi ishlatiladi va sifat qo'shimchalarini oladi. Ular uzun nisbiy gapni qisqartiradi.</p>
 <h4>1) Partizip II — «…ilgan», «…gan» (tugagan, majhul)</h4>
 ${H.tbl(['Relativsatz','Partizip II + qo\'shimcha','O\'zbekcha'],[['der Betrag, der überwiesen **wurde**','der **überwiesen**e Betrag','o\'tkazilgan summa'],['eine PIN, die gespeichert **wurde**','eine **gespeichert**e PIN','saqlangan PIN'],['die Daten, die übernommen **wurden**','die **übernommen**en Daten','olingan ma\'lumotlar'],['ein Formular, das ausgefüllt **wurde**','ein **ausgefüllt**es Formular','to\'ldirilgan blanka']],'Partizip II als Adjektiv')}
 <h4>2) Partizip I — «…ayotgan», «…adigan» (hozir sodir bo'layotgan)</h4>
 ${H.note('**Partizip I = Infinitiv + d** + sifat qo\'shimchasi: steigen → steigen**d** → steigend**e** Preise.')}
 ${H.tbl(['Relativsatz','Partizip I + qo\'shimcha','O\'zbekcha'],[['Preise, die **steigen**','**steigende** Preise','o\'sayotgan narxlar'],['bei der Konkurrenz, die **wächst**','bei der **wachsenden** Konkurrenz','o\'sib borayotgan raqobat'],['ein Argument, das **überzeugt**','ein **überzeugendes** Argument','ishonarli dalil'],['eine Frau, die **telefoniert**','eine **telefonierende** Frau','telefonda gaplashayotgan ayol'],['Menschen, die **lachen**','**lachende** Menschen','kulayotgan odamlar']],'Partizip I als Adjektiv')}
 ${H.tbl(['','Partizip I','Partizip II'],[['Ma\'nosi','faol, hozir davom etyapti','majhul / tugagan'],['Misol','das **lesende** Kind — o\'qiyotgan bola','das **gelesene** Buch — o\'qilgan kitob'],['','die **kochende** Mutter — ovqat pishirayotgan ona','das **gekochte** Ei — qaynatilgan tuxum']],'Farqi')}`,
 ex:[
  {t:'gap',title:'5c — Partizip II + qo\'shimcha',items:['Wir ersetzen Ihre {verlorene} Karte innerhalb einer Woche. (verlieren)','Schicken Sie das {ausgefüllte} Formular per Post an uns. (ausfüllen)','Die {eingezahlten} Beträge werden sofort gutgeschrieben. (einzahlen)','Hier ist das {unterschriebene} Formular. (unterschreiben)','Das {reparierte} Fahrrad steht im Hof. (reparieren)','Die {bestellte} Kleidung ist angekommen. (bestellen)']},
  {t:'gap',title:'8a — Partizip I',items:['Preise, die sinken → {sinkende} Preise','der Austausch, der zunimmt → der {zunehmende} Austausch','wegen der Fabriken, die produzieren → wegen der {produzierenden} Fabriken','ein Argument, das überzeugt → ein {überzeugendes} Argument','die Firmen, die herstellen → die {herstellenden} Firmen','eine Frau, die telefoniert → eine {telefonierende} Frau']},
  {t:'order',title:'5d — Savol-javob',items:[{w:'Hast du das Formular schon ausgefüllt? — Ja, hier ist …',a:'Ja, hier ist das ausgefüllte Formular.'},{w:'Hast du den Vertrag schon unterschrieben? — Ja, hier ist …',a:'Ja, hier ist der unterschriebene Vertrag.'},{w:'Hast du den Pass schon kopiert? — Ja, hier ist …',a:'Ja, hier ist der kopierte Pass.'}]}],
 bg:{title:'4.3 Partizipien als Adjektive',pages:[140,141,142],ex:'Übungen'}},

{id:'k12-s5', kind:'read', ref:'KB 7', page:['kb',140], min:40, title:'Total global — globallashuv: tarafdor va qarshi',
 html:`<p><b>7a (Hören):</b> globallashuv haqidagi suhbat — iqtisodiyot o'zgardi… <b>7b:</b> Ikkita matnni o'qing va dalillarni yozing.</p>`,
 text:`# Pro — Bernd Christiansen, Toulouse
Ich finde es gut, dass unser Leben internationaler geworden ist. Man findet im Netz sofort alle Informationen, egal, wo auf der Welt etwas passiert ist. Man muss auch bedenken, dass der zunehmende Austausch, auch international, in der Forschung und Wissenschaft immer wichtiger wird. Das ist doch ein großer Vorteil, z. B. auch bei der Bekämpfung von Krankheiten. Durch die Globalisierung verbreitet sich technischer Fortschritt mit rasender Geschwindigkeit und wir haben ein viel größeres Produktangebot als früher. Positiv ist auch, dass es durch die große Konkurrenz viele billige Produkte gibt. Das nützt allen. Für uns Konsumenten sind die sinkenden Preise doch wünschenswert. Ein weiterer Pluspunkt ist, dass viele Länder von der Globalisierung profitieren und es dort wegen der produzierenden Fabriken viel mehr Wohlstand gibt als früher. Außerdem gefällt mir, dass heute alles mobiler ist, auch in der Arbeitswelt. Ich habe zum Beispiel fünf Jahre in Asien gearbeitet, jetzt lebe und arbeite ich in Frankreich. In anderen Ländern zu arbeiten ist heute viel einfacher als früher. Pauschal kann man sagen, es gibt viele überzeugende Argumente für die Globalisierung.
~ Hayotimiz xalqaroroq bo'lib qolganini yaxshi deb bilaman. Dunyoning qayerida nima bo'lmasin, internetda darhol barcha ma'lumotni topasan. Shuni ham hisobga olish kerakki, ilm-fan va tadqiqotda o'sib borayotgan, xalqaro almashinuv tobora muhim bo'lmoqda. Bu katta afzallik-ku, masalan kasalliklarga qarshi kurashda ham. Globallashuv tufayli texnik taraqqiyot shiddat bilan tarqalmoqda va bizda avvalgidan ancha katta mahsulot tanlovi bor. Kuchli raqobat tufayli ko'p arzon mahsulotlar borligi ham ijobiy. Bu hammaga foyda. Biz iste'molchilar uchun pasayayotgan narxlar albatta istalgan narsa. Yana bir afzallik — ko'p mamlakatlar globallashuvdan foyda ko'radi va u yerda ishlab chiqaruvchi fabrikalar tufayli avvalgidan ancha ko'p farovonlik bor. Bundan tashqari, bugun hamma narsa, ish dunyosi ham, harakatchanroq ekani menga yoqadi. Masalan, men besh yil Osiyoda ishladim, hozir Fransiyada yashayman va ishlayman. Boshqa mamlakatlarda ishlash bugun avvalgidan ancha oson. Umuman olganda aytish mumkinki, globallashuv foydasiga ko'plab ishonarli dalillar bor.

# Contra — Sada Bousaid, Mannheim
Ich sehe die Globalisierung eher kritisch. Mein Nachbar hat bei einem Handyhersteller in der Produktion gearbeitet und vor ein paar Jahren seine Stelle verloren. Die komplette Produktion wurde in ein anderes Land verlegt. Und warum? Weil die Firma dort billiger produzieren kann. Dort arbeiten die Leute unter schlechteren Bedingungen für weniger Geld. Das ist doch ein wichtiges Argument gegen die Globalisierung. Ich finde, man sollte sich überlegen, ob langsam steigende Preise wirklich immer nur negativ sind. Und man muss auch bedenken, dass kleinere Firmen bei dieser wachsenden Konkurrenz auf dem Weltmarkt oft nicht überleben können. Es ist wirklich sehr problematisch, dass die Unterschiede zwischen Arm und Reich immer größer werden. Und dann sind da noch die zunehmenden Umweltprobleme. Durch die Globalisierung werden viele Waren teilweise rund um die Welt transportiert, bevor sie beim Verbraucher ankommen. Das ist aus meiner Sicht ein echter Irrsinn. Man könnte sehr viel CO2 reduzieren, wenn die herstellenden Firmen dort produzieren, wo die Waren auch gebraucht werden, und nicht irgendwo, wo es billiger ist.
~ Men globallashuvga ko'proq tanqidiy qarayman. Qo'shnim telefon ishlab chiqaruvchi kompaniyada ishlab chiqarishda ishlagan va bir necha yil oldin ishini yo'qotgan. Butun ishlab chiqarish boshqa mamlakatga ko'chirildi. Nega? Chunki firma u yerda arzonroq ishlab chiqara oladi. U yerda odamlar yomonroq sharoitda kamroq pulga ishlaydi. Bu globallashuvga qarshi muhim dalil-ku. Menimcha, sekin o'sayotgan narxlar rostdan doim faqat salbiymi — buni o'ylab ko'rish kerak. Shuni ham hisobga olish kerakki, jahon bozoridagi bu o'sib borayotgan raqobatda kichikroq firmalar ko'pincha omon qola olmaydi. Boy va kambag'al o'rtasidagi farq tobora kattalashayotgani — rostdan juda muammoli. Yana o'sib borayotgan ekologik muammolar ham bor. Globallashuv tufayli ko'p tovarlar iste'molchiga yetib borguncha qisman butun dunyo bo'ylab tashiladi. Bu men uchun haqiqiy telbalik. Agar ishlab chiqaruvchi firmalar tovarlar kerak bo'lgan joyda ishlab chiqarsa, qayerdadir arzonroq joyda emas, juda ko'p CO2 ni kamaytirish mumkin bo'lardi.`,
 notes:[{m:'der zunehmende Austausch',t:'<b>Partizip I</b>: zunehmen → zunehmen<b>d</b> + e — «o\'sib borayotgan».'},{m:'mit rasender Geschwindigkeit',t:'Partizip I: rasen → rasend + er (Dativ f, artiklsiz) — «shiddatli».'},{m:'die sinkenden Preise',t:'Partizip I: sinkend + en.'},{m:'wegen der produzierenden Fabriken',t:'Partizip I, Genitiv ko\'plik: produzierend + en.'},{m:'viele überzeugende Argumente',t:'Partizip I: überzeugend + e.'},{m:'langsam steigende Preise',t:'Partizip I: steigend + e.'},{m:'bei dieser wachsenden Konkurrenz',t:'Partizip I: wachsend + en.'},{m:'die zunehmenden Umweltprobleme',t:'Partizip I.'},{m:'die herstellenden Firmen',t:'Partizip I: herstellend + en.'},{m:'Die komplette Produktion wurde in ein anderes Land verlegt',t:'Passiv Präteritum.'},{m:'Man muss auch bedenken, dass',t:'Dalil kiritish iborasi: «Shuni ham hisobga olish kerakki…».'}],
 after:`<h4>Dalil keltirish iboralari (7c)</h4>${H.tbl(['Dalilni boshlash','Tarafdor (Pro)','Qarshi (Contra)'],[['Man muss auch bedenken, dass …','Ich finde es gut, dass …','Ich sehe … eher kritisch.'],['Ich finde, …','Das ist doch ein (großer) Vorteil.','Das ist doch ein wichtiges Argument gegen …'],['Man sollte sich überlegen, ob …','Positiv ist auch, dass …','Es ist wirklich sehr problematisch, dass …'],['Das ist für mich / aus meiner Sicht …','Ein weiterer Pluspunkt ist, dass …','Dann sind da noch die Probleme mit …'],['Pauschal kann man sagen, …','Außerdem gefällt mir, dass …','Das ist aus meiner Sicht ein echter Irrsinn.']],'Argumente nennen')}`},

{id:'k12-s6', kind:'write', ref:'KB 7d–e', page:['kb',140], min:40, title:'Globallashuv haqida fikringiz (B1 imtihon formatida)',
 prompt:'Schreiben Sie einen Forumsbeitrag (ca. 120 Wörter) zum Thema „Globalisierung — pro und contra": Nennen Sie mindestens zwei Vorteile und zwei Nachteile, geben Sie Beispiele aus Usbekistan und sagen Sie Ihre eigene Meinung. Benutzen Sie Redemittel aus 7c, Partizip I/II als Adjektiv und einen Satz mit je …, desto …', min:110,
 criteria:'B1 Schreiben mezonlari: mazmun (pro, contra, fikr), dalil iboralari, Partizip sifatlar, je…desto, bog\'lovchilar.'},

{id:'k12-s7', kind:'task', ref:'KB 9', page:['kb',141], min:10, title:'Aussprache: so\'z urg\'usi',
 html:`${H.note('Urg\'u odatda **so\'z o\'zagida**: be**zah**len, die Be**zah**lung, er**fah**ren, ver**än**dern. Qo\'shma so\'zlarda — **birinchi** so\'zda: der **Welt**markt, das **Pass**wort, der **Dau**erauftrag.')}${H.say('zahlen','bezahlen','die Bezahlung','verändern','die Veränderung','der Weltmarkt','das Passwort','der Benutzername','der Dauerauftrag','die Kontoführungsgebühr')}`},

{id:'k12-s8', kind:'read', ref:'KB 10', page:['kb',142], min:30, title:'Mit gutem Gewissen — vijdon savollari',
 text:`# A — Lars S., München
Bei uns in der Stadt gibt es Zeitungskästen, aus denen man sich die Zeitungen einfach nehmen kann und das Geld selbst einwirft. Das Konzept basiert also auf der Ehrlichkeit der Kunden, denn niemand kann nachprüfen, ob man bezahlt hat oder ob man betrügt. So wird Dieben das Stehlen leicht gemacht. Ich hole mir jeden Morgen meine Zeitung aus dem Kasten, aber natürlich habe ich nicht immer genug Kleingeld. Ist es okay, an manchen Tagen gar nicht oder zu wenig zu bezahlen? Und dafür an anderen Tagen mehr? Im Durchschnitt bezahle ich ja für jede Zeitung. Aber wenn das Geld dann zwischendurch aus dem Kasten geholt wird, ist vielleicht zu wenig drin. Muss ich deshalb auf meine Zeitung verzichten, wenn ich das Kleingeld nicht habe?
~ Bizning shaharda gazeta qutilari bor — ulardan gazetani shunchaki olib, pulni o'zing tashlaysan. Demak, konsepsiya mijozlarning halolligiga asoslangan, chunki hech kim to'laganingni yoki aldayotganingni tekshira olmaydi. Shunday qilib o'g'rilarga o'g'irlik oson qilingan. Men har kuni ertalab qutidan gazetamni olaman, lekin albatta doim yetarli maydam bo'lmaydi. Ba'zi kunlari umuman to'lamaslik yoki kam to'lash — va buning o'rniga boshqa kunlari ko'proq to'lash mayli? O'rtacha hisobda har bir gazeta uchun to'layman-ku. Lekin pul oraliqda qutidan olinsa, ichida balki kam bo'ladi. Shuning uchun maydam bo'lmasa, gazetamdan voz kechishim kerakmi?

# B — Anja P., Bielefeld
Zu meinem letzten Geburtstag habe ich von Freunden eine Vase bekommen, die ich wirklich hässlich finde. Ich war ein bisschen überrascht. Denn wer mich gut kennt, schenkt mir so etwas nicht. Jetzt steht sie im Keller und ist voll Staub. Nächste Woche hat meine Nachbarin Geburtstag. Ich weiß, dass sie die Vase wunderschön finden würde. Ist es in Ordnung, wenn ich ein Geschenk, das ich bekommen habe, weiterverschenke? So muss ich kein Geschenk für sie kaufen und spare Geld. Wären meine Freunde nicht sehr verletzt, wenn sie das erfahren würden? Oder kann man mit geschenkten Dingen tun, was man möchte? Schließlich gehört die Vase ja jetzt mir und ich kann entscheiden. Niemand kann mir einen Vorwurf machen, oder?
~ Oxirgi tug'ilgan kunimda do'stlarimdan rostdan xunuk deb hisoblaydigan vaza oldim. Biroz hayron qoldim. Chunki meni yaxshi biladigan odam bunday narsa sovg'a qilmaydi. Hozir u yerto'lada turibdi va changga to'lgan. Keyingi hafta qo'shnimning tug'ilgan kuni. Bilaman, u vazani juda chiroyli deb hisoblardi. Olgan sovg'amni boshqaga sovg'a qilsam to'g'rimi? Shunda unga sovg'a sotib olishim shart emas va pul tejayman. Do'stlarim bilib qolsa, qattiq xafa bo'lishmasmidi? Yoki sovg'a qilingan narsalar bilan xohlagancha ish qilsa bo'ladimi? Axir vaza endi meniki va men qaror qila olaman. Hech kim meni ayblay olmaydi, to'g'rimi?`,
 notes:[{m:'aus denen man sich die Zeitungen einfach nehmen kann',t:'Relativsatz + predlog: aus <b>denen</b> (Dativ ko\'plik).'},{m:'So wird Dieben das Stehlen leicht gemacht',t:'Passiv + Dativ: Dieb<b>en</b> (ko\'plik, Dativ).'},{m:'mit geschenkten Dingen',t:'<b>Partizip II sifat</b>: geschenkt + en — «sovg\'a qilingan narsalar».'},{m:'Wären meine Freunde nicht sehr verletzt, wenn sie das erfahren würden',t:'Konjunktiv II (4-bob).'}],
 after:`${H.tbl(['Qabul qilish / qo\'llab-quvvatlash','Rad etish'],[['Ich finde es in Ordnung, wenn …','Ich finde es wirklich nicht gut, wenn …'],['Für mich ist es okay, …','Auf keinen Fall sollte man …'],['Ich habe kein Problem damit, dass …','Ich finde es falsch / schlimm / unmöglich, wenn …'],['Man muss akzeptieren / tolerieren, wenn …','So ein Verhalten lehne ich ab, weil …']],'Munozara iboralari')}${H.note('**Strategiya — munozarada so\'z olish:** ko\'z bilan qarash, yo\'talib qo\'yish yoki «Entschuldigung» deb gapirmoqchi ekaningizni bildiring. Boshqalarning pauzalaridan foydalaning.')}`},

{id:'k12-s9', kind:'speak', ref:'KB 10c–e', page:['kb',142], min:20, title:'Siz nima qilardingiz?',
 prompt:'Diskutieren Sie eine Gewissensfrage: Sie sind beim Einkaufen und merken nach dem Bezahlen, dass nur drei Becher Joghurt berechnet wurden. Sie haben aber vier genommen. Was würden Sie tun? Und was sagen Sie zu Lars (Zeitungskasten) und Anja (Vase weiterverschenken)? Begründen Sie Ihre Meinung.',
 hints:['Ich finde es in Ordnung, wenn …','Auf keinen Fall sollte man …','Ich würde zurückgehen und …, weil …','So ein Verhalten lehne ich ab, weil …','Ich habe kein Problem damit, dass Anja die Vase weiterverschenkt, denn …']},

{id:'k12-s10', kind:'read', ref:'KB 11', page:['kb',143], min:35, title:'Die Fuggerei in Augsburg — dunyodagi eng qadimiy ijtimoiy turar-joy',
 text:`# Die Fuggerei in Augsburg
A: Die Fuggerei in Augsburg ist die älteste Sozialsiedlung der Welt. Jakob Fugger, Mitglied der reichen und bekannten Augsburger Kaufmannsfamilie, gründete 1521 diese Siedlung, um armen und bedürftigen Augsburgern zu helfen. Für die damalige Zeit war die Konzeption „Hilfe zur Selbsthilfe" sehr fortschrittlich.
~ Augsburgdagi Fuggerei — dunyodagi eng qadimiy ijtimoiy turar-joy. Boy va mashhur Augsburg savdogar oilasining a'zosi Yakob Fugger 1521-yilda kambag'al va muhtoj augsburgliklarga yordam berish uchun bu turar-joyni tashkil qildi. O'sha davr uchun «o'z-o'ziga yordam berishga yordam» konsepsiyasi juda ilg'or edi.

B: Handwerker und Arbeiter, die ohne Schuld, z. B. durch Krankheit, in finanzielle Schwierigkeiten geraten waren, konnten in die Fuggerei ziehen. Dort oder auch außerhalb der Fuggerei konnten sie arbeiten und Geld verdienen. Wenn sie sich finanziell erholt hatten, zogen sie wieder aus. Von 1681 bis 1694 lebte auch Franz Mozart, der Urgroßvater von Wolfgang Amadeus Mozart, in der Fuggerei.
~ Aybsiz, masalan kasallik tufayli moliyaviy qiyinchilikka tushib qolgan hunarmand va ishchilar Fuggereiga ko'chib o'tishi mumkin edi. U yerda yoki Fuggereidan tashqarida ishlab, pul topishlari mumkin edi. Moliyaviy ahvoli tiklangach, yana ko'chib ketishardi. 1681-yildan 1694-yilgacha Volfgang Amadey Motsartning chevarasi (katta bobosi) Frants Motsart ham Fuggereida yashagan.

C: Die Wohnungen sind jeweils 60 Quadratmeter groß, was in der Entstehungszeit ziemlich groß war. Die Fuggerei mit acht Gassen, einer „Stadtmauer" aus Stein, drei Toren und einer Kirche ist wie eine Stadt in der Stadt. Für Besucher ist aber nur ein Tor geöffnet, das jede Nacht geschlossen und von 22 bis 5 Uhr von einem Nachtwächter bewacht wird. Fuggereibewohner, die bis 24 Uhr durch das Tor gehen, geben dem Nachtwächter 50 Cent, danach 1 Euro.
~ Har bir kvartira 60 kvadrat metr — bu qurilgan davrda ancha katta edi. Sakkizta tor ko'chasi, toshdan «shahar devori», uchta darvozasi va cherkovi bilan Fuggerei shahar ichidagi shaharga o'xshaydi. Lekin mehmonlar uchun faqat bitta darvoza ochiq — u har kecha yopiladi va soat 22 dan 5 gacha tungi qorovul tomonidan qo'riqlanadi. Soat 24 gacha darvozadan o'tgan Fuggerei aholisi qorovulga 50 sent, undan keyin 1 yevro beradi.

D: Noch heute wohnen in den 140 kleinen Wohnungen der 67 Häuser 150 bedürftige Augsburger. Die Bewohner zahlen dafür eine symbolische Jahresmiete von 88 Cent und zusätzlich die Nebenkosten (ca. 85 Euro pro Monat). Um dort wohnen zu dürfen, muss man allerdings Augsburger und katholisch sein und sich in der Fuggerei engagieren. Außerdem beten die Bewohner dreimal täglich. Bis heute wird die Siedlung aus dem Stiftungsvermögen von Jakob Fugger finanziert, zu dem zahlreiche Wälder und Immobilien gehören.
~ Hozir ham 67 ta uyning 140 ta kichik kvartirasida 150 nafar muhtoj augsburglik yashaydi. Aholi buning uchun yiliga ramziy 88 sent ijara va qo'shimcha kommunal xarajatlar (oyiga taxminan 85 yevro) to'laydi. Lekin u yerda yashash huquqiga ega bo'lish uchun augsburglik va katolik bo'lish hamda Fuggereida faol ishtirok etish kerak. Bundan tashqari, aholi kuniga uch marta ibodat qiladi. Turar-joy bugungacha Yakob Fuggerning ko'plab o'rmon va ko'chmas mulkdan iborat jamg'arma mablag'idan moliyalashtiriladi.

E: Inzwischen zählt die Fuggerei auch zu den touristischen Attraktionen der Stadt Augsburg. Neben einem Spaziergang durch die Fuggerei kann man das Fuggereimuseum besuchen. Auch zwei Wohnungen kann man besichtigen: eine im Originalzustand mit Möbeln, die aus dem 18. Jahrhundert stammen, und eine, die zeigt, wie die Bewohner heute leben.
~ Hozir Fuggerei Augsburg shahrining turistik diqqatga sazovor joylaridan biri hamdir. Fuggerei bo'ylab sayrdan tashqari Fuggerei muzeyiga borish mumkin. Ikkita kvartirani ham ko'rish mumkin: biri XVIII asr mebellari bilan asl holatida, ikkinchisi esa aholining bugun qanday yashashini ko'rsatadi.`,
 notes:[{m:'die ohne Schuld … in finanzielle Schwierigkeiten geraten waren',t:'Relativsatz + <b>Plusquamperfekt</b>: geraten waren.'},{m:'Wenn sie sich finanziell erholt hatten',t:'Plusquamperfekt: erholt hatten.'},{m:'was in der Entstehungszeit ziemlich groß war',t:'<b>was</b> — butun gapga ishora (11-bob).'},{m:'das jede Nacht geschlossen und … von einem Nachtwächter bewacht wird',t:'Relativsatz + Passiv.'},{m:'wird die Siedlung … finanziert',t:'Passiv Präsens.'},{m:'zu dem zahlreiche Wälder und Immobilien gehören',t:'Relativsatz + predlog: zu <b>dem</b> (= zum Stiftungsvermögen).'}],
 ex:[{t:'mc',title:'Matn bo\'yicha savollar',items:[{q:'Wann wurde die Fuggerei gegründet?',o:['1521','1681','1694'],a:0},{q:'Wie hoch ist die Jahresmiete?',o:['88 Euro','88 Cent','85 Euro'],a:1},{q:'Wer lebte von 1681 bis 1694 in der Fuggerei?',o:['Wolfgang Amadeus Mozart','Franz Mozart, sein Urgroßvater','Jakob Fugger'],a:1},{q:'Was muss man tun, um dort zu wohnen?',o:['Augsburger und katholisch sein und sich engagieren','viel Geld haben','nur Tourist sein'],a:0}]}]},

{id:'k12-s11', kind:'write', ref:'KB 11a, e', page:['kb',143], min:30, title:'Xayriya loyihasi haqida',
 prompt:'Wen oder was würden Sie gern finanziell unterstützen, wenn Sie genug Geld hätten? Stellen Sie außerdem ein wohltätiges Projekt (aus Usbekistan oder der Welt) in einem kurzen Text vor (ca. 100 Wörter). Benutzen Sie Konjunktiv II, Passiv und Partizipien als Adjektiv.', min:90,
 criteria:'Konjunktiv II, Passiv, Partizip sifatlar, mazmun.'},

{id:'k12-s12', kind:'task', ref:'KB 12–14', page:['kb',144], min:15, title:'Film: Tauschring — xizmat almashish',
 html:`<p><b>Tauschring</b> — pul o'rniga vaqt (soatlar, «Talente») bilan xizmat almashadigan jamiyat: kimdir bog'da yordam beradi, evaziga boshqasi kompyuterni sozlab beradi.</p>${H.ex('„Es ist ganz wichtig, dass jede Tätigkeit gleich viel wert ist. Es geht nur um die Zeit, die getauscht wird." | «Har bir faoliyat bir xil qadrga ega bo\'lishi juda muhim. Gap faqat almashtiriladigan vaqtda.»')}`},

{id:'k12-s13', kind:'task', ref:'KB 145', page:['kb',145], min:15, title:'Kurz und klar — xulosa',
 html:()=>`${H.tbl(['Mavzu','Asosiy narsa'],[['Bank','Ich möchte ein Konto eröffnen / einen Kredit aufnehmen. Wie hoch sind die Gebühren?'],['Dalillar','Man muss auch bedenken, dass … / Ein weiterer Pluspunkt ist … / Ich sehe … eher kritisch.'],['Munozara','Ich finde es in Ordnung, wenn … / So ein Verhalten lehne ich ab, weil …'],['je … desto','**Je** öfter man …[[macht]], **desto** leichter **wird** es.'],['Partizip II','die gespeichert**e** PIN — saqlangan'],['Partizip I','steigend**e** Preise — o\'sayotgan']])}`},

{id:'k12-ub', kind:'ub', ref:'ÜB 138–147', page:['ub',138], min:120, title:'Übungsbuch — 12-bob mashqlari',
 html:`${H.tbl(['Sahifa','Mashqlar','Mavzu'],[['ÜB 138–140','1–3','Pul, bank so\'zlari; **je … desto**'],['ÜB 141–142','4–6','Broshyura, **Partizip II**'],['ÜB 143–144','7–8','Globallashuv, **Partizip I**'],['ÜB 145–146','9–11','Vijdon savollari, matn'],['ÜB 147','Das kann ich','O\'zingizni tekshiring'],['ÜB 160','—','Imtihonga tayyorgarlik']])}
 ${H.tip('Tabriklayman! 🎉 Bu oxirgi bob. Endi «Kunlik reja»dagi yakuniy takrorlash kunlariga o\'ting.')}`},
],
words:[
['die Ausgabe, -n','xarajat'],['die Einnahme, -n','daromad, tushum'],['die Zahlung, -en','to\'lov'],['die Schulden (Pl.)','qarzlar'],['das Bargeld (Sg.)','naqd pul'],['der Schein, -e','qog\'oz pul'],['die Münze, -n','tanga'],['das Kleingeld (Sg.)','mayda pul'],['der Geldbetrag, ¨-e','pul summasi'],['der Beleg, -e','chek, hujjat'],['gering','kam, oz'],['pauschal','umumiy, yaxlit'],['monatlich','oylik'],['fällig','to\'lov muddati kelgan'],['die Rate, -n','bo\'lib to\'lash qismi'],['versäumen','o\'tkazib yubormoq'],['regieren','boshqarmoq, hukmronlik qilmoq'],
['das Bankgeschäft, -e','bank operatsiyasi'],['der/die Bankangestellte, -n','bank xodimi'],['die BIC, -s','BIC (bank kodi)'],['die IBAN, -s','IBAN (hisob raqami)'],['die Kontoeröffnung, -en','hisob ochish'],['die Kontodaten (Pl.)','hisob ma\'lumotlari'],['die Kontoführungsgebühr, -en','hisob yuritish to\'lovi'],['der Kontoauszug, ¨-e','hisob ko\'chirmasi'],['der Dauerauftrag, ¨-e','doimiy to\'lov topshirig\'i'],['der Kredit, -e','kredit'],['auf|nehmen','(kredit) olmoq'],['fristgerecht','o\'z muddatida'],['abhängig','bog\'liq'],['an|fallen, er fällt an, fiel an, ist angefallen','(xarajat) paydo bo\'lmoq'],['an|geben, er gibt an, gab an, hat angegeben','ko\'rsatmoq (ma\'lumot)'],['ein|tragen, er trägt ein, trug ein, hat eingetragen','kiritmoq, yozmoq'],['ein|zahlen','(pul) kiritmoq'],['gut|schreiben','hisobga o\'tkazmoq'],['überziehen, er überzieht, überzog, hat überzogen','(hisobni) minusga tushirmoq'],['der Zins, -en','foiz'],['der Verlust, -e','yo\'qotish'],['die Kopie, -n','nusxa'],
['das Online-Banking (Sg.)','onlayn-banking'],['der Benutzername, -n','foydalanuvchi nomi'],['sich ein|loggen','tizimga kirmoq'],['der Log-in, -s','kirish'],['die Fotoüberweisung, -en','surat orqali o\'tkazma'],['die Ansicht, -en','ko\'rinish'],['das Menü, -s','menyu'],
['die Globalisierung (Sg.)','globallashuv'],['global','global'],['fortschrittlich','ilg\'or'],['der Konsument, -en','iste\'molchi'],['die Konsumentin, -nen','iste\'molchi (ayol)'],['der Verbraucher, -','iste\'molchi'],['die Verbraucherin, -nen','iste\'molchi (ayol)'],['der Weltmarkt, ¨-e','jahon bozori'],['das Produktangebot, -e','mahsulot tanlovi'],['verlegen','ko\'chirmoq (ishlab chiqarishni)'],['der Wohlstand (Sg.)','farovonlik'],['die Forschung, -en','tadqiqot'],['die Wissenschaft, -en','fan, ilm'],['nützen','foyda bermoq'],['profitieren (von + D.)','foyda ko\'rmoq'],['problematisch','muammoli'],['pro','tarafdor'],['contra','qarshi'],['der Pluspunkt, -e','afzallik'],
['das Gewissen, -','vijdon'],['befürworten','qo\'llab-quvvatlamoq'],['tolerieren','toqat qilmoq'],['merken','sezmoq'],['bedenken, er bedenkt, bedachte, hat bedacht','hisobga olmoq'],['betrügen, er betrügt, betrog, hat betrogen','aldamoq'],['die Sicht, -en','nuqtai nazar'],['der Vorwurf, ¨-e','ayblov, tanbeh'],['die Schuld (Sg.)','ayb'],['geraten','tushib qolmoq (qiyin ahvolga)'],['das Versprechen, -','va\'da'],['wünschenswert','istalgan, maqbul'],['der Zustand, ¨-e','holat'],
['aus|ziehen, er zieht aus, zog aus, ist ausgezogen','ko\'chib chiqmoq'],['fort','uzoqda, ketgan'],['drin sein','ichida bo\'lmoq'],['zu Wort kommen','gapirish imkonini olmoq'],['stammen (aus + D.)','… dan kelib chiqmoq'],['überleben','omon qolmoq'],['irgendwo','qayerdadir'],['nirgendwo','hech qayerda'],['je …, desto / umso','qancha …, shuncha'],['der Kasten, ¨-','quti'],['der Staub (Sg.)','chang'],['teilweise','qisman'],['zusätzlich','qo\'shimcha']
],
};
DICT_SRC.push(`
regieren|boshqarmoq|v|regiert
Bankgeschäft|bank operatsiyasi|n|Bankgeschäfte
Standardübersicht|standart ko'rinish|f
Konto|hisob (bank)|n|Konten
anpassen|moslashtirmoq|v
Log-in|tizimga kirish|m
geändert|o'zgartirilgan|adj|geänderte
Ansicht|ko'rinish; fikr|f
fotografiert|suratga olingan|adj|fotografierte
Rechnung|hisob-faktura|f
Betrag|summa|m
Kontodaten|hisob ma'lumotlari|pl
übernommen|olingan|adj|übernommenen
anschließend|keyin|adv
Bedarf|ehtiyoj|m
korrigieren|tuzatmoq|v|korrigiert
Webseite|veb-sahifa|f
gesichert|himoyalangan|adj|gesicherten
Zugang|kirish|m
anmelden|kirmoq, ro'yxatdan o'tmoq (sich)|v|Melden an
Benutzername|foydalanuvchi nomi|m|Benutzernamen
Passwort|parol|n
Überweisung|pul o'tkazmasi|f|Überweisungen
Inland|mamlakat ichi|n
Dauerauftrag|doimiy topshiriq|m|Daueraufträge
überwiesen|o'tkazilgan|adj|überwiesene
Empfänger|oluvchi|m
gespeichert|saqlangan|adj|gespeicherte
PIN|PIN-kod|f
eingeloggt|tizimga kirgan|adj
Menü|menyu|n
eintragen|kiritmoq|v|tragen ein
Wunsch-PIN|xohlagan PIN|f
Bernd|Bernd|phr
Christiansen|Kristiansen (familiya)|phr
Toulouse|Tuluza|n
international|xalqaro|adj|internationaler
Netz|internet; to'r|n
bedenken|hisobga olmoq|v
zunehmend|o'sib borayotgan|adj|zunehmende,zunehmenden
Forschung|tadqiqot|f
Wissenschaft|fan|f
Bekämpfung|kurash|f
Globalisierung|globallashuv|f
verbreiten|tarqalmoq (sich)|v|verbreitet
technisch|texnik|adj|technischer
Fortschritt|taraqqiyot|m
rasend|shiddatli|adj|rasender
Produktangebot|mahsulot tanlovi|n
positiv|ijobiy|adj
Konkurrenz|raqobat|f
nützen|foyda bermoq|v
Konsument|iste'molchi|m|Konsumenten|n-Deklination
sinkend|pasayayotgan|adj|sinkenden
wünschenswert|istalgan|adj
weiter|yana bir|adj|weiterer
Pluspunkt|afzallik|m
profitieren|foyda ko'rmoq|v
produzierend|ishlab chiqaruvchi|adj|produzierenden
Fabrik|fabrika|f|Fabriken
Wohlstand|farovonlik|m
mobil|harakatchan|adj|mobiler
Asien|Osiyo|n
Frankreich|Fransiya|n
pauschal|umuman|adj
überzeugend|ishonarli|adj|überzeugende,überzeugendes
Argument|dalil|n|Argumente
Sada|Sada|phr
Bousaid|Busaid (familiya)|phr
Mannheim|Mannxaym|n
kritisch|tanqidiy|adj
Handyhersteller|telefon ishlab chiqaruvchi|m
komplett|butun|adj|komplette
verlegen|ko'chirmoq|v|verlegt
billig|arzon|adj|billiger
Bedingung|sharoit|f|Bedingungen
steigend|o'sayotgan|adj|steigende
negativ|salbiy|adj
wachsend|o'sib borayotgan|adj|wachsenden
Weltmarkt|jahon bozori|m
überleben|omon qolmoq|v
problematisch|muammoli|adj
Unterschied|farq|m|Unterschiede
Arm|kambag'al (Arm und Reich)|n
Reich|boy (Arm und Reich)|n
Umweltproblem|ekologik muammo|n|Umweltprobleme
teilweise|qisman|adv
transportieren|tashimoq|v|transportiert
Verbraucher|iste'molchi|m
Sicht|nuqtai nazar|f
Irrsinn|telbalik|m
CO2|karbonat angidrid|phr
reduzieren|kamaytirmoq|v
herstellend|ishlab chiqaruvchi|adj|herstellenden
Gewissen|vijdon|n
Lars|Lars|phr
Zeitungskasten|gazeta qutisi|m|Zeitungskästen
einwerfen|tashlamoq|v|wirft ein
Konzept|konsepsiya|n
basieren|asoslanmoq|v|basiert
Ehrlichkeit|halollik|f
nachprüfen|tekshirmoq|v
betrügen|aldamoq|v|betrügt
Dieb|o'g'ri|m|Dieben
Stehlen|o'g'irlik|n
Kasten|quti|m
Kleingeld|mayda pul|n
Durchschnitt|o'rtacha|m
drin|ichida|adv
Anja|Anya|phr
Bielefeld|Bilefeld|n
hässlich|xunuk|adj
überrascht|hayron|adj
schenken|sovg'a qilmoq|v
Keller|yerto'la|m
Staub|chang|m
Nachbarin|qo'shni (ayol)|f
wunderschön|juda chiroyli|adj
Geschenk|sovg'a|n
weiterverschenken|boshqaga sovg'a qilmoq|v
verletzt|xafa; yaralangan|adj
geschenkt|sovg'a qilingan|adj|geschenkten
Vorwurf|ayblov|m
Fuggerei|Fuggerei (Augsburgdagi turar-joy)|f
Augsburg|Augsburg|n
Sozialsiedlung|ijtimoiy turar-joy|f
Jakob|Yakob|phr
Fugger|Fugger (familiya)|phr
Augsburger|augsburglik|m|Augsburgern
Kaufmannsfamilie|savdogar oilasi|f
Siedlung|turar-joy mavzesi|f
damalig|o'sha davrdagi|adj|damalige
Konzeption|konsepsiya|f
Selbsthilfe|o'z-o'ziga yordam|f
fortschrittlich|ilg'or|adj
Schuld|ayb|f
geraten|tushib qolmoq|v
Franz|Frants|phr
Mozart|Motsart|phr
Urgroßvater|katta bobo|m
Wolfgang|Volfgang|phr
Amadeus|Amadey|phr
Quadratmeter|kvadrat metr|m
Entstehungszeit|paydo bo'lgan davr|f
Stadtmauer|shahar devori|f
Stein|tosh|m
Nachtwächter|tungi qorovul|m
bewachen|qo'riqlamoq|v|bewacht
Fuggereibewohner|Fuggerei aholisi|m
Cent|sent|m
symbolisch|ramziy|adj|symbolische
Jahresmiete|yillik ijara|f
zusätzlich|qo'shimcha|adv
Nebenkosten|kommunal xarajatlar|pl
katholisch|katolik|adj
beten|ibodat qilmoq|v
Stiftungsvermögen|jamg'arma mablag'i|n
Immobilie|ko'chmas mulk|f|Immobilien
touristisch|turistik|adj|touristischen
Attraktion|diqqatga sazovor joy|f|Attraktionen
Fuggereimuseum|Fuggerei muzeyi|n
Originalzustand|asl holat|m
Jahrhundert|asr|n
stammen|kelib chiqmoq|v
`);
