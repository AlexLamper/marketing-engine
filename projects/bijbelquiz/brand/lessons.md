# Lessen - wat Alex wil

Alex' feedback als vaste regels, zodat elke video beter is dan de vorige en geen fout twee keer gebeurt.
De planner en revise lezen dit bij elke run eerst en controleren elk item tegen elke regel
(`planner/PLAN.md` stap 1b en 3b). Nieuwe opmerkingen uit de studio komen er automatisch bij; feedback
uit een chat met Claude zet Claude er meteen in. Een nieuwere opmerking die een oudere tegenspreekt,
wint: dan wordt de regel herschreven. Een regel verdwijnt alleen als Alex hem vervangt.

Vorm: `- Regel. (Alex, <datum>: "<zijn woorden>"; <item>)`

## Wat we maken

- De maat voor nieuwe video's: de drie nieuwste studio-video's `hoeveel-dagen`, `staat-het-erin` en `wie-ben-ik` (zie `promo/examples.md`). (Alex, 17 dec: "De 'nieuwste' 3 die je had gemaakt voor BijbelQuiz waren goed. Die in de screenshot niet")
- De oude quiz-run video's (`reel-quizrun`: lichte look, 10 vragen met antwoordlijst, zonder stem) worden niet meer gemaakt: `quizrun.paused` staat aan in `project.json`. Nieuwe video's zijn de eigen promovideo's (bron in `promo/`, studio-knop "Genereer video's") in het nieuwe format en de nieuwe styling. (Alex, 17 dec: "deze video's zijn nog in de 'oude' format en zijn NIET goed ... zorg dat die niet meer gemaakt worden, alleen de 'goede' nog")
- Quiz-run video's (`reel-quizrun`): tien echte vragen van het platform, van makkelijk naar expert, met timer en antwoordlijst. Ze worden vanzelf gemaakt maar staan eerst bij Te beoordelen; pas na Alex' goedkeuring gaan ze online (`quizrun.autoPublish` = false). (Alex, 14 dec: "pas na goedkeuring ook echt online"; vervangt zijn keuze van 16 nov)

- Promovideo's zijn vooral interactief: quizvragen waarbij de kijker zelf meedoet (aftellen, dan het antwoord). Dat is meteen het product; app-schermen zijn niet nodig. Alleen de echte BijbelQuiz-stijl. (Alex, 14 dec: "Het moeten vooral interactieve video's worden met quizvragen")
- Komt er toch een telefoon in beeld, dan is die super realistisch. (Alex, 14 dec)

- Zelfgemaakte video's wil Alex direct in de Marketing studio zien (Te beoordelen), als bron in promo/, niet alleen in de chat. (Alex, 14 dec: "eigenlijk zou ik ze direct in de Marketing studio moeten zien")

## Verhaal en script
- Later wil Alex de ElevenLabs-stem ook in de promovideo's gebruiken: hij betaalt ervoor en het maakt ze professioneler. Nu nog zonder stem. (Alex, 14 dec: "dat komt nog")

- Quizvragen in promovideo's: de tijd om te antwoorden is genoeg om de vraag én alle antwoorden te lezen. Een vraag met vier antwoorden krijgt 6 seconden, een korte waar/niet waar-stelling 3 seconden (de aftelring en de tikjes tellen precies zoveel seconden). (Alex, 14 dec: "Te snel, niet eens tijd om de vraag en alle antwoorden te lezen"; "maak het 3 seconden (de tijd die de persoon heeft om te antwoorden)"; 2026-w51-upload-welk-niveau, 2026-w51-upload-kerst-waar-of-niet)
- Samen spelen zeggen we als "Speel bijbelquizzen samen met je familie", niet "speel de kerstvakantie". Zinnen op het eind lopen natuurlijk in het Nederlands. (Alex, 14 dec: "'speel de kerstvakantie' klinkt raar. eerder 'speel bijbelquizzen samen met je familie'"; 2026-w51-upload-kerst-waar-of-niet)

## Stem en geluid

## Beeld

- Rustig en simpel, niet druk: effen papieren achtergrond (geen stippen), geen stuiterende of verende animaties (alleen rustig in- en uitfaden), antwoordknoppen zoals op de site (alleen de tekst, geen letterblokjes), geen handje dat tikt, één tussenmoment (volgen) in plaats van twee, geen extra labels naast de antwoordlijst. (Alex, 16 nov: "maak hem iets minder 'druk' en houdt het simpel"; sample-quizrun-nl)

- Geen gele, goudkleurige of perzikkleurige achtergrond (`gold`, `clay`, oranje-gele verlopen) in promovideo's. Kies papier (`paper`), lucht (`sky`), salie (`sage`), lapis of navy. Het goud in de aftelring blijft. (Alex, 14 dec: "de gele achtergrondkleur vind ik niet mooi. Pas die aan"; "die gele kleur"; 2026-w51-upload-wie-zei-dit, 2026-w51-upload-voornemens-2027)
- Ook geen gele badge/chip (bijv. "Genesis 7:12", "Numeri 22:28") in promovideo's: bijbelverwijzingen en labels staan in een chip in de appstijl, lichtblauw (`#C9D4EC`, tekst `#263E69`; `.chip.y` in `promo/base.css`) of groen (`.chip.g`) of lapis. Dit vervangt de eerdere regel dat gele chips mochten blijven. (Alex, 17 dec: "De 'badge' met geel ... is niet mooi op de achtergrond. maar uberhaupt deze gele kleur niet. ... meer in de styling van de app"; 2026-w51-upload-hoeveel-dagen, 2026-w51-upload-staat-het-erin)
- Op de eindkaart komt niets extra's onder of naast "BijbelQuiz": geen groene streep of andere lijn die erbij getekend wordt. Alleen logo, naam, voordeel, knop, badge en "Ook op bijbelquiz.com". (Alex, 14 dec: "De groene streep aan het einde onder 'bijbelquiz' ziet er heel raar uit"; 2026-w51-upload-maak-het-vers-af)

## Overgangen en tempo

- Kijkers krijgen genoeg tijd: 6 seconden denktijd per vraag (was 4,5; een hele seconde-telling van 6 naar 1). (Alex, 16 nov: "de gebruiker iets meer tijd geven? een seconde of zo"; sample-quizrun-nl)

## Tekst en kleuren

## Einde en CTA

## Plaatsen

- Geen TikTok voor BijbelQuiz: alleen Instagram, Facebook en YouTube (`project.json` platforms). (Alex, 18 nov: TikTok overslaan)

## Nog op te lossen in de engine

Feedback die geen spec kan oplossen (templates, geluid, beweging). De planner zet het hier en Alex krijgt
er een bericht over; Claude verplaatst het naar "Opgelost" met de commit zodra het in de engine zit.

- (niets open)

## Opgelost in de engine (niet terugdraaien)

Wie een template of `render.mjs` aanpast, leest dit eerst en maakt niets hiervan ongedaan.

- Quiz-run minder druk en meer denktijd (Alex, 16 nov): `engine/render/templates/quizrun.js` zonder stippenraster, schaduw onder de titel, verende animaties, letterblokjes, tikkend handje en niveaulabels in de lijst; één tussenmoment (`engine/quizrun/locales.mjs`); minder geluidjes (geen whoosh, zachtere tikken); timer 6 s (`project.json` quizrun.timer).
