# Make this starter yours — the Claude Code prompt

Fill in the four lines at the top, then paste the whole prompt into a Claude Code session opened in
this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this private driving lessons starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, STATE>
Time zone (IANA): <e.g. America/Denver>
How and where I teach, in a few words: <e.g. calm lessons for nervous beginners, automatic car, lessons start at the library parking lot>

Follow CLAUDE.md (already loaded in this session — no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts — name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html — the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts — rewrite every DEFAULT text for my business: the name sign and the line
   beside it, what I am and where, the headline (short — it is set very large), introduction, main
   button, second link and the tab on the sign, "Where are you starting from?" (heading,
   introduction, each answer in a visitor's words, the lesson it points at — the exact name of one of
   my lessons or a word from it — what the lesson does and three stops on the way, and the note on
   permits, naming MY state's licensing authority), the lessons heading, introduction and small print,
   the route heading, introduction and five stops, the in-the-car heading and promises, the
   passenger-seat heading and five captions, the questions & policies (my real policies — including
   where lessons start, whose car is used, and who books for a student under 18), the booking heading
   and introduction, the meeting-point note, the footer line and the search title and description.
   Keep field ids, types, limits and photos. Keep the sample photos (they stay labelled "Sample
   photo" until I upload my own).
   Keep the honesty rules: one booking is one private lesson with one student, in my one training
   car — no packages, lesson blocks, pickups or several instructors; no invented instructor licence,
   school approval, memberships, years of experience, awards, press, reviews, testimonials or pass
   rates; never promise a pass, a licence or how many lessons it takes; never explain permit or
   licensing law — point students to the licensing authority; the booking form never asks for a
   permit or licence number or medical details; nothing is paid online and there are no deposits;
   no lesson lengths or prices written into the copy.
4. Only if guide-sign green clearly doesn't fit my brand (otherwise skip this step): change the
   default of brand.accent in src/content/site.ts (a DEEP colour that keeps white text at 4.5:1 —
   service blue, a deep red, a dark teal) and both colours in src/admin-theme.css. The concrete
   pages, the asphalt band and the line yellow are part of the design and stay.

Do not change the layout, the booking flow, src/lib/engine.ts, src/lib/preset.ts,
src/lib/services.ts, src/demo/, supabase/, booking-engine.lock.json or package.json. Do not invent
lessons, prices, opening hours or credentials I haven't told you about — lessons, prices and hours
are set in the dashboard. When done, run npm run build and fix any error, then show me the result
with npm run dev.
```

## After the prompt

- **Your lessons:** dashboard → Services. One booking is one private lesson with you, for one
  service, with one student, in your training car.
  - **Kinds.** The page reads each lesson's kind from the words in its name (then its description):
    *refresher, returning, rusty, out of practice* → **Back again** (listed last); *road test, test,
    exam, mock* → **Test coming up**; *parking, maneuvering, reversing, three-point* →
    **Maneuvers**; *confidence, nervous, anxious, calm* → **At your pace**; *first, initial, intro,
    trial, assessment* → **Start here** (listed first, set apart); *beginner, learner, practice,
    driving lesson* → **Learning**. Each kind has its own road-sign arrow. Anything else is a plain
    lesson.
  - **Who it's for.** End a description with `Good for:` — `Good for: nervous drivers`. Describe a
    person or a situation, never a promised result.
  - **Credentials.** If you hold a real instructor licence or work under a licensed school, add it
    in your own words (for example in the in-the-car section or the questions). The starter invents
    none.
- **Where are you starting from?:** Website → that section. Each answer names a lesson by its exact
  name or a word from it ("Parking"); its Book button opens that lesson and writes "Starting from:
  Parking is my weak spot" into the booking note. An answer whose lesson can't be found shows no
  Book button. Leave an answer's photo empty to keep the sample photo in that place.
- **The route:** up to five stops; the map lights the route up to the chosen stop. The map itself is
  a drawing of a made-up neighbourhood, not your real streets.
- **Headings:** wrap a word or two in *asterisks* to set them in the sign colour (in yellow on the
  dark band).
- **Photos:** Website → each section. Use only your own photos, and students only with written
  permission. The "Sample photo" label disappears from each one you replace.
- **Online booking:** dashboard → Settings, once email sending works (see BOOKING_ENGINE.md).
