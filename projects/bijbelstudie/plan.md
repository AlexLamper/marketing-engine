# BijbelStudie - recipe and rules

Read together with `planner/PLAN.md` (the steps). Where this file is more specific, it wins.
Paths here (`brand/`, `content/`) are inside this project folder, `projects/bijbelstudie/`.

## Report sections (Mondays, about last week)

- **Wat werkte** - top 3 items with numbers and why you think they worked
- **Wat niet** - bottom 3 and the likely reason
- **Experimenten** - from `experiments.json`: per trait the leader and the laggard with n and score (say when n is still too small to tell)
- **Groei** - followers and new BijbelStudie signups, compared to the week before
- **Volgende week** - what you change and why (one line per change)

## Recipe (per day)

The planner plans one day per run (the day in `content/context/target-week.json`). What Alex chose on
11 Dec 2026 (also in `project.json`: `formatsAllowed` empty, `postFormatsAllowed`, `recipe`, `postingTimes`;
the validator holds you to it):

| What | Per day | Posted | Platforms |
|---|---|---|---|
| `verse-still` daily verse (dagtekst) | 1 (every day) - NOT planned by you: `engine/cli/dagtekst.mjs` makes it from the website's own daily verse and posts it without review | 07:00 | instagram, facebook (never tiktok/youtube) |
| `carousel` slideshow | 1 (every day, `recipe.feedPostsPerDay`) | 19:30 | instagram, facebook (photos) + tiktok, youtube (the same slides as a slideshow video with calm music, made by the engine) |

No reels for now (Alex, 11 Dec: no voice-over videos, so no ElevenLabs credits are used). Alex approves
everything himself onto a pile; the posting times take the next approved item of their type
(`engine/slots.mjs`), so the `slot` is only a label. Ids: `<idPrefix>-verse`, `<idPrefix>-carousel`.

## Formats (only these)

- **carousel** - a slideshow that teaches one thing about the Bible and makes people want to read it with
  explanation. Alex's tested structure (Sept 2026), 8 pages in all:
  1. `cover` - the hook (max 90, ideally under 60 characters) + optional `sub`. It must stop the scroll on its own.
  2. five content slides - `point` (numbered: title + 1-2 short sentences) for lists, or `text` / `verse`
     where that fits better. At most one `verse` slide (exact SV text from the engine) and at most one
     `screen` slide (only screens that `assets/screenshots/screens.json` or `web:` pages really show).
  3. one engagement slide - `text` with a question back to the reader ("Welke van deze kende jij nog
     niet?", "Wat zou jij toevoegen?") or "Bewaar dit voor je volgende keer lezen".
  4. the end card is added by the engine (logo, benefit, "Download gratis", store badges, "Ook op
     bijbelstudie.io"); set `endCard.headline` to the benefit of this carousel (max ~30 chars).
  So `slides` has 7 items: cover, 5 content, engagement.
  Hook types to rotate (`experiment.hook`, the allocation divides them): `pijnpunt` ("7 misverstanden
  over ..."), `waardebelofte` ("5 tips om ... te lezen", for beginners), `inzicht` ("5 dingen die je
  opvallen in Ruth"), `verrassing` ("5 verhalen in de Bijbel die ... verklaren"); the other hook types are
  fine too. Every claim comes from the chapter, `brand/product.md` or broadly accepted background.
  `style`: `dark` or `light` (the allocation's `style` target); `music` (slideshow video) one of
  `calm`, `reflective`, `cinematic` - or leave it out (calm).
  Text per slide is read, not heard: short. Point title max ~45 characters, text max ~140. The slideshow
  video gives a slide 3-7 seconds depending on its words, so long slides fly by on TikTok.
- **verse-still** - the daily verse, every day, Instagram and Facebook only. Since 12 Dec 2026 you plan NONE: the engine posts the day's dagtekst exactly as bijbelstudie.io and the app show it (validator: 0 verse-still).

Not made any more (Alex, 11 Dec 2026): every reel format (reel-story, reel-3d, reel-vraag, and the
older ones), post-spotlight, post-statement. The reel rules below stay for when reels come back.

## Traits (what each item tests)

- `voice`: `male`, `female` or `daniel` (the default voices and Daniel from the test set; `voices.json` lists
  what exists). One narrator per video. (Alex: when several people speak, test-set voices may join - not used now, `narratorOnly`.)
- `voiceStyle`: `rustig` only (Alex wants calm voices, not sharp ones; project.json `voiceStylesAllowed`). `captions`: `karaoke` (word by
  word), `block` or `none` - for voiced explainers, lists and stories.
- `music`: a mood from `voices.json` `musicMoods` (only those exist), else leave it out.
- `style`: `dark` (reel-story).
- `style3d` (reel-3d): `getekend` (hand-drawn, muted, round-headed figures, handwritten type) or `stickman`
  (flat vector stick figures with black heads, colourful skies, heavy type). Follow the `style3d` target
  in allocation.json and alternate them.
- `experiment.hook` and `experiment.topic` on every item (`topic`: boek, persoon, context, woord,
  thema, vers, app, praktisch).
- When you repeat a winner, change one thing (another verse, another hook line) - not everything.
- Verses shown in reels and slides: under 230 characters; never one that starts with a heading.

## Experiments (set `experiment` on every item)

- **Formats, looks, voices, music, subtitles, hooks, topics:** divided by `allocation.json` (Thompson
  sampling on fair scores, see `engine/experiments.mjs`). You follow it; you do not pick winners yourself.
- **Post times:** none to plan. The `slot` you write is only a label: Alex approves onto a pile and every
  posting time takes the next approved item of its type (verse 07:00, one carousel 19:30 on every platform;
  `engine/slots.mjs`), so a time test in the spec has no effect - do not plan one.
- **Referral:** once a week, one item promotes "geef een vriend een week Pro cadeau" in its caption: plan it when no item of the target's ISO week has it yet (see `performance.json`).

## Daily verse rules

- Exact words always come from the engine; you only choose `ref` and `photo` (1-365, vary them; calm landscapes).
- Pick verses that stand on their own and comfort, encourage or make you think. Mix well-known and lesser-known.
- Under 260 characters. No verse starting with a heading ("Een psalm van David"), no acrostic letters (Klaagliederen, Psalm 119 headings), no verse that misleads without its context.
- Never a verse from `content/used-verses.json`, never twice in one batch (also not as both still and reel).

## Alex's favourites

For reels (paused since 11 Dec 2026): the map story (`reel-story` dark) and the story films in `stickman`
and `getekend`. For carousels: a hook that names a number and a promise, slides that each teach one
concrete thing, and a CTA like big apps.

## No repeats

Alex does not want repetitive videos. The validator (and the import after it) enforces this with
`content/context/history.json` (`engine/repeats.mjs`); plan around it from the start:
- **subject** - every item except `verse-still` / `reel-verse` has a `subject`: what it is about in a few
  words ("Ruth", "Paulus in Athene", "Blijdschap in Filippenzen", "Leesplannen"). Not within 12 weeks of an
  item with the same subject (app/praktisch topics: 4 weeks), never twice in one week. "Ruth" and "Het boek
  Ruth" count as the same. Prefer subjects the account has never done; the Bible has plenty.
- **verses** - a verse of the day is never used again (not as verse of the day, not in any item). Any verse
  shown in an item (lines, items, scenes, slides, quiz) is not shown again within 180 days. Overlapping
  ranges count (Psalmen 23:1 and Psalmen 23:1-3).
- **hooks** - not the same or nearly the same first line as one in the last 26 weeks. A winning hook
  *type* may be reused; the words may not.
- A winning format is repeated with a new subject, new verses and a new hook - never the same video again.
- Caption: one or two short lines that invite reflection + one soft line to read the chapter with explanation in BijbelStudie. 3-5 hashtags.

## Reel rules

- **Hook first:** the first line must stop the scroll in under 2 seconds. Use the hook types in the brand rules.
- Spoken Dutch: short sentences, no brackets, numbers as words. Facts only from the chapter, `brand/product.md`
  or broadly accepted background (author, place, time). No denominational disputes. When you quote scripture,
  show the `verse` (exact SV text); the voice may paraphrase in modern Dutch ("staat er", not a fake quote).
- Every reel ends with the approved end card; set `endCard.headline` to the benefit of that reel (max ~30 chars), `button` "Download gratis".

## Captions (all items)

- Dutch, "je", plain hyphen "-", no emoji spam (zero is fine), no "link in bio".
- End with a clear next step without "zoek ... in de App Store": e.g. "Download BijbelStudie gratis" or "Begin gratis op bijbelstudie.io".
- Hashtags: 3-6, relevant (#bijbel, #bijbelstudie, #bijbellezen, #versvandedag, book or theme tags).
- `basedOn`: the real fact, customer quote or feature the item rests on.

## Comment replies

Warm and short, in the brand voice. Do not answer trolling or theology fights - draft a calm one-liner or leave `reply` empty.
