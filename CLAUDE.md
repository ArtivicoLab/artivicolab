# CLAUDE.md

Notes for whoever (human or Claude) works on this repo next.

**Analytics:** before touching Google Analytics, a page head or adding a page, read "Owner switch (GA4)" and "Cookie banner and consent" below. Every page must keep its inline owner check and Consent Mode defaults before the tag loads, the `consent.js` script and the footer "Cookie settings" link.

## Runway lights

Approach lighting down both page gutters, at the end of `styles.css` under
a `RUNWAY LIGHTS` banner. Permanent site decor, unrelated to the gate and
deliberately outside the IP-GATE markers, so removing the gate leaves it
alone.

Built from `body::before` and `body::after` only, so no page markup is
involved. A repeating radial-gradient mask turns two flat gradients into a
column of lamps: the steady layer is coloured by aviation convention,
green at the threshold, amber along the edges, red at the runway end, and
a gold strobe slides underneath the mask so the lamps stay put while the
light runs up through them.

Two things worth keeping:

- The strobe is saturated gold, not white. On cream paper a near-white
  highlight is invisible, so a lamp has to read as brighter by getting
  richer rather than lighter.
- One wave every six seconds. Real approach strobes fire about twice a
  second, which on a page people are reading would be irritating and a
  genuine photosensitivity risk. There is a reduced-motion rule that stops
  the sequence and leaves the lamps steady. Do not speed this up.

Runs at every width. Wide screens get 12px rails inset 22px into the
gutter; below 1180px they slim to 7px hard against the edge with smaller,
tighter lamps, measured clear of the text at 360px and up.

## The departure

Under a `THE DEPARTURE` banner in the same file. Every 45 seconds a plan
view airliner, drawn as an ink silhouette, rolls up the page between the
two rails, accelerating the way a real takeoff roll does, then rotates and
climbs away growing toward the viewer as it fades. It hangs off
`main::before`, which every page has, so again no markup. It sits at
z-index -1, behind every word and above the paper texture, at around 13%
opacity on desktop and 9% on phones where text has nowhere to hide.

**Verifying animation in this repo:** headless screenshots capture CSS
animations at their first frame, so anything that starts transparent looks
broken in a screenshot even when it is perfect in a browser. Chasing that
wasted a while. Sample `getComputedStyle` at several timestamps instead,
which does advance. The departure was confirmed that way: it covers 102,
167, 269 and 414 pixels in successive three second intervals, which is the
acceleration curve, not a constant glide.

## New Year greeting

`assets/js/newyear.js`, styles under the `NEW YEAR` banner at the end of
`styles.css`. A slim strip under the header with a countdown to midnight on
1 January in the visitor's own time zone, then "Happy New Year" and a
short confetti burst (skipped under reduced motion). It sits in the page
flow, covers nothing, and has a close button remembered for the season in
`artivicolab.newyear.closed`. It only shows from 1 December to 7 January,
so it can stay wired in year to year. Preview with `?newyear=1`, or
`?newyear=midnight` for the last ten seconds.

## Christmas decorations

`assets/js/christmas.js`, styles under the `CHRISTMAS` banner in
`styles.css`. A string of lights swagged under the header (redrawn on
resize), a holly sprig after the logo name, and snow on a fixed canvas at
z-index -1 behind the text. Same season as the New Year strip, 1 December
to 7 January; preview with `?xmas=1`. Same rules as the runway lights:
flakes are ink blue because white vanishes on the paper. Each bulb has
an off look (flat ink glass) and a lit look (bright glass, hot core,
blurred halo); neighbours alternate, swapping every four seconds with
a one second fade. Gradi asked for both looks (2026-12-08). Do not make
it faster. Reduced motion freezes it half lit, half off, and turns the
snow off. Everything is `pointer-events: none`.

## App screenshots

The "Experiments, shipped" cards use screenshots stored in
`assets/images/apps/`, 800x600 WebP, one per app, named from the
host. They used to be WordPress mShots URLs fetched live, which started
showing a grey question mark on the live site (2026-12-09). Live iframes
were tried and dropped: twenty-one full apps loading on the homepage, and
each one counted as a visit in that app's analytics.

To refresh them, drive headless Chrome over the DevTools protocol at
1200x900, wait about seven seconds of real time (budget and lifeplanner
show a loading screen before that), click any Decline / Reject / Skip
button so cookie banners and welcome dialogs are not in the shot, then
scale to 800x600 and save as WebP. When adding an app, add its screenshot
the same way rather than pointing at a screenshot service.

## Year at a glance

`assets/js/glance.js`, styles under `YEAR AT A GLANCE` in `styles.css`. A
tab sits on the top edge of the sticky footer (its offset follows the
footer's height, which changes as the footer wraps) and opens a recap of
every shipped app in launch order, grouped by the year in
`metadata.created`, each with its one-line `glance` field from `data.js`.
Order is the app id, which follows launch order (checked against when
each id first appeared in git). Pages without `data.js` load it on first
open. Same season as the greeting and the lights, 1 December to 7
January; preview with `?glance=1`. When you add an app, give it the next
id and a `glance` line and it appears here on its own.

## Owner switch (GA4)

The GA4 tag (`G-WMW68GE9TM`) is not a plain `<script async src>` tag. Each
page's `<head>` starts with one inline script (the block under the comment
`Google tag (gtag.js), owner switch first`) that decides whether to inject
gtag.js at all. It is copied by hand into all ten `*.html` pages (there is
no build step and no 404 page); change one, change all.

- **The switch.** Open any page with
  `https://artivicolab.com/?owner-gradi-7429` and this browser stores
  localStorage `owner-gradi-7429` = `1`; from then on gtag.js is never
  added on this device, so there is no request to googletagmanager.com or
  google-analytics.com and nothing is counted.
  `https://artivicolab.com/?owner-gradi-7429=off` removes the flag. The
  parameter stays in the address bar, on purpose (never strip it with
  `history.replaceState`), so the owner can see the switch was taken. Per browser: each phone and browser needs it
  once; clearing site data undoes it. Nothing visible changes for anyone.
- **Live host only.** gtag.js loads only on `artivicolab.com` and
  `www.artivicolab.com`, never on localhost, previews or copies. A browser
  test that needs GA hits elsewhere can opt in with localStorage
  `ga-local` = `1`.
- **No-op gtag.** `window.dataLayer` and `window.gtag` are always defined
  first, so code calling `gtag()` never throws when the tag is skipped.
  Only `assets/js/consent.js` calls it (consent updates).
- **Rule for future work.** Any new page, template or GA/tag change must
  keep this inline check before the tag loads (copy the block from
  `index.html`). Never add a second GA or GTM loader, or a
  `<script src="https://www.googletagmanager.com/...">` tag, that skips it.
- **Verify.** `grep -c owner-gradi-7429 *.html` gives 1 per page and
  `grep -n 'script async src="https://www.googletagmanager' *.html` gives
  nothing. Then in headless Chrome, with requests to
  `googletagmanager.com`/`google-analytics.com` counted (and the host
  emulated as artivicolab.com, for example with `page.route`): a normal
  visit loads the tag; `?owner-gradi-7429` and two more pages load 0;
  `?owner-gradi-7429=off` loads it again; localhost never loads it.

## Cookie banner and consent

Added 2026-12-25 (owner: "we need banner for artivico"). Same rules as the
other ArtivicoLab sites (EBTNearby decision, 2026-12-22).

- **Consent Mode v2 defaults** sit in each page's inline head script, after
  the owner and live-host checks and before gtag.js is added: one
  `gtag('consent','default')` for the EEA, UK and Switzerland (`region`
  list, QuizBuffet's list plus `CH`) with `analytics_storage`,
  `ad_storage`, `ad_user_data`, `ad_personalization` all denied; one for
  everyone else with analytics granted and the three ad signals denied (no
  ads here); both `wait_for_update: 500`. Then a saved choice in
  localStorage `artivicolab.consent` (`granted` or `denied`) is restored
  with `gtag('consent','update')`. The same script sets `<html data-ga>`
  only when gtag.js actually loads.
- **Banner:** `assets/js/consent.js` (loaded with `defer` on every page),
  styles under `COOKIE BANNER` at the end of `styles.css` (site tokens only,
  so light and dark follow `prefers-color-scheme`). It shows on every first
  visit, everywhere, until a choice is saved; never without `data-ga` (owner
  flag, localhost, previews). Text: "We use Google Analytics to count
  visits. It saves small cookies, with no name or contact details." then,
  when the browser time zone is in Europe (every `Europe/*` zone plus the
  Atlantic islands, Cyprus and the EU outermost regions, EBTNearby's
  `needsConsent` list) "Nothing is counted until you tap Accept.", else
  "Tap Decline to stop it.", and a Privacy link. Two equal buttons:
  Accept updates `analytics_storage` to granted and saves `granted`;
  Decline updates it to denied, saves `denied` and deletes the `_ga` and
  `_ga_*` cookies. `role="dialog"`, `aria-label`, 44px buttons, focus ring,
  hidden in print.
- **Placement:** a fixed card, full width with 12px margins on phones,
  bottom left at 420px from 700px wide. The script sets its `bottom` to the
  fixed footer's height plus 16px (ResizeObserver, the footer wraps), so it
  never covers the footer or shifts the page (CLS from the banner 0; the
  existing 0.10 to 0.16 comes from the Christmas lights and New Year strip).
- **Footer link:** "Cookie settings" (`data-consent-open`, inside
  `span.cookie-settings`, shown only on `html[data-ga]`) reopens the banner
  and focuses Decline; after a choice focus returns to the link. The added
  link made the one-line footer about 1330px wide, so the footer container
  is 1400px max and wraps below 1400px (it used to clip "All rights
  reserved" at 1280 and under already).
- **Privacy page:** `privacy.html` "What we collect" and "Cookies" say the
  same in plain words. Keep them in step with any change here.
- **Measured 2026-12-25** (headless Chrome, 390x844 and 1440x900): banner
  text and buttons 14.46:1 light, 13.17:1 dark.
- **Rule for future work:** every new page that loads GA gets the full head
  block from `index.html` (owner switch, consent defaults, restore,
  `data-ga`), the `consent.js` script tag and the footer "Cookie settings"
  link. Never load gtag.js without the defaults in front of it.

## Sounds, the footer beat and sounds.html

`assets/js/beats.js` is the whole thing: a Web Audio synth with no samples
and no libraries. One exception, The Farmer's Call below, is a recording
fetched only when someone plays it. The footer play button on every page and
the list on `sounds.html` both drive it. Styles are under the `Sounds page`
banner in `styles.css`.

Twelve tracks live in the `TRACKS` table, each a `bar(b)` function that calls
the shared instruments (kick, snare, clap, hat, shaker, rim, tone, sawBass,
logDrum, brass, flute, pluck, voice, pad, riser) at beat offsets inside bar `b`:

- **Crackle**, 84 BPM, lo-fi boom-bap with the vinyl crackle bed. This is
  the original footer beat, unchanged.
- **Stride**, 126 BPM, deep house. Four on the floor, claps, offbeat bass,
  sidechain-style pumping pad.
- **Sprint**, 148 BPM, log drum afro-tech. Broken kick, sixteenth shakers,
  clave, amapiano log drum bass.
- **Parade**, 132 BPM, major key brass fanfare with a flute lead. The
  intro is a solo trumpet call over a snare roll, then stabs on every chord.
- **Rumba**, 138 BPM, Congolese sebene. Two plucked guitars in sixteenths
  (mi-solo arpeggio plus a lead riff), cowbell, skipping sine bass, a crowd
  shout on the turnaround, a two-bar kick drop at bar 8.
- **Bounce**, 104 BPM, Afrobeats. Log drum hook, swung shakers, late claps,
  whistle line, crowd "oh" every second bar.
- **Anthem**, 92 BPM, rap beat whose hook is a chant asked for as
  "bong bong bong, bong bing bong": bong is a low brass hit with an 808
  under it, bing a whistle. Whistle answer on beat four, fanfare on the
  turnaround, 16 bars with no intro. The site default until December 2026.
- **Anthem II**, 96 BPM, the same chant over a West African ensemble:
  dundun under every bong, djembe in sixteenths, talking drum between the
  calls. 32 bars in four sections that each add weight. Carries
  `gain: 1.3`, the per-track master gain added for it.
- **Rally**, 94 BPM, a chant dictated word for word ("pong pong ping
  pong...") parsed from `RALLY_TEXT` at load: one syllable per eighth, a
  rest at each full stop, bar count derived from the text. Change the
  text and the loop reshapes itself. 17 bars.
- **Rally II**, 94 BPM, the same chant sequence, big and clean: one
  gliding 808, one brass hit per pong, the same brass an octave up per
  ping (a whistle there was "annoying as hell" on speakers), wall snare,
  hats, fanfare into the loop. Two passes, 34
  bars, `gain: 1.3`, no bed. Two earlier versions were cut down by Gradi:
  the first stacked djembe, dundun, choir, shakers and bells ("too busy
  for a car"); the second kept a whistle melody with vibrato over the
  chant, a low whistle harmony and an airhorn, which read as "alien" and
  "cemetery". No melody over the chant, no effects. Keep it sparse.
  `airhorn` and `impact` stay in the instrument set, unused by any track.
- **Sleigh**, 124 BPM, Christmas pop (2026-12-08). The hook is the
  Jingle Bells chorus, public domain (Pierpont, 1857), on brass with a
  glockenspiel an octave up. Everything else is original and borrows only
  the sound of the season: `sleigh` bells on every eighth (an instrument
  added for it), a two-and-four pop beat, offbeat piano shuffle, and the
  G, Em, C, D changes with its own bell tune. Do not quote any modern
  Christmas song, those melodies are under copyright. 32 bars: 4 intro,
  16 chorus, 8 turn, 4 tag back into the top. Rendered 62.1 s, peak 0.62.
- **The Farmer's Call**, id `farmer`, the MeatLookup theme song (whistle
  only), added 2026-12-23. The one recorded track: `file:
  'assets/audio/the-farmers-call.mp3'` instead of a bar function, a 57 s
  MP3 that is byte-for-byte the copy meatlookup.com serves. `start()`
  fetches and decodes it on first play (cached in `fileBufs`), loops it
  with an `AudioBufferSourceNode` straight into the track gain and
  limiter (skipping the instrument compressor, since it is already
  mixed), and `pump()` skips it. Its 104 BPM was measured from onset
  autocorrelation, so the mascot bop follows it. Mastered at RMS 0.42,
  about four times the synth tracks, hence `gain: 0.4`. Download hands
  over the MP3 itself, not a WAV. Do not edit it in the MeatLookup repo
  from here; that site has its own copy.

Rumba and Bounce were asked for as short-video music (2026-09-30), so
they are 16 bars with no intro: the hook lands on beat one. The other
four keep the intro / full / breakdown shape.

The first four are 32 bars: four-bar intro, twenty-four full, four-bar breakdown
with a riser, so the loop point lands as a drop. Whichever track was chosen
last is remembered in `localStorage` under `artivicolab.track` and the
footer plays that one on every page. A visitor with no choice stored
gets `DEFAULT_TRACK`, which is Sleigh for the holidays (Gradi's pick, 2026-12-08; it was Anthem from 2026-09-30). The `--beat` custom property on
`<html>` is set from the track's tempo, so the mascot bop and the play
button pulse follow whatever is playing.

**Studio, unlisted.** `studio.html` is for the lab, not visitors: noindex,
not linked from any page, not in the sitemap. It exposes the mix
generator in `beats.js`: `makeMix(n, seed)` builds a 16-bar loop from a
seeded choice of drum style, bass, chord voice, lead, key, mode, tempo,
bass pattern and a two-bar pentatonic hook. `getMixes()` walks seeds
upward until 100 mixes have distinct instrument line-ups and is only
called on the studio page, so public pages never pay for it. Mix numbers
are stable: the same number gives the same mix on any machine. A mix
chosen there becomes the footer track like any other (`mix-37` in
localStorage) and downloads the same way. Instruments added for it:
marimba (also kalimba), organ, conga, bell, djembe, dundun, talking drum.

**Footer picker.** The script wraps the footer play button in a
`.beats-wrap` and injects a `.beats-menu` listing every track, plus a
small chevron. It opens on hover with a mouse, on a 420 ms press with a
finger (the click that follows a long press is swallowed so it does not
also toggle play), from the chevron, and from the arrow keys when the play
button has focus. Escape or clicking outside closes it. When testing
touch over the DevTools protocol, use `Input.synthesizeTapGesture` for a
tap: a raw touchStart/touchEnd pair is held for two seconds by Chrome and
reads as a long press.

**Output chain.** Every instrument feeds a compressor (threshold -16 dB,
4:1), then the per-track gain, then a brick-wall limiter (threshold -2 dB,
20:1, 1 ms attack) added on 2026-09-30 when Rally II at `gain: 1.45`
clipped the WAV. The limiter only bites above -2 dB, so the quiet tracks
are untouched. Both the live chain and the offline render use it.

**Download** renders the same bar functions into an `OfflineAudioContext`
(engine state is swapped onto it for the synchronous scheduling pass, then
swapped back), packs the result as 16-bit mono 44.1 kHz WAV in the tab, and
hands the browser a blob. No server. Files are 4 to 8 MB. `stop()` captures
its own router `<audio>` before the delayed pause, so switching tracks
mid-play does not silence the new one.

**Verifying audio in this repo:** headless Chrome can render every track
offline. The scratch harness used on 2026-09-30 drove Chrome over the
DevTools protocol, rendered each track through the download path, and
checked duration, RMS, peak and per-bar loudness. Crackle 91.6 s, Stride
61.2 s, Sprint 52.1 s, Parade 58.4 s, peaks under 0.6, no dead bars. Do that rather than
listening by proxy through a screenshot.

To add a loop: append to `TRACKS` with a dictionary-word id, then add a
matching `<li data-track="id">` card on `sounds.html`. Nothing else needs
wiring.

## The rights notice, and the welcome gate that was removed

`assets/js/gate.js` opens a rights notice card only from the footer
"All rights reserved" link (`[data-gate-open]`). Nothing opens on its
own, nothing covers the page before paint, nothing is required of a
visitor. Its styles are the `.gate-` rules in `styles.css`.

From 2026-10-06 to 2026-10-10 the site had a welcome gate in front of
every page: a lamp-sequence puzzle (`puzzle.js`), then a listening room
where Parade had to be heard twice with a clock that only ran while
sound was actually coming out, access good for an hour. Gradi asked for
it, tested it, and on 2026-10-10 said "we are done with the test, let the
site be accessible". It was removed in full: the puzzle file, the
listening room, the access timestamp, the inline pre-paint cover script
on every page, the footer replay link and all their styles. The history
is in git (`ab639e1` through `dde56bb`) if it is ever wanted again.

Two things from that work were kept on purpose, because they fixed real
bugs in the player rather than belonging to the gate:

- `beats.js` holds exactly one running chain (`run`); `start()` kills any
  existing chain before building, a `starting` flag closes the race
  between `start()`'s first await and `playing` going true, and
  `ArtivicoBeats.play(id)` is the one call other scripts should make.
  Pairing `choose()` and `start()` by hand produced the same loop twice.
- A cross-tab lock (`BroadcastChannel` plus the `storage` event on
  `artivicolab.beats.owner`): the tab that starts last wins, every other
  tab stops. Two open tabs each running a player was a double-sound
  report no in-page fix could touch.
- `level()`, `isPlaying()` and `muted()` stay exported; harmless, and the
  analyser tap costs nothing.
- `touch-action: manipulation` on the play buttons and the notice, so a
  fast second tap on a phone does not zoom the page.

Lessons that stand regardless: this site has now gated real visitors
twice (the IP gate in September, the welcome in October) and both were
taken down. Anything that must be passed before content is read costs
traffic and search standing. If a greeting is wanted, make it something
a visitor can ignore.

## Visitor Scan, the demo in the footer

`assets/js/ip-gate.js`, wired into every page inside `<!-- IP-GATE:START -->`
and `<!-- IP-GATE:END -->` markers, with its styles in the matching block in
`styles.css`.

**Nothing on this site is gated, and this file gates nothing.** It is a
showpiece. A visitor presses VISITOR SCAN in the footer and gets a staged
scan: the address revealed character by character, a live readout of what
their own browser volunteers, a rough location from a public lookup, and a
specimen plate that classifies them as *Homo staticus* and credits the
curator. It ends on a card saying access was never in question, offering
the arcade refusal as the other ending if they want to see it.

Both endings play the full sequence. The refusal is worth nothing without
the build up in front of it, so asking for it replays the scan and lands
on ACCESS DENIED rather than cutting straight to the arcade. The retry
button on that screen replays it too, which is what makes spending the
three lives feel like something.

### History, so nobody repeats it

This started on 2026-09-18 as a genuine attempt to show the site only to
two IP addresses. It never worked as access control and never could: a
static host serves the file before anything can check who is asking, so
the markup was always one view-source away. Worse, it was left switched on
past its removal date, and for several days every real visitor to
artivicolab.com met GAME OVER instead of the homepage. On 2026-09-24 it
was turned into what it was always good at, which is a demo.

If you ever want real access control, see the last section. Do not revive
the allowlist.

### Rules that keep it safe

- **It never runs on its own.** No auto-start, no cover over the page, no
  delay before the site is readable. The only triggers are the footer
  button and `?scan=1`, or `?scan=refused` for the arcade ending.
- **Every screen is an overlay over an untouched page, and every screen
  has an exit.** The refusal screen carries a plain EXIT DEMO button, and
  Escape closes anything this file opens. An earlier version replaced
  `document.body.innerHTML`, which is fine for a gate that never intends
  to let you back in and useless for a demo. Do not go back to that.
- **Nothing is written to storage.** The lives and the guest pass live in
  memory for one run. There is no verdict worth remembering when there is
  no verdict.
- **Nothing is recorded or sent.** The device readout is read live in the
  tab. Two public lookups happen, `api64.ipify.org` for the address and
  `ipwho.is` for the rough location, and both are display only.

### The arcade ending

Three lives, spent one per refusal. With them gone the screen asks for a
magic word, shown as scrambled letter tiles because nobody can guess a word
they were never given. The word is `please`. Getting it right grants a five
minute guest pass with a countdown badge, which expires quietly. It is a
continue screen, not a login.

### Mobile constraints, learned the hard way

- The word input must never drop below 16px. Safari on iOS zooms the page
  in on a focused smaller input and does not zoom back out.
- The refusal screen is tall. Two height based tiers trim decoration under
  760px and under 620px, and the continue screen drops the trophy case on
  phones.
- The guest pass badge is positioned by script, not fixed offsets. It
  measures the header and drops below it rather than covering the menu
  button, which it did at phone width before.

### Removing it

```sh
sh scripts/remove-ip-gate.sh
```

Strips the marked blocks from every page and from `styles.css` and deletes
the script. It is one feature with one off switch. Everything it adds lives
either inside the markers or inside that file, so keep any new work there.

### If real access control is wanted later

It requires moving DNS for artivicolab.com off GoDaddy's default
nameservers onto Cloudflare, free tier is enough, then enforcing an
allowlist with a Cloudflare Worker or firewall rule at the edge, before
requests ever reach GitHub Pages. That is a real block, and unlike this
one it cannot be read or edited by the visitor. Not set up as of
2026-09-19 because it needs account level access, GoDaddy and Cloudflare,
that a coding session cannot perform on its own.
