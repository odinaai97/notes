/* Shadowing videolari (YouTube, 20–45 daqiqa). Har bir bob kunlari uchun mavzuga mos videolar.
   Format: id|davomiylik|kanal|sarlavha */
(function(){
const P={
1:`O0NSIIIO3co|26:00|Deutsch lernen mit Podcasts|Podcast auf Deutsch B1-B2 | Reisen und Urlaub
7lyvGrYbMd0|35:48|Learn German Through Listening|Deutsch Podcast B1–B2 | Über Reisen sprechen
hSCNAzY0RMw|43:09|Learn German Through Listening|Über Reisen und Urlaubserlebnisse sprechen | B1–B2
UZeAUq0YBCU|39:10|Learn German Through Listening|Über Urlaub & Reiseplanung sprechen | B1–B2
9UbCSrVf6Sg|21:20|Deutsch lernen mit Podcasts|Reisen in Deutschland | Die schönsten Orte | B1–B2
Iz7KWg7BNDE|22:07|Deutsch lernen mit Podcasts|Travel Vocabulary | Podcast auf Deutsch A2–B1
lgaaMwZFA3k|37:07|Deutsch Lernen mit Nipro|Deutsch sprechen üben: Einen Urlaub planen | A2–B2
pdKvodqmqNA|25:14|Deutsch mit Rima|Sprich mit Rima #3 | Über Reisen auf Deutsch sprechen | B1
oApfFTBDgX0|36:28|Deutsch Lernen.|Deutsch lernen A2-B1: Unser Traumurlaub
lT8qA_IthLc|29:25|Learn German Through Listening|Podcast auf Deutsch B1-B2 | Episode 20 | Am Flughafen`,
2:`EZoscHIjzTA|35:48|Easy.deutsch.Podcast|Deutsch Shadowing Training | 150 echte Alltagssätze B1-C1
HaXSxHY7iic|31:29|Deutsch Lernen.|Deutsch sprechen ohne nachzudenken | Shadowing B1-B2 | Folge 1
KvZbFeN3Kpo|31:09|German Echo|Shadowing-Übung B1–B2 | Deutsch fließend sprechen
qCV8Ag1blAI|30:46|Entspannt Deutsch Lernen|Deutsch Shadowing: Fließend sprechen ohne Nachdenken
ORrlCpHzCIg|28:02|Deutsch mit Rima|Deutsch sprechen ohne Übersetzen | Shadowing B1/B2 | Video 2
tlGBiQtXvOQ|29:13|Deutsch mit Rima|Deutsch hören und sprechen wie ein Muttersprachler #1 | Shadowing B1–B2
4J2plQPORJk|22:18|German Echo|Speak German While Shopping | 120 Useful Phrases | Shadowing
fVy22Op5WoQ|30:50|Simply Deutsch|Deutsch hören und verstehen: 30 Minuten tägliche Übungen
qlnxOzJ6eR8|38:46|Enjoy German Practice|Häufige Fragen auf Deutsch & perfekte Antworten | B1–B2
jLGu-GeUxKM|33:58|Deutsch Lernen schnell|Deutsch hören und verstehen | 30 Minuten Hörtraining B1-B2`,
3:`54Oc03D4sI0|36:21|Easy German|How Germans Communicate With Their Neighbors
sHORtofICt0|33:44|Easy German|What's More Important in Germany Than Friendliness
oATMiN4sNuk|33:40|Easy German|Culture Shock: Germany | Easy German Podcast 515
KoupCFKNXUo|33:27|Easy German|Small Talk (in Slow German)
_H4MRuUUJs8|32:59|Easy German|Making Polite Requests in Slow German
vZO8g98A82o|27:37|Deutsch Lernen.|Deutsch Shadowing A2–B1 | Sprechen & Nachsprechen
dJIfq9z_53k|28:52|Deutsche Gespräche Podcast|300 Sätze für Smalltalk & Freundschaften B1 B2 | Shadowing
vPOuZ7AKeA8|21:49|Dein Sprachcoach|Small Talk für den Alltag und deine Deutschprüfung
5_X4Xo5C3Sg|30:39|Simply Deutsch|So sprichst du über deinen Tag auf Deutsch
mZA7I5STb7k|26:51|Simply Deutsch|Über die tägliche Routine sprechen`,
P3:`PuvQDHDbpyQ|43:20|Deutsch lernen mit uns|Dialoge B1 | Deutsch lernen durch Hören | 1
7jy5mQPVdqY|43:22|Deutsch lernen mit uns|Dialoge B1 | Deutsch lernen durch Hören | 10`,
4:`B4nckR5jw-0|43:14|Perfect Deutsch|First Job Interview in Germany (A2-B1) – Bewerbungsgespräch
9TBvGCc2lcs|35:24|Simply Deutsch|Die 10 häufigsten Fragen im Vorstellungsgespräch
PJ3Ng7yK-is|43:55|Learn German Through Listening|Über Vorstellungsgespräche sprechen | B1–B2
LuiJ2wP1fPM|32:20|Enjoy German Practice|Vorstellungsgespräch-Simulation | Deutsch-Podcast
Y0GQh8Ya_Is|23:03|Let's GO! Deutsch|20 Minuten Deutsch sprechen - Vorstellungsgespräch
gwI_jywuE14|29:47|Deutsch Lernen schnell|Vorstellungsgespräch auf Deutsch | 10 Fragen | B1–B2
E1It3nthJXY|26:23|German Conversations|Bewerbungsgespräch auf Deutsch A2-B1
QrWbE2aLBRA|36:38|Learn German Through Listening|Über Jobsuche sprechen | B1–B2
_x3AB5rUTzU|32:23|Deutsch lernen mit Podcasts|Job finden in Deutschland | Bewerbung & Vorstellungsgespräch
5pK0CZssG7E|26:46|German Echo|Speak German for Job Interviews | Shadowing`,
5:`NXoUCJOTiQ4|22:23|Learn German Through Story|Hörverstehen: Geschichten über Umwelt & Natur | B1-B2
8Poy0ObZR6o|38:24|Learn German Through Listening|Über Umwelt und Nachhaltigkeit sprechen | B1–B2
OZm-n1EroN4|41:07|Learn German Through Listening|Umwelt, Müll & Klima | B1–B2
lbPtu0L9JdU|43:59|Learn German Through Listening|Über Nachhaltigkeit im Alltag sprechen | B1–B2
A8b3OqCQ_wA|26:15|Smart Deutsch|Umwelt, Recycling und nachhaltiges Leben | A2-B1
lYJUv4gm66I|36:54|Learn German Through Listening|Über das Wetter sprechen | B1–B2
lneIn5M3Uig|21:00|Learn German With Falk|Slow German Podcast | Umweltschutz (A1-B1)
U7ZyqMNnnVs|23:17|Zertifly|Goethe B1 Hören – Umwelt und Energie
YGr-H5UTmQk|22:49|German Shadowing 101|Think Faster in German in 20 Minutes | Shadowing
VnSjekbovbw|27:36|German Shadowing 101|Speak German Automatically in 30 Minutes | Shadowing`,
6:`Lfjv8kX3tcE|37:09|Learn German Through Listening|Über Ziele für die Zukunft sprechen | B1–B2
jHq_4a7snMc|26:37|Learn German Through Listening|Digitale Welt – Chancen und Herausforderungen | B1–B2
YwsTnEllQZI|24:01|Learn German Podcast|Why Do We Overthink Everything (B1-B2)
MN0xARAaYr4|43:48|Learn German Podcast|How to Stop Comparing Yourself to Others (B1-B2)
nK1TyuItbMc|29:27|Learn German With Falk|Slow German | Was wäre, wenn morgen der Strom ausfällt?
9E0WUeHce-E|21:16|Learn German With Falk|Slow German | Der Deal meines Lebens!
NhyFQLSmNNc|32:02|Real German Podcast|How to speak German without Fear
Nb7KtP1HFFE|36:31|Deutsch mit Rima|So trainierst du dein Gehirn, Deutsch zu sprechen
LfCVtJXJj2o|27:32|Deutsch mit Rima|Mach DAS jeden Tag, um fließend Deutsch zu sprechen
TtZZrokvlHY|24:09|Deutsch mit Rima|Schnell denken und gut sprechen auf Deutsch`,
P6:`Ip_-mardDrw|43:09|Deutsch lernen mit uns|Dialoge für Niveau B1 - Deutsch im Alltag | 53
SUsHfGQT1IE|36:33|German Conversations|10 Deutsch Dialoge (A2-B1) | Deutsch lernen durch Hören`,
7:`54jOhKKgQKo|24:05|Learn German Through Listening|Freundschaft und Beziehungen | B1–B2
VJYSd7zRlS0|25:26|Mein Deutschweg|Deutsch lernen durch Freundschaft | A2–B1
FI1ujdhb8K0|26:18|Deutsche Gespräche Podcast|Dialoge über Freundschaft B1 B2 | Shadowing
8hN9Z4nq-lk|41:53|Learn German Through Listening|Über Freundschaften am Arbeitsplatz sprechen
y09gBARrp3I|32:24|Learn German Through Listening|Über Familie und Freunde sprechen | B1–B2
yit6KT8gpmk|28:44|Speak Deutsch Now|Talking about Friendship in German | Freundschaft
SkEx1hD9q08|26:34|Daily German|Eine unerwartete Freundschaft [B1-B2] | Geschichte
KDs-4nH64fc|32:28|Easy German|The Secret of German Friendship
sR7loEP1Xbg|26:12|Lerne Deutsch mit Spaß|Freundschaft auf Deutsch | Podcast + 5 Alltagsdialoge (B1)
PLInA5mk3B4|34:05|Learn German With Falk|So findest du deutsche Freunde | Slow German (A2–B1)`,
8:`mjDdBmIeOYs|21:38|Mein Deutschweg|Über Gesundheit sprechen | Arzt, Apotheke & gesundes Leben
2_RRx9yizcs|23:03|einfach Deutsch mit Flora|Mit Patienten sprechen - 55 Sätze B1-B2
WqeH19kbMBI|44:16|Learn German Through Listening|Über Gesundheit und Krankheiten sprechen | B1–B2
4ERY_70uS3o|20:24|Deutsch zu Hören|Arzt & Apotheke in Deutschland | So funktioniert das System
BtVL1_8SQn0|23:44|Deutsch im echten Leben|B1 Deutsch hören & verstehen | 50 Wörter für Arzt & Gesundheit
-aBp3lQiF6s|25:44|Sprich Deutsch!|2000 wichtige Sätze B1–B2 | Teil 5: Beim Arzt
rtrtpKTds8s|20:16|Deutsch mit Struktur|Deutsch beim Arzt A2-B1 | Sätze & Dialoge
375K0cJZjdo|39:24|Deutsch Lernen mit Nipro|Ich fühle mich nicht gut | Arzt-Dialog
QENIu4hZu6s|23:46|Mein Deutschweg|Über Fitness und Gesundheit sprechen
ebuqWfD1ii4|42:06|Learn German Through Listening|Über einen Arztbesuch sprechen | B1–B2`,
9:`FCOdMO9pxNg|20:47|EZ German|100+ B1-B2 Vocabulary for Art & Culture
F0y9IJ_ytDw|34:26|Speak German Flow|Hobbys auf Deutsch B1-B2 | Freizeit beschreiben
96zpv4iLIfo|23:41|Classic Deutsch Studio|B1/B2 Hören & Lesen: Das Phantom der Oper
M0e-erwQEDc|21:49|Orhan Yigit|TELC B1 Hören | Kultur und Freizeit
0On7jYBbepo|20:28|spoken german|spoken german podcast - Episode 25: Tanzen
GmBhSeT3X4c|25:40|Learn German Through Story|Lerne Deutsch mit einer Geschichte | B1 - B2
fi89QFntmqU|34:22|Deutsche Geschichten|Es ist nie zu spät | German Stories
MN5HNfoVbb8|43:20|Learn German|Deutsch (A2-B1) mit Geschichten #39
FkEnA9Qo5Dg|43:49|Learn German Through Story|Spannende Geschichte: „Die Nachtlinie" | B1–B2
XBp0S7BbMw0|20:02|Learn German Through Story|Deutsch hören durch Geschichten | B1 - B2`,
P9:`ulnkIvPs8pc|39:50|Berlin Podcast|Deutsch lernen: 40 Minuten Hörverständnis (A2–B1)
u1tN8gXnPU8|31:16|German Conversations|Deutsch Dialoge (A2-B1) | Alltag mit Geschichten`,
10:`3oQ5weZlO60|26:51|Learn German Through Listening|Wie wichtig ist Pünktlichkeit | B1–B2
zCWaQOIrdf4|34:05|Learn German Through Listening|Über Verantwortung im Beruf sprechen | B1–B2
wfZC35u3qUk|37:12|Learn German Through Listening|Über Kommunikation im Alltag sprechen | B1–B2
ETMtJ3Alwsc|30:31|Easy German|Your Questions About Germany | Easy German Podcast 183
d1nIWPQ9yek|34:31|Easy German|Mental Health in Germany | Easy German Podcast 610
ucy9vwkBayY|36:41|Easy German|How to Swear in German | Easy German Podcast 163
ELkk8PQssE4|27:59|Easy German|6 Common Mistakes Intermediate German Learners Make
9G31hzuPpMg|33:18|Easy German|From Germany to South Africa by Bike | Podcast 573`,
11:`GzjEYyHLaC4|33:15|Learn German Through Listening|Wohnen – Stadt oder Land: Wo lebt es sich besser? | B1–B2
omZJJJjAdCo|22:15|Deutsch im echten Leben|B1 hören & verstehen | 50 Wörter für Wohnen & Wohnung
nOGy5362cjQ|33:15|DeutschKurz&Klar|Wohnen — Stadt oder Land | B1-B2
Y-dhl5x3OZs|28:02|Deutsch lernen mit Podcasts|Deutsch Podcast #7 | Wohnen und Umzug
e9cc_Qrd2Wc|20:22|Daily Deutsch|City Trip Story for B1/B2 German Learners
ew0EamGawSc|23:58|Deutsch lernen mit Podcasts|Wohnen in Deutschland – Wohnungssuche & Mietvertrag | B1–B2
EqwAmbQ9vWc|27:19|Pod Sprache (Deutsch)|Wohnungssuche in Deutschland – Tipps und Tricks | B1-B2
tbvrEr9UhDo|28:04|BeherrscheDeutsch|Stress mit der Miete? Podcast über Wohnung & Miete
5WllBaFU-Q8|20:15|Learn German Through Story|Mieten oder Wohnung kaufen? | Dialoge B1 - B2
dJvKRxPt6xs|38:04|Easy German|Best vs. Worst German Cities | Easy German Podcast 605`,
12:`WZDZXtRvJA0|36:52|Deutsch mit Rima|Deutsch hören | Im Restaurant bestellen
bajQt05pkY4|40:53|Deutsch mit Rima|Sprich mit mir #4 | Du KANNST Deutsch sprechen
rSXyU_wjPq8|37:52|Deutsch mit Rima|Sprich mit mir – 180 Sätze für den Alltag
_UQFyWR9tRo|44:56|Perfect Deutsch|Real-Life German: Alltagsdeutsch | Useful Phrases
em7J58ZigiU|37:48|Simply Deutsch|40 deutsche Wörter für den Alltag – Hörtraining A1–B1
IWCkTyMTcoU|28:40|Mein Deutschweg|Deutsch sprechen 20 Minuten pro Tag | A2-B1
xnqTeFypXjk|32:50|Easy German|Laberpodcast zum Deutschlernen | Live in Berlin
-WbwNgcUT2o|42:03|Easy German|A Podcast to Learn German
wEWNY8G1n40|42:45|Easy German|We Are Testing Famous German Sweets | Podcast 390
JE3LKSUFFTQ|36:58|Easy German|5 Tips to Improve Your German Pronunciation | Podcast 632`,
P12:`hM9sSDwIZKU|29:52|German Conversations|Deutsch lernen mit Dialogen (A2–B1) | Alltagssituationen
V1rCjuW1Mmw|27:56|German Conversations|Deutsch mit Dialogen (A2-B1) | Winter Wortschatz`,
final:`QMCvJyOu2G8|24:10|Easy German|What a German B1 (telc) Exam Actually Looks Like
lXu7rwv-IAg|30:24|Deutsch lernen durch Hören|telc B1 Hörverstehen Modelltest mit Lösungen
M7kBBIzkBps|37:46|Judi Aegi Deutsch Schule|telc B1 Prüfungstraining - Sprechen - Hören - Schreiben
nJ_l3-s_6-U|24:04|DeutschErfolg|telc B1 Hören | Deutsch B1 Prüfung | Übung #1`};
const V={};
for(const k in P) V[k]=P[k].trim().split('\n').map(l=>{const [id,d,c,...t]=l.split('|');return {id:id.trim(),d,c,t:t.join('|').trim()};});
window.VIDEO_POOLS=V;
window.VIDEOS=Object.values(V).flat();
})();
