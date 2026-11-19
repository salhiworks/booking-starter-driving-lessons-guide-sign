# Guide Sign — the visual system

**Idea:** wayfinding. A learner's biggest fear is not knowing what comes next — the next junction,
the next lane, the next instruction. A good instructor works like a good road sign: tells you early,
plainly, and calmly. So the site is built from the language of guide signs — the green panel with a
white keyline, the exit tab, the broad arrow, the lettering of the highway — set on the pale concrete
of a quiet street on an overcast afternoon. Visitors booking a first lesson want three things from
the first screen: *this person is calm*, *they'll start where I am*, and *what does it cost*. The
site answers in that order — a lesson seen from the back seat, "Learn to drive *at your own
speed.*", and a sign hung over the photo with the first lesson's live length and price.

Kept clear of the driving-school clichés and of the collection: no chequered flags, speedometers,
steering-wheel icons, L-plates, sports cars, stock "thumbs up" pupils or traffic-light colour
schemes; no carbon-fibre automotive dark mode (Clearcoat's graphite bay); no cones or painted field
lines (Training Ground); no rail or carriage (Carriage). Warmth comes from the photographs (the burl
dashboard, the overcast light) and from the copy; calm from the concrete and the generous signs;
trust from plain prices and a plain word about permits.

Every raw value lives in `src/styles/tokens.css`. Other stylesheets use the tokens only.

## Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--accent` (owner: *Sign colour*) | `#00694a` guide-sign green | Every main button, the name sign, the gantry sign, the exit tabs, the lesson arrows, the chosen answer, selected days and times, the open FAQ icon, emphasised words on concrete | white on it 6.6:1 (the editor checks any new colour against white at 4.5:1); as text on concrete 5.9:1 |
| `--keyline` | white at 92 % | The white line inset from the edge of every sign and sign button | decorative |
| `--paper` | `#efede7` concrete | The page | — |
| `--paper-2` | `#e3e0d7` curb | Lessons & prices, Before you book, the booking summary | muted text 5.6:1 |
| `--raised` | `#fbfaf7` | Plates, the route card, inputs, the booking card and sheet | — |
| `--ink` / `--ink-soft` / `--muted` | `#15191c` / `#2a2f33` / `#555a5e` | Text | 16 / 12.6 / 6.3:1 on concrete |
| `--spruce` (`-2`, `-3`) — asphalt | `#1d2327` | The route band, the footer, the booking sheet's header | `--on-spruce` 14.6:1, `-soft` 10.5:1, `-faint` 7:1 |
| `--line-yellow` | `#f2c230` | On asphalt only: the lit route, the chosen stop, emphasised words, the lane line of the dark labels | 10.4:1 on asphalt — **never on concrete** |
| `--map-*` | asphalt greys, a dark park green | The route map (decorative) | — |
| `--clay` | `#b0281c` | Errors only, always with words | — |

Why guide-sign green: it is the colour of the signs that guide rather than warn, it is calm, and it
is unused in the collection as a white-text brand colour. The photographs are cool and grey, so the
green and the warm burl dashboard are the only saturated colours on the page.

## Type

- **Overpass** (variable, OFL) — an open-source interpretation of *Highway Gothic*, the lettering on
  US road signs. Headings at weight 760–780, tightly tracked (−0.025 to −0.035em), sentence case
  like the place names on a guide sign; reading text at 1.55–1.6; every figure (prices, times,
  lengths), because Overpass's figures are open and plain.
- **Overpass Mono** — only the small labels: exit tabs, kinds ("START HERE"), "From / Via / To",
  captions, the map's street names, the kicker. Spaced capitals at 0.08em.
- **Emphasis.** The owner's `*emphasis*` in a heading is set in the sign colour on concrete and in
  line yellow on asphalt. No underline (the headings' tight leading leaves no room for one).
- **The painted name.** In the footer the name is set in Overpass Black, capitals, stretched 1.7×
  tall — the way words are painted on asphalt so they read from a driver's seat — between a dashed
  lane line and a stop line.

## The one ornament — the guide sign

A rounded panel in the sign colour with a white keyline inset from its edge. It is:

- the **name sign** in the header;
- the **gantry sign** hung from the top edge of the first photo on two hangers, with a "Start here"
  tab, two rows (a road-sign arrow, a label, a live price and length) and a white "Book the first
  lesson" plate;
- the **exit tab** of every section label ("EXIT 01 · WHERE TO START") with a dashed lane line run
  out to the edge;
- every main **button** (a small sign: green, white letters, keyline);
- the **arrow sign** of each lesson (ahead · bear · curve · reverse · exit · return, `SignArrow.tsx`);
- the chosen **answer**, and the destination of the route card;
- the phone menu's numbers, the booking steps' numbers.

## Signature pieces

1. **The gantry sign** over the first photo — the live facts as a road sign.
2. **Where are you starting from?** — a route card: FROM the visitor's words (a filled origin pin),
   VIA three things the lesson practises (small stops on a dashed route line), TO the lesson on a
   small sign with its live length, price and Book (which writes "Starting from: …" into the note).
3. **Lessons & prices** as sign plates beside a sticky heading, the first lesson edged in green.
4. **The route** on the asphalt band — a hand-drawn SVG map of a made-up neighbourhood (blocks,
   houses, a park, a boulevard, a freeway, a stop sign and a traffic light); five stops as a tab
   list; choosing one draws the route in line yellow up to it.
5. **The painted name** in the footer.

## Layout

One centred shell (`--page-max` 104rem + gutters) for every section, header and band. Breakpoints:
480 (small phones), 760 (tablet: the gantry moves onto the photo, plates gain a figures column), 900
(the planner and the route side by side), 1080 (wide: the height-aware first screen, sticky headings
for lessons and questions, the five-photo strip in one row, the booking card over a full-width
photo), 1600 (ultrawide proportions). The first screen on wide screens is exactly one screen tall: the
headline row takes what it needs and the photo fills the rest (`flex: 1 1 0`, the image absolutely
positioned inside its frame), so the photo and the sign stay in view from 1080 × 700 to 2560 × 1440.

Phones: the headline and the action first, then the photo (a 5:4 crop of the same frame), then the
sign; on the route band the map comes straight after the introduction, above the stops.

## Motion

Quiet and purposeful: the gantry sign swings down into place from its hangers; plates, promises and
photographs settle as they arrive; section lane lines draw out; the route draws in line yellow up to
the chosen stop; the route card and stop text rise when they change; the footer's stop line draws
across. All of it is off under `prefers-reduced-motion` (and nothing is hidden unless
`html.js-reveal` is set).

## Accessibility

Every text/background pair ≥ 4.5:1 (`contrast.mjs` in the concept folder: lowest 5.1:1). 44 px tap
targets. Visible focus (2px ink; line yellow on asphalt; white on the gantry). The answers and the
route stops are real tab lists (one tab stop, arrows, Home, End). The map is one labelled image; its
pins are decorative duplicates of the stop buttons. Arrows, the keyline and the painted name are
`aria-hidden`; their words are always in the text.
