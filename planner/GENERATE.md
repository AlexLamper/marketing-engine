# Generate - instructions for Claude

Alex pressed "Genereer video's" in the studio. Make that many NEW promo videos for one project (the prompt
names it). `P/` means `projects/<project>/`. They go to Te beoordelen; nothing is posted without his approval.

1. Read `P/content/context/generate.json` (`count`, `note` = his wish for this batch, `week`, `date`), `P/project.json`,
   `P/brand/product.md`, `P/brand/voice-and-rules.md`, `P/brand/lessons.md` (every rule applies), `P/brand/visual.md`
   and `engine/promo/render.mjs`.
2. If `P/promo/examples.md` exists it is BINDING: it names the approved videos (read only those sources as the
   example of format and style) and what is no longer made. Then look at what exists: `P/promo/lib.js`,
   `base.css`, `sound.py`, `P/promo/media/`, and the specs `P/content/imported/*upload*.json`. Do not make a
   subject, question, verse or ending that was made before. Without `examples.md` the newest videos show the
   quality and style that is expected.
3. Each video is one NEW file `P/promo/<name>.html` (lowercase, digits and hyphens) that sets `window.R(t)`,
   `D`, `MUSIC` and `SFX` like the others, using the shared helpers. 9:16, about 12-16 seconds, a calm solid or
   gradient background, a different idea and a different ending per video. A short story or a quiz the viewer
   joins in with; give enough time to read the question and every answer (at least 3 seconds to answer).
   End: logo, one benefit, button "Download gratis" (slightly rounded), the store badges the project's
   existing videos use, "Ook op <website>".
4. Only this project's own colours, fonts, logo and media. Never copy another project's style. You cannot make
   pictures: use the files in `media/`, or draw with HTML/CSS/SVG. A phone, if shown, is realistic.
5. Claim only what `P/brand/product.md` says. No invented numbers, reviews or prices. Bible words come from
   `data/statenvertaling/`, exactly; check every Bible fact there.
6. Sound: each video its own tune, a new entry in `STY` of `P/promo/sound.py` named like the video; subtle
   effects, no swipe or whoosh sounds. No voice (promo videos have no voice yet).
7. Do not change existing videos, `lib.js`, `base.css` or `media/`. Only `sound.py` may get new entries.
   If `P/promo/` does not exist yet, write `lib.js`, `base.css` and `sound.py` first, in the project's own style.
8. Check each video: `node engine/cli/promo-stills.mjs <name>`, Read the picture it names and fix what
   overlaps, is cut off or is unreadable.
9. Per video one spec `P/content/queue/<week>-upload-<name>.json` (week in lowercase in the id):
   `{"id", "week", "slot": "<date>T09:<nn>:00+01:00" (nn = 00, 01, ... so each differs), "platforms": <project.json platforms>,
   "kind": "reel-upload", "video": "<name>.mp4", "coverAt": <a second that shows the hook>, "caption" (Dutch, ends
   with the download line the other specs use), "hashtags" (max 8), "basedOn", "subject", "experiment": {"topic":
   "app"|"thema"|"boek"|"persoon"|"vers", "note": "gegenereerd vanuit de studio"}}`. Plain hyphen only.
10. Run `node engine/cli/validate.mjs` until it exits 0. Then stop.
