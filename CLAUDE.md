# Private Driving Lessons "Guide Sign" Starter — project rules

A one-page booking website for an independent driving instructor who teaches one student at a time in
one training car, shipped as **Slow Lane Driving Lessons** (a fictional instructor in East Sacramento,
California: a first driving lesson, beginner lessons, a driving confidence session, parking &
maneuvering practice, road test preparation and a refresher — one student per lesson, starting and
ending at one meeting point) for the owner to make their own. Its identity lives in
`src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes it. Built around
**@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`). The
engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md` — the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` — the full contract. It wins on technical points.
- `DESIGN.md` — the visual system. `PHOTOS.md` — photo sources and licences.

## The Live Demo layer — leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace — edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser — the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received — we'll review your lesson and confirm the time shortly.",
  confirmed → "Your lesson is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'` — never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What the engine does not do — never fake it

**One booking = one private driving lesson: a reserved block of the instructor's time with ONE
student, in the instructor's ONE training car, for one service, on one calendar, starting and ending
at the meeting point.** Its length is the time behind the wheel; the buffer after it is the drive
back and the lesson notes. Prices are paid on the day — never online, no deposits. The instructor
reviews and confirms every request (`autoConfirm: false`). There are no lesson packages, blocks or
courses: never present a lesson as a package, a course or a program.

**Kinds are read from names.** "First Driving Lesson", "Beginner Driving Lesson", "Driving Confidence
Session", "Parking & Maneuvering Practice", "Road Test Preparation", "Refresher Driving Lesson" are
ordinary engine services; the website only reads their KIND (first · beginner · confidence · parking
· test · refresher) from the words in the name (`src/lib/services.ts`) — to list the first lesson
first and the refresher last, to give each lesson its sign arrow, and to link each "Where are you
starting from?" answer to a lesson (`serviceFor`: the exact name, else a name containing the owner's
words from the start of a word, else the first lesson of the kind the words name; with none, the
answer has no Book button).

**Answers.** An answer's Book button opens its lesson and writes "Starting from: I've never driven"
into the booking note — replacing only a note an earlier answer wrote, never what the student typed
(`BookingFlow`, `intent.note`).

**Honest teaching.** Never invent the instructor's name, instructor licence, school approval,
memberships, years, awards, press, reviews, testimonials, pass rates or student stories. Never
promise a pass, a licence, a test date or how many lessons it takes ("pass first time",
"guaranteed"). Road Test Preparation is practice, not an official assessment. The *Good for:* line
names a person or a situation ("nervous drivers") — never an outcome.

**Permits and licensing.** The site never explains licensing law. It says only what is safe and
general — that driving on public roads needs an instruction permit or a licence and that the rules
depend on age — and sends students to the state's licensing authority (the California DMV here,
`start.care` and the FAQ). It never claims a lesson counts toward a legal requirement or issues a
certificate. A student under 18 is booked by a parent or guardian. The booking form never asks for a
permit or licence number, date of birth or medical details; the notes field asks about driving so far
and says not to include those. The booking system checks nobody's eligibility and the site never
implies it does — the instructor confirms each request.

A new booking feature needs a new engine version — never custom database code or browser-side logic:

- lesson packages, blocks, courses or memberships; deposits or any online payment;
- pickups or drop-offs, travel time, route planning;
- several instructors, several cars, vehicle choice;
- permit or licence upload, intake forms, eligibility checks;
- linked or recurring bookings, waitlists.

The booking notes field is **Your driving so far (optional)** with the helper "For example: never
driven, a few hours with family, or licensed but out of practice — and anything you'd like to work
on. Please don't type a permit or licence number, or any medical details, here." The name field's
hint: the person who will drive; under 18, a parent or guardian books. Proposed engine work:
`docs/ENGINE-PROPOSAL-driving-lessons.md` in the Niche Pack workspace.

## Where things live

| What | Where |
|---|---|
| Engine instance (preview: name, `America/Los_Angeles`, placeholder contact) | `src/lib/engine.ts` |
| This site's preset (sample lessons, hours, policies; "students"/"lessons") — also the dashboard's starter set | `src/lib/preset.ts` (`sitePreset`) |
| Kind (first · beginner · confidence · parking · test · refresher · other) from the name, its sign arrow (`KIND_ARROW`) and label, page order (`indexOrder`), booking-sheet groups (`kinds`), `serviceFor` (answer → lesson), "Good for:" parsing, length and price terms | `src/lib/services.ts` |
| What the owner can edit (every text and photo — name sign, hero and the sign's tab, the answers (words, lesson, text, three stops, photo) and the permit note, lessons words, the route's stops, the in-the-car promises and photo, five passenger-seat photos and captions, questions & policies, booking words and photo, meeting-point note and photo, logo, sign colour) | `src/content/site.ts` (`defineSiteContent`); sample photos for the answers by position in `src/content/samplePhotos.ts` (lists can't carry image defaults) |
| Content store + brand → CSS variable (`--accent`) | `src/lib/content.ts` |
| Design tokens — the ONLY file with raw colours, fonts, sizes, spacing | `src/styles/tokens.css` |
| Base / page / booking styles (tokens only) | `src/styles/base.css`, `site.css`, `booking.css` (note: booking.css owns `.sheet` (the booking dialog), `.rail`, `.parts`, `.part`, `.pick`, `.time`, `.summary` — the page uses its own names: `.gantry`, `.planner`, `.origin`, `.trip`, `.plate`, `.stop`, `.map`, `.promise`, `.shot`) |
| Sections | `src/components/*.tsx` (Header (the name sign), Hero `#top` (open-now, the gantry sign with live facts), StartFrom `#start` (tab list → route card), Lessons `#lessons` (sign plates), Route `#route` (tab list + the SVG map), Car `#car` (promises, photo, the passenger-seat strip), GoodToKnow `#questions`, BookingSection `#book`, Visit `#visit` (the meeting point), Footer (the painted name)); the sign arrows `SignArrow.tsx`; section labels (exit tabs) `SectionLabel.tsx`; scroll reveals `src/lib/reveal.ts` (`data-reveal`); the section list for header, phone menu and footer is `src/lib/nav.ts` |
| Booking sheet (a modal `<dialog>` at `#book`; Back/Esc/✕ close it) + the `#book` band | `src/App.tsx` (open/close + history, `startBooking(serviceId, note)`), `src/components/booking/BookingSheet.tsx`, `BookingSection.tsx`, `src/lib/dialog.ts` |
| Booking flow | `src/components/booking/` (BookingFlow = state + engine calls, root `#book-flow`; DayPicker, TimePicker, DetailsForm, CodeStep, Summary, Done) |
| "Open now" + hours changes | `src/lib/useOpening.ts`, `src/lib/hours.ts` |
| Photo variant map | `public/photos/`, `src/content/photoVariants.ts` (generated by `concepts/driving-lessons-guide-sign/photo-pipeline/photos.mjs`) |
| Content baked into `index.html` at build | `vite.config.ts` (`publishedSiteContent`) |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved
  `src`/`alt`. Never rename or reuse a field id on a live site — add a new id. Sessions, prices,
  lengths, hours, the address, phone and email are NOT content: they come from the engine.
- `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Every Book button** calls `startBooking()` (App): it opens the sheet, or — while online booking is off,
  unconfigured or failing — leads to the `#book` section and its contact details. A session's or an
  answer's Book button passes THAT service's engine id — never a stored price or id.
- **Lengths and prices:** always from the engine (`minutesLabel`, `durationLabel`, `priceLabel`, `priceTerms`).
  Never hard-code a session, length, price or id in copy (questions, answers and steps included).
- **Sample photos:** every photo carries a "Sample photo" label until the owner replaces that field
  (`ownerFields`; for list items, while the item's photo is empty). Never present a stock photograph
  as the instructor, a student, the training car or a result.
- **Default photos:** add variants to `public/photos/` via the photo pipeline, keep the default `src`
  in `site.ts` / `samplePhotos.ts` equal to a key in `photoVariants.ts`, record the source in
  `PHOTOS.md`. If the first-screen default changes, update the two `<link rel="preload">` in
  `index.html` (`imagesizes` must match `HERO_SIZES` in `src/components/Hero.tsx`).
- **Policies:** Before you book shows a "Sample policies" label until the owner edits `faq.items`.
- **Copy:** calm, plain, confident ("at your own speed"); no "best instructor", "award-winning",
  "guaranteed", "pass first time", pass rates, "DMV-approved" (unless true and stated by the owner),
  no pressure, no promised outcomes.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the
  `prefers-reduced-motion` path, every text/background pair at 4.5:1 (`contrast.mjs` in the concept
  folder). The sign colour is owner-editable and is a DEEP colour that always carries white text (the
  editor checks 4.5:1 against white); it may also be text on concrete. Emphasised words are the sign
  colour on concrete and line yellow on asphalt (display sizes only). Line yellow never appears on
  concrete. The concrete pages and the asphalt bands are fixed.
- **Composition (DESIGN.md):** concrete, curb, asphalt, one sign colour and line yellow on asphalt;
  Overpass for headings, text and figures; Overpass Mono for small labels only; the guide sign as the
  one ornament (the name sign, the gantry, the exit tabs, the buttons, the lesson arrows, the chosen
  answer); every section inside the one centred shell (`.shell`, `--page-max`). The first screen on
  wide screens is exactly one screen tall (the photo takes the height left). Motion — the gantry
  swinging into place, plates and photos settling, the route drawing — is off under
  `prefers-reduced-motion`; never hide content without `html.js-reveal`.
- The public site stays one page (sections + in-page booking flow); no client-side path routes.

## Commands

```bash
npm run dev                              # http://localhost:5271 (preview mode without a backend)
npm run build                            # tsc -b && vite build (multi-page: / and /admin/)
npm run lint                             # oxlint (supabase/functions is ignored)
npm run dev:demo                         # the Live Demo: in-browser engine + dashboard, nothing sent
npm run build:demo                       # the public Live Demo build — never the production site
npx booking-engine doctor                # project check
npx booking-engine doctor --dist dist    # after a build: scans the output for secrets
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11 — only with the owner's go-ahead.
