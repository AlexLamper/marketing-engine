# Lessen - wat Alex wil

Alex' feedback als vaste regels, zodat elke video beter is dan de vorige en geen fout twee keer gebeurt.
De planner en revise lezen dit bij elke run eerst en controleren elk item tegen elke regel
(`planner/PLAN.md` stap 1b en 3b). Nieuwe opmerkingen uit de studio komen er automatisch bij; feedback
uit een chat met Claude zet Claude er meteen in. Een nieuwere opmerking die een oudere tegenspreekt,
wint: dan wordt de regel herschreven. Een regel verdwijnt alleen als Alex hem vervangt.

Vorm: `- Regel. (Alex, <datum>: "<zijn woorden>"; <item>)`

## Wat we maken

- De boom ("je boom groeit", Levensboom, boomsoorten) is geen hoofdfeature meer van BijbelStudie: noem hem niet in video's, teksten of captions. Voortgang gaat over lezen: leesstreak en voltooide hoofdstukken. (Alex, dec 2026: boom uit onboarding en landing gehaald; nov 2026: geen "je boom" in mails, pushmeldingen of het Start-scherm; video `boom-groeit` van 17 dec brak dit)
- Vanaf 14 december 2026 wordt er geen dagelijkse carrousel meer gepland: vanzelf komt alleen de dagtekst. De carrousel-regels hieronder gelden als er weer een gemaakt wordt. (Alex, 14 dec: "Die hoeft niet namelijk")
- Elke dag de dagtekst, precies zoals de website en de app hem tonen, als simpele afbeelding in de stijl van de eerdere vers-van-de-dag posts, automatisch op Instagram en Facebook zonder dat Alex iets doet (`engine/cli/dagtekst.mjs`; geen model schrijft er iets van). (Alex, 12 dec: "elke dag 1 dagtekst posten ... automatisch, zonder dat ik iets hoef te doen")
- Vanaf 11 december 2026: geen reels meer, maar elke dag één carrousel/slideshow (hook, 5 inhoudsslides, een slide die de lezer iets vraagt, eindkaart) plus het vers van de dag. Alex keurt alles zelf goed. De regels over reels hieronder gelden weer als reels terugkomen. (Alex, 11 dec: koos "Slideshows / carrousels" en "Vers van de dag", "1 per dag overal", "Alles zelf keuren")
- (Tot 11 dec) Alleen twee soorten reels: het kaartverhaal (`reel-story`, donker) en de 2D-film (`reel-3d`) in `stickman` of `getekend`. Geen andere formats, looks of stijlen. (Alex, 24 okt: "you should not use the other ones anymore")
- Elke reel vertelt een bijbelverhaal met een echte verhaallijn: een begin dat pakt, een wending, een einde dat blijft hangen. Geen uitleg-video's of lijstjes. (Alex, 24 okt: "the storytelling videos are going to do the best")
- Elke dag één vers van de dag (`verse-still`). (Alex, 24 okt)
- Nooit twee keer hetzelfde: geen herhaalde onderwerpen, verzen of openingszinnen. (Alex: geen repetitieve video's)
- Promovideo's: korte verhalen (herkenbaar probleem, dan de oplossing) op een effen of verloop-achtergrond zodat de inhoud naar voren springt; een realistische iPhone; downloadknop met weinig afgeronde hoeken; elke video eigen muziek, zachte effecten (geen harde "swipe") en een ander slot. (14 dec)
- Beeldtekst in een promovideo zegt niet iets wat de stem op dat moment niet zegt: een merk- of vergelijkingstag als "Duolingo-stijl" staat niet in de opening in beeld als de voice-over het daar niet noemt. (Alex, 23 dec: "'Duo-lingo stijl' hoeft niet erin, want dit word in de voice-over ook niet benoemd aan het begin"; 2026-w51-upload-saai-tot)

- Tekst in promovideo's staat in het lettertype van de app (Inter, ook op de eindkaart), niet in een serif (Lora) of een ander lettertype; Lora alleen voor bijbelcitaten, zoals in de app. (Alex, 23 dec: "Update de tekst om gewoon de font te gebruiken die we ook in de app gebruiken (en die je aan het eind in de video gebruikt)"; 2026-w51-upload-foto-zon)

- Editstijl-experimenten (Alex, 22 dec 2026): "Vooral eigenlijk expirementeren met verschillende video-stylen. En dan kijken welke ik het beste vind, en wat het meest bekeken word". Montage en geluidseffecten mogen per video echt verschillen (flitsen, klappen, getypte of cursieve ondertitels, collage), in de kleuren en letters van de app. Promoot daarbij ook de commentaren (Calvijn, Matthew Henry) direct in de app en het nieuwe leerpad. Bronnen: `promo/stijl-*.html` + `promo/edit.js`.

- Video's over de commentaren citeren ook Calvijn zelf (Alex, 22 dec 2026: "Calvijn-citaat toevoegen"): letterlijk uit `calvijn_nl` (privérepo bijbelapi-data, alleen het korte citaat overnemen), nooit uit het hoofd.

## Verhaal en script

- Eén verteller per video, met een van de twee standaardstemmen (`male` of `female`). Pas als er meerdere mensen spreken, mogen ook stemmen uit de testset meedoen. (Alex, 24 okt: "only use those if there is 1 person speaking")
- Wissel de mannen- en vrouwenstem af, zodat Alex beide hoort en de cijfers kunnen kiezen. (Alex, 24 okt: "try the men's voice as well")
- Daniel (testset: Nederlandse, rijpe, warme mannenstem uit het Gooi) is de mannenstem die Alex wil horen: bij een mannelijke verteller eerst Daniel, `male` alleen af en toe (bij de Esau-film met `male` vroeg Alex om een andere stem). Vraagt Alex bij een video om een andere stem zonder er een te noemen, kies dan een andere van de drie (voor een man: Daniel, of `male` als het Daniel was). (Alex, 24 okt: "The voice, use: Daniel"; 2026-w44-story-saulus; 25 okt: "Andere stem"; 2026-w44-film-esau)
- De laatste gesproken zin eindigt altijd met: "lees het met uitleg, in de BijbelStudie app." - nooit "lees ze", nooit alleen "in BijbelStudie". Bijvoorbeeld: "Lees het in één Koningen zeventien, met uitleg, in de BijbelStudie app." (Alex, 24 okt, bij Saulus, de weduwe en Jona: "maak dit: 'lees het met uitleg, in de BijbelStudie app'")
- Genummerde bijbelboeken zeg je zoals Alex ze zegt: "één Koningen", "twee Samuël", "één Korinthe" - nooit "eerste Koningen" of "tweede Samuël". (Alex, 24 okt: "zou moeten ... gezegd worden als: 'Lees het in één koningen 17'"; 2026-w44-film-weduwe)
- Rustige stemmen (`voiceStyle` `rustig`), geen scherpe of opgewonden toon. (Alex, 24 okt)
- Wat je hoort en wat je ziet, gaat over hetzelfde: elk scherm en elk beeld past bij de zin die dan klinkt. (Alex, 24 okt: schermen die kloppen met wat gezegd wordt)
- Elke gesproken zin is makkelijk voor te lezen: gewoon, modern Nederlands, korte zinnen met één gedachte (liefst onder 15 woorden). Dus geen lange bijzinnen, geen citaat met "zegt hij" of "huilt ze" erachter ("Ik kan hem niet zien sterven, huilt ze" wordt "Ze wil niet zien dat hij sterft."), geen dubbele punt voor een citaat (vertel het: "Hij hoort dat Ezau eraan komt."), geen puntkomma's, haakjes of afkortingen (ca., v.Chr., km), geen HOOFDLETTERS als HEERE en geen oude woorden als "den", "zeide", "des" (zeg "de Heer"). Een vers staat exact (Statenvertaling) op de verskaart; de stem vertelt datzelfde vers in gewone woorden ("Dan hoort God de stem van de jongen."), ook in de 2D-film - dit gaat voor "say is dan precies de SV-tekst" in plan.md. (Alex, 25 okt: "generate the text so that it's very easy for the voice-over to read it. So try to minimize difficult sentences, weird annotations"; 2026-w44-film-hagar)
- Jezus, God en engelen nooit als figuur in beeld; vertel over hen. (vaste regel)

## Stem en geluid

- De stem is altijd goed te volgen: de muziek blijft er duidelijk onder, ook bij een zachte, rustige vrouwenstem en ook in stille stukken tussen zinnen. (Alex, 24 okt: "the background piano music is louder then the 'soft' woman voice")
- Namen met de juiste klemtoon, en elke keer hetzelfde: E-LI-a (klemtoon op de i). Een naam met een lastige klemtoon gaat in `brand/pronunciation.json` (alleen wat de stem hoort; de ondertitel blijft gewoon). (Alex, 24 okt: "bij de naam 'Elia' leg de klemtoon op de 'i'" - bij 0:03 en 0:44 fout, bij 0:10 goed; 2026-w44-film-weduwe)
- Elke zin klinkt af: aan het eind van een zin gaat de stem omlaag, niet omhoog alsof er nog iets komt. Elke gesproken regel is een hele zin met een punt. (Alex, 24 okt: "Zorg dat het klinkt alsof het het einde van een zin is"; weduwe 0:59)
- Geen zucht, adem of geluidje na het laatste woord: de video eindigt op een normaal, logisch einde. (Alex, 24 okt: "aan het eind nog een soort 'zucht' van de voice-over ... Zorg dat dat NIET het geval is"; Jona)
- De voice-over loopt van de eerste tot de laatste zin door; geen zin valt weg of stopt halverwege (Alex, 25 okt: "Bij ELKE video stopt de voice-over na de eerste zin!!!"). Een zin wordt nooit afgeknipt: elk woord klinkt helemaal uit voor de volgende scène begint. Beeld en stem lopen als één vloeiende lijn. (Alex, 24 okt: "hier lijkt het alsof de stem word afgeknipt ... smooth transitions, in de video en in de stem"; Jona 0:16)
- Een vraag klinkt als een vraag: aan het eind gaat de stem omhoog (de titelvraag, de slotvraag en elke vraag in het script). Ook in eigen promovideo's (`window.VOICE`): daar de stem `style: 'rustig'` (eleven_multilingual_v2) en één vraagteken in de tekst (de engine maakt er "??" van); `levendig` (eleven_v3) laat een vraag dalen, ook met "???". Een zin die vorm heeft van een stelling met een vraagteken erachter ("Duolingo, maar dan voor de Bijbel?") klinkt ook dan als een gewone zin, hoe vaak het vraagteken ook staat: laat de stem een echte vraagzin zeggen, kort en met omgekeerde volgorde ("Bestaat dat?", "Wist je dat ...?"); op het scherm mag de hook zijn vorm houden. (Alex, 17 dec: "Aan het begin 'maar dan voor de Bijbel??' moet klinken als een vraag ... klinkt de stem niet als een vraag"; 2026-w51-upload-duolingo-bijbel, bleef zo na de eerste aanpassing; Alex, 9 nov: "Questions aren't really correctly done, because the tone doesn't get up in the end, which sounds weird"; w46-reel-vraag-bidden)
- Nieuwe stijlen komen erbij, ze vervangen niets: het kaartverhaal (`reel-story`, de blauwgroene kaart) blijft gewoon gemaakt en geplaatst naast de 2D-films en de eerlijke vragen; alle stijlen worden getest. Geef het kaartverhaal geen kleinere kans dan een nieuw formaat. (Alex, 9 nov: "the style we currently have (with the blue/greenish map ...) I still want to use that style as well")
- Een eerlijke-vraag-reel (`reel-vraag`) duurt ongeveer 60 s: 780-880 gesproken tekens (628 tekens gaf maar 43 s). Stijl A (vlakke tekeningen) is goedgekeurd en wordt dagelijks gepland. (Alex, 9 nov)
- De eerlijke vraag bestaat in twee looks die allebei getest worden: `tekening` (vlakke lijntekeningen op crème, stijl A) en `3d` (een low-poly wereld in één warme kleur of nacht, hoge camera die van plek naar plek glijdt, een lichtbundel op elke plek, stijl B). Eigen beelden, nooit God, Jezus of engelen als figuur: ook geen persoon met het label "de vader" als het over God de Vader gaat. (Alex, 9 nov: "Both, A first")
- Oude woorden uit de Statenvertaling worden goed uitgesproken: "dengenen" is den-ge-nen, niet "denk geenen". Een woord dat de stem verkeerd zegt gaat in `brand/pronunciation.json` (alleen wat de stem hoort). (Alex, 9 nov: "it mispoke 'dengenen' in the verse"; Mattheüs 7:11)
- Alleen rustige muziek: `calm`, `reflective` of `cinematic`. Geen vrolijke of opzwepende tracks. (Alex, 24 okt)

## Kaartverhaal (reel-story)

- Houd de donkere kaartstijl: die is het visitekaartje. (Alex, 24 okt: "the style with the card is amazing")
- Vol, maar niet druk: elke kaartscène laat iets nieuws gebeuren dat het verhaal uitlegt - een route die getekend wordt, een reiziger met kilometers, het ene icoon dat bij de zin hoort, de titel en de passage. Geen versiering die niets uitlegt, hooguit 2 iconen per scène, en wat niet meer nodig is, verdwijnt. Minstens 3 kaartscènes per video. (Alex, 24 okt: eerst "too minimalistic", later bij Saulus: "it's a bit 'too much' with stuff on the screen, keep it simple, and display what is actually useful"; de nieuwste wint: eenvoud met inhoud)
- Iconen passen precies bij wat er staat: het licht uit de hemel bij Damascus is een lichtflits (`licht`), geen ster; een ster alleen voor een echte ster (de wijzen, Abrahams nageslacht). (Alex, 24 okt: "I don't like the star ... more like a 'light'"; Saulus 0:15)
- Geen foto's die plots verschijnen: de kaart blijft de hele video in beeld, ook achter tekst en verzen. (Alex, 24 okt: "Ik vind het niet nice dat er opeens een afbeelding komt bij 'dan komt de storm'"; Jona)

## 2D-film (reel-3d, stickman en getekend)

- Details moeten kloppen: diepte, realisme, wie doet wat. Iemand die ligt, ligt echt (op de grond of een bed, plat, niet zwevend of half rechtop); wie helpt, knielt bij het hoofd; wie praat, staat naast elkaar en niet door elkaar heen. (Alex, 24 okt: "if someone lays down, it doesn't look realistic ... depth, realism are correct")
- Wat de verteller zegt, gebeurt ook echt in beeld (iemand geeft iets, dan zie je het geven; iemand rijdt, dan zit hij op het dier; wie zich in de rivier onderdompelt, staat in het water en gaat kopje onder: `in-beek`, `wade`, `dip`). Liever een rustig wijd beeld dat klopt dan een actie die nep oogt. (Alex, 24 okt)
- Tekst blijft altijd leesbaar, ook op een lichte lucht. (Alex, 24 okt: over de getekende films)
- De openingstitel (hook) blijft lang genoeg staan om hem rustig twee keer te lezen. (Alex, 24 okt: "gaat iets te snel weg, laat deze nog een seconde langer zien"; 2026-w44-film-weduwe)

## Overgangen en tempo

- Scènes lopen vloeiend in elkaar over: geen harde sprongen, geen zwart tussen twee beelden, geen camera die terugspringt. Op de kaart vliegt de camera door van de ene plek naar de volgende. (Alex, 24 okt: "different scenes flow over very well into each other ... it isn't smooth")
- Na een shot naar de lucht (`sky`) gaat de camera logisch terug omlaag; de achtergrond gaat nooit omhoog en springt dan terug. (Alex, 24 okt: "De achtergrond gaat 'omhoog' maar sprint daarna weer terug ... Gewoon smooth en logisch"; weduwe 0:47)
- Kaartverhalen hebben een rustig tempo: per scène één gebeurtenis in één of twee korte zinnen (samen hooguit ongeveer 100 tekens; de scène met het vers mag iets langer), liever een zijpad minder dan haasten, en na elke zin even stilte waarin de kaart, de route of het icoon uitloopt voordat de volgende zin begint. Een reis met twee etappes (Karmel - Jizreël - Berseba) wordt twee kaartscènes, elk met zijn eigen korte zin. (Alex, 25 okt: "Rustiger tempo"; 2026-w44-story-elia)

## Tekst, verzen en kleuren

- Verzen en accenten in het groenblauw van de app (`#0d9488`), nooit goud of geel. (Alex, 24 okt: "use the green-ish colour from the app")
- Alleen de echte BijbelStudie-stijl, ook in kleine teksten en details: donkergroen (#0D7A66) als accent, geen cyaan- of blauwachtige tinten, mintverlopen of blauwgrijze achtergronden. (14 dec)
- Een melding in een video toont een stukje van de dagtekst zelf, met "Bekijk de dagtekst"; nooit "Je dagtekst staat klaar". (14 dec)

## Einde en CTA

- Einde zoals grote apps: logo + naam, één voordeel, één knop "Download gratis", de officiële storebadges en "Ook op bijbelstudie.io". Nooit "Zoek ... in de App Store", nooit "link in bio". (vaste regel)
- In elke reel staat de hele video door een klein BijbelStudie-watermerk (op donker de omlijnde mark `logo-icon-dark.svg` + de witte wordmark), rustig en half doorzichtig. Het staat echt in een hoek, dicht tegen de rand van het beeld (de hoek waar TikTok en Reels het minst overheen leggen) - niet ergens naar het midden toe of een stuk naar binnen. Geen achtergrond, pilletje of vlak onder het logo en de tekst "BijbelStudie": alleen het logo zelf, hooguit met een zachte schaduw zodat het ook op een lichte lucht leesbaar blijft. Titel, hook, labels en ondertitels blijven er vrij van. Zo ziet de kijker steeds dat de video van BijbelStudie komt en krijgt hij zin in de app. Op de eindkaart staat het logo al groot, daar niet. (Alex, 25 okt: "put some watermark in the video that's is made by BijbelStudie, or the user gets tempted/known to download the BijbelStudie app"; 2026-w44-film-hagar; daarna: "The watermark should be in a complete corner. Not like it is right now, somewhere centered ... maybe not with the background underneath the text"; 2026-w44-film-weduwe; "The watermark isn't nice"; 2026-w44-film-hagar)

- Test in promovideo's een reactie-oproep als slot, zoals andere merken: "Comment <één woord> en ik stuur je de app gratis op" (groot in beeld, ook gesproken), boven de eindkaart met logo en downloadknop. Het woord past bij de video en is een gewoon, herkenbaar woord (Mijn pad: BIJBEL; Alex koos het zelf boven PAD). Alex wil zien of het werkt; vergelijk de reacties met video's zonder. (Alex, 17 dec: "Eindig de video met iets als 'comment: <een woord>' en ik stuur je de app gratis op ... Wat andere merken ook doen, dat schijnt ook wel te werken, dus laten we dat ook testen"; 2026-w51-upload-duolingo-bijbel)

- Beloof in beeldtekst en tussentekst niet dat de hele app gratis is: "Gratis" staat alleen bij het downloaden ("Download gratis", de gratis app als cadeau bij een comment), niet in een slogan als "Kort. Helder. Gratis." want een deel van de app is betaald. Kies in zo'n slogan wat echt klopt (Kort. Helder. Begrijpelijk.). (Alex, 17 dec: "in plaats van de tekst 'Kort, Helder, Gratis' zet daar iets anders in plaats van de 'Gratis' want dat is niet helemaal zo"; 2026-w51-upload-duolingo-bijbel)

## Plaatsen

- Het vers van de dag gaat alleen naar Instagram en Facebook, als post. (Alex, 24 okt: "this should ONLY be posted on Instagram and maybe on Facebook")
- Elke goedgekeurde reel gaat naar alle vier: TikTok, YouTube, Instagram en Facebook. (Alex, 24 okt: "those will be posted on ALL platforms")
- Elke goedgekeurde carrousel gaat om 19:30 naar alle vier: als foto's op Instagram en Facebook, als slideshowvideo met rustige muziek (zonder stem) op TikTok en YouTube Shorts. (Alex, 11 dec: "1 per dag overal")
- In de slideshowvideo (TikTok/YouTube) staat geen "Swipe" op de eerste slide; in de carrousel op Instagram/Facebook wel. (Alex, 11 dec: "Ja, weg in video")
- Goedkeuren zonder datum: wat Alex goedkeurt, komt op de stapel en gaat op de vaste tijden online. (Alex, 24 okt: "no dates")
- Eén reel per dag van de stapel, om 19:30, naast het vers om 07:00: het stembudget betaalt niet meer, en elke dag iets is beter dan twee per dag en dan dagen niets. (Alex, 25 okt: koos eerst 2 per dag, daarna "1 reel a day at 19:30")
- Niet meer maken dan het stembudget betaalt: Alex blijft op ElevenLabs Starter (40.000 tekens per maand) en betaalt niet meer. Liever minder reels op volle lengte dan veel korte: een dag plant alleen de reels die zijn deel van het budget helemaal betaalt (ongeveer 700 tekens per reel, gespaard over de dagen sinds de vorige reel), hooguit 2; is er geen reel betaald, dan alleen het vers. (Alex, 25 okt: vroeg eerst om dubbel zoveel, daarna "if it's not in the budget then don't. I am not going to upgrade/pay more.")

## Nog op te lossen in de engine

Feedback die geen spec kan oplossen (templates, geluid, beweging). De planner zet het hier en Alex krijgt
er een bericht over; Claude verplaatst het naar "Opgelost" met de commit zodra het in de engine zit.

## Opgelost in de engine (niet terugdraaien)

Wie een template of `render.mjs` aanpast, leest dit eerst en maakt niets hiervan ongedaan.

- Muziek onder de stem: stem genormaliseerd naar -16 LUFS, muziek 12 dB lager en extra zachter zodra er gesproken wordt (sidechain). `render.mjs` `mixAudio`, `VOICE_GAP` nooit kleiner dan 12. (24 okt, commit 2140be9)
- Vloeiende overgangen: de kaartcamera loopt door tussen kaartscènes (`templates/story.js` `legStart`/`fly`), 2D-shots lossen in elkaar op in 0,65-0,75 s, zonder zwarte dip (`templates/film2d.js` `XF`). (24 okt, commit 2140be9)
- Verzen in het groen van de app in beide 2D-looks en op de kaart. (24 okt)
- Liggen, knielen bij het hoofd, rijden op een dier en spots naast elkaar voor gesprekken (`veld`, `bron-3`) in de 2D-films. (24 okt, `templates/film2d.js`, `3d/catalog.json`)
- Leesbare tekst in getekende films: donkere gloed achter hook en labels. (24 okt, `templates/film2d.js`)
- Volle kaartverhalen: reliëf, regio- en riviernamen, reizigers met km-teller, getekende iconen, titel met passage, wolken. (24 okt, `templates/story.js`)
- Eén stem per video: het hele script in één opname, daarna in zinnen geknipt. (23 okt, `render.mjs`)
- Klemtoon van namen: `brand/pronunciation.json` (Elia -> Elía), alleen voor de stem; de ondertitel houdt het geschreven woord. (24 okt, `render.mjs` `speakable`)
- Elke regel eindigt als zin (een punt als hij op , ; : eindigde), en voor de slotzin een echte pauze, zodat het verhaal afklinkt en niet omhoog gaat. (24 okt, `render.mjs` `LAST_SEP`)
- Geen zucht en geen afgeknipte woorden: een regel loopt door tot de stem echt stil is (hooguit 0,4 s na het laatste woord, nooit in de volgende regel), met korte fades zodat een knip nooit klikt. (24 okt, `render.mjs` `lineEnd`, `cut`)
- Openingstitel van de 2D-film staat 3,8-5 s in beeld (naar het aantal woorden); het plaatslabel wacht tot de titel weg is. (24 okt, `templates/film2d.js` `HOOK_OUT`)
- Twee shots in dezelfde wereld delen één camera over de knip: die glijdt van het eind van de ene naar het begin van de volgende (tot 1,5 s), dus niets springt terug na een `sky`-shot. (24 okt, `templates/film2d.js` `xfFor`/`camAt`)
- Icoon `licht`: een lichtbundel uit de hemel. Maximaal 2 iconen per kaartscène (validator). (24 okt, `templates/story.js`, `spec.mjs`)
- Rustiger kaart: geen wolken en geen kaartje in de hoek; landen, eilanden en rivieren alleen als het verhaal ze noemt; andere plekken van het verhaal pas nadat het verhaal er geweest is. (24 okt, `templates/story.js`)
- Slotzin en genummerde boeken worden door de validator gecontroleerd. (24 okt, `cli/validate.mjs`)
- Muziek loopt zonder gat door: de nummers zijn 45 s en eindigen met een fade-out, dus bij langere video's zakte de muziek rond 0:45 bijna weg. Nu: het nummer tot vlak voor zijn eigen einde, daarna het middenstuk opnieuw met een crossfade van 3 s. (25 okt, `render.mjs` `musicBody`, `mixAudio`)
- De telefoon met het bijbelhoofdstuk aan het eind van een 2D-film staat boven de ondertitels (die liepen eroverheen). (25 okt, `templates/film2d.js`)
- In het water staan en onderdompelen: base `wade`, actie `dip`, spot `in-beek` (heuvels); de camera gaat mee omlaag zodat hij boven de ondertitels blijft. (25 okt, `templates/film2d.js`, `3d/catalog.json`)
- De stem loopt de hele video door: elke zin wordt uit de opname geknipt met atrim in het filter, zodat de fades vanaf het begin van de zin tellen (25 okt: door een fout viel elke zin na de eerste stil, in alle 10 video's). `voiceGuard` controleert elke zin op geluid, ook het laatste derde; een video met een stille zin wordt niet gemaakt. (25 okt, `render.mjs` `cut`, `voiceGuard`)
- Kaartverhalen renderen ongeveer 5x sneller: de kaart wordt na het laden van het reliëf één keer op canvassen getekend (per zoomniveau scherp), en elk beeldje verschuift alleen het juiste canvas; de SVG-kaart kostte ~2,4 s per beeldje en de meeste GitHub-minuten. Ziet er hetzelfde uit; de SVG blijft als terugval. (25 okt, `templates/story.js` `rasterMap`)
- De tijden van ElevenLabs passen ook bij letters met accenten en gekrulde aanhalingstekens ("Naäman", "’s"): vergeleken zonder accenten. Eerder viel een hele opname daardoor terug op knippen bij pauzes, en kon een zin uit een stilte geknipt worden (Naaman, zin 5). (25 okt, `render.mjs` `unitsFromAlignment`)
- Watermerk in elke reel: rechtsboven, op de hoogte van de titelregel (onder de bovenbalk van TikTok en Reels, boven hun knoppen rechts), een klein BijbelStudie-logo (omlijnde mark + witte wordmark) op een zacht donker pilletje, half doorzichtig, zodat het op de donkere kaart en op een lichte lucht leesbaar is. De hele video, weg zodra de eindkaart komt. De titelchip van het kaartverhaal krimpt ervoor, plaatsnamen en zeenamen wijken; in de 2D-film beginnen de hook en de verskaart eronder. (25 okt, `stage.html` `watermark`/`WM`, `templates/story.js`, `templates/film2d.js`) Let op: de plek en het pilletje zijn vervangen door Alex' nieuwere wens (echt in de hoek, geen achtergrond, zie hieronder); het watermerk zelf, de hele video door en weg bij de eindkaart, blijft.
- Watermerk echt in de hoek, zonder achtergrond: rechtsboven 52 px van de bovenrand en 48 px van de zijkant (was 275 en 56), geen pilletje meer, alleen een zachte schaduw onder mark en "BijbelStudie" zodat het ook op een lichte lucht leesbaar blijft, iets minder doorzichtig (0,8). De hook en de verskaart van de 2D-film beginnen nu op 300 px, onder de bovenbalk van TikTok en Reels (`TEXT_TOP`, was 351 onder het watermerk); de titel van het kaartverhaal hoeft niet meer te krimpen voor het watermerk naast zich. Plaatsnamen wijken nog steeds voor `WM.box`. (25 okt, `stage.html` `WM`/`watermark`/`TEXT_TOP`, `templates/film2d.js` overlays, `templates/story.js` titel)
- Rustiger tempo in kaartverhalen: na elke zin een rust bovenop de 0,25 s: na een kaartscène 0,65 s (samen zo'n 0,9 s stilte), na een reis 1,1 s (route, reiziger en km-teller lopen uit), na een vers 0,6 s, na de hook 0,35 s. De rustige stem leest kaartverhalen op ElevenLabs `speed` 0,92; weigert ElevenLabs dat, dan normaal tempo (nooit geen video). (25 okt, `templates/story.js` `REST`/`units`, `render.mjs` `VOICE_SPEED`, `tts/index.mjs`)
- Een opname met een gefluisterde of ingeslikte zin wordt opnieuw ingesproken: opnames worden bewaard, dus opnieuw renderen gebruikte steeds dezelfde slechte opname (Naaman, zin 5, drie keer). Faalt een opname de controle, dan spreekt de stem hem opnieuw in met een andere seed, hooguit 2 keer; de slechte opname wordt nooit gebruikt. De melding noemt nu ook waar in de opname de zin zat. (25 okt, `render.mjs` `voiceOne`, `TakeError`)
- De stemcontrole meet elke zin tegen de rest van dezelfde opname, niet tegen een vaste grens: de stem Daniel komt zo'n 20 dB zachter uit ElevenLabs (elke zin rond -42 dB), waardoor een korte zin met zijn pauze erachter onder de vaste -50 dB viel en Naaman steeds werd geweigerd terwijl hij goed was. Een zin die duidelijk zachter is dan de rest (12 dB, het laatste derde 16 dB) of onder -60 dB blijft geweigerd; de mix brengt de stem toch naar -16 LUFS. (25 okt, `render.mjs` `voiceGuard`, `GUARD`)
- TikTok: zolang TikTok de app niet heeft goedgekeurd, weigert het direct plaatsen op het openbare account ("unaudited_client_can_only_post_to_private_accounts", Jona 25 okt). De video gaat dan als concept naar de TikTok-inbox en Alex krijgt een bericht om hem vanuit de app te plaatsen. (25 okt, `publish/tiktok.mjs` `toInbox`)
- Nieuw formaat "eerlijke vraag" (`reel-vraag`): een echte vraag over God of geloof, beantwoord met één sterk beeld, in vlakke lijntekeningen op crème, één zin tegelijk met één woord in kleur, een verskaart (SV) en een vraag terug aan de kijker. Alex vindt deze stijl goed omdat hij werkt (9 nov, zijn opgeslagen video's van o.a. whywouldgod). Wel onze eigen vragen en beelden, nooit hun teksten of tekeningen. Ongeveer 60 s. Daarna ook een low-poly 3D-variant (zoals thelintelnetwork).
- Vragen gaan omhoog: de stem hoort elk vraagteken aan het eind van een zin dubbel ("bidden??"); gemeten op de stem stijgt multilingual_v2 dan aan het eind (tot ~179 Hz waar het eerst naar ~71 Hz zakte), met één vraagteken daalde elk model en elke instelling (ook eleven_v3 en audio tags). De ondertitel houdt één vraagteken. (9 nov, `render.mjs` `speakable`; test: `engine/cli/voice-test.mjs`, Samples-workflow met filter `voice-test`)
- "dengenen"/"dengene" (Statenvertaling) heet voor de stem "den-genen"/"den-gene" (spraakherkenning hoorde eerst "denk geenen", daarna "den genen"). (9 nov, `brand/pronunciation.json`)

- Mijn pad promo (Alex, 17 Dec 2026): leerpad in Duolingo-stijl, haken "Als ik wist dat deze app bestond..." en "Duolingo, maar dan voor de Bijbel???" -> "Ja, het bestaat echt". Echte schermen in `promo/media/` (pad, ctx, lezen, verdieping, quiz1-3), motor `promo/pad.js` (een config per video), stem via `window.VOICE` (ElevenLabs, een take, op vaste seconden; zonder sleutel blijft de video stil en staat dat in de renderopmerking).
- Editstijlen voor eigen video's: `window.SPLIT` mengt effecten los van de muziek (niet weggedrukt door de stem), nieuwe effecten (boom, hit, shutter, glitch, marker, paper, suck) in `promo/sound.py`, ondertitels volgen de echte woordtijden (`window.VW`). (22 dec, `engine/promo/render.mjs`, `promo/edit.js`)
