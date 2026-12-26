import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the
 * website's own copy and photos: until the owner publishes, the page shows
 * exactly these. Lessons, prices, lengths, hours, the address, phone and
 * email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is
 * stored under it. Add a new id instead.
 *
 * This file is also imported by vite.config.ts (Node), so it imports nothing
 * local. Default photo `src` values are keys of src/content/photoVariants.ts.
 *
 * Headings may wrap words in *asterisks*: those words are set in the sign
 * colour on concrete (and in line yellow on the asphalt bands).
 *
 * Copy rules (CLAUDE.md): honest teaching — no invented licence, certificates,
 * memberships, years, awards, press, reviews, testimonials or pass rates; no
 * promised outcome ("pass first time", "guaranteed licence"); no legal advice
 * about permits — the DMV decides, and the site says so.
 */
const SAMPLE_HELP =
  'A “Sample photo” label stays on it until you replace it with your own photo — use only photos of your own lessons, of students only with their written permission (a parent’s for anyone under 18), or photos you have the right to use. Never present a stock photo as you, a student or your car.';

type Img = { src: string; alt: string; width: number; height: number };
const T = (name: string, alt: string): Img => ({ src: `/photos/${name}-800.webp`, alt, width: 800, height: 1200 });
const L = (name: string, alt: string): Img => ({ src: `/photos/${name}-960.webp`, alt, width: 960, height: 640 });
const EMPHASIS = 'Wrap a word or two in *asterisks* to set them in the sign colour (in yellow on the dark bands).';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name sign or logo and the sign colour.',
      fields: [
        {
          type: 'text',
          id: 'brand.wordmark',
          label: 'Name sign',
          help: 'The name on the small sign in the header and, painted very large, in the footer. Up to 40 characters, so your full name fits.',
          default: 'Slow Lane',
          maxLength: 40,
          required: true,
        },
        {
          type: 'text',
          id: 'brand.descriptor',
          label: 'Line beside the name',
          help: 'What you are, in two or three words. Shown small beside the name sign.',
          default: 'Driving lessons',
          maxLength: 28,
        },
        {
          type: 'image',
          id: 'brand.logo',
          label: 'Logo',
          help: 'Optional. A wide logo on a transparent background, drawn for a light background. It replaces the name sign in the header.',
          default: null,
          aspectRatio: 4,
        },
        {
          type: 'color',
          id: 'brand.accent',
          label: 'Sign colour',
          help: 'The colour of a road sign: every main button, the signs that mark each section, the chosen answer and the chosen time. It carries white text, so pick a DEEP colour — guide-sign green (the original), service blue, a deep red. Light colours are refused because white text would not read on them.',
          default: '#00694a',
          contrastWith: '#ffffff',
          minContrast: 4.5,
        },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The headline, a short introduction, the main photograph and the sign hung over it.',
      fields: [
        { type: 'text', id: 'hero.kicker', label: 'What you are', default: 'Private driving lessons', maxLength: 40 },
        { type: 'text', id: 'hero.place', label: 'Where you are', help: 'A neighbourhood and city.', default: 'East Sacramento', maxLength: 40 },
        {
          type: 'text',
          id: 'hero.title',
          label: 'Headline',
          help: `Short — it is set very large. ${EMPHASIS}`,
          default: 'Learn to drive *at your own speed.*',
          maxLength: 56,
          required: true,
        },
        {
          type: 'longText',
          id: 'hero.lede',
          label: 'Introduction',
          default:
            'One instructor, one car, one student. We start in an empty lot and move on only when the last place feels easy — quiet streets, busy junctions, then the on-ramp.',
          maxLength: 240,
          rows: 3,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', default: 'Book a lesson', maxLength: 28, required: true },
        { type: 'text', id: 'hero.secondary', label: 'Second link', help: 'Leads to “Where are you starting from?”.', default: 'Where should I start?', maxLength: 32 },
        {
          type: 'text',
          id: 'hero.signTab',
          label: 'Tab on the sign',
          help: 'The small tab on top of the green sign over the photo, like an exit number. Two words at most.',
          default: 'Start here',
          maxLength: 16,
        },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Main photo (wide)',
          help: `Wide (3:2), shown across the page under the headline. A lesson seen from inside the car reads best. ${SAMPLE_HELP}`,
          default: {
            src: '/photos/hero-seat-1440.webp',
            alt: 'Seen from the back seat: a teenager holds the steering wheel of a parked car while an adult in the passenger seat turns to talk to him; the rear-view mirror shows the young driver’s eyes.',
            width: 1440,
            height: 960,
          },
          aspectRatio: 3 / 2,
        },
      ],
    },
    {
      id: 'start',
      label: 'Where are you starting from?',
      description:
        'Visitors pick where they are starting from and see the lesson for it, with its live length and price. Each answer names a lesson by its name (or a word from it) — its Book button opens that lesson with the answer written into the booking note.',
      fields: [
        { type: 'text', id: 'start.title', label: 'Heading', help: EMPHASIS, default: 'Where are you *starting from?*', maxLength: 48, required: true },
        {
          type: 'longText',
          id: 'start.intro',
          label: 'Introduction',
          default: 'Pick the one that sounds most like you. Not sure? Start with the first lesson — that’s what it’s for.',
          maxLength: 220,
          rows: 2,
        },
        {
          type: 'list',
          id: 'start.items',
          label: 'Answers',
          help: 'Up to eight. “Lesson” is the name of one of your lessons, or a word from it (“Parking”). An answer whose lesson can’t be found shows no Book button.',
          itemLabel: 'Answer',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'from', label: 'In the visitor’s words', default: '', maxLength: 44, required: true },
            { type: 'text', id: 'lesson', label: 'Lesson', default: '', maxLength: 48, required: true },
            { type: 'longText', id: 'text', label: 'What the lesson does', default: '', maxLength: 260, rows: 3 },
            { type: 'longText', id: 'via', label: 'Three stops on the way (one per line)', default: '', maxLength: 200, rows: 3 },
            { type: 'image', id: 'photo', label: 'Photo (square)', help: 'Leave empty to show the sample photo in this place (labelled “Sample photo”).', default: null },
          ],
          default: [
            {
              from: 'I’ve never driven',
              lesson: 'First Driving Lesson',
              text: 'Never sat in the driver’s seat? Good — that’s what the first lesson is for. We start in an empty lot, with nothing else moving.',
              via: 'Seat, mirrors and pedals\nMoving off and stopping smoothly\nSteering through slow turns',
            },
            {
              from: 'I have my permit and want practice',
              lesson: 'Beginner Driving Lesson',
              text: 'You’ve driven a little — with family, or in a lot. Now it’s steady practice on real streets, a little busier each time.',
              via: 'Speed and lane position\nStop signs and right of way\nLeft turns, step by step',
            },
            {
              from: 'Driving makes me nervous',
              lesson: 'Driving Confidence Session',
              text: 'Learner or licensed, you set the pace. Every step is talked through before we get there, and we stop whenever you want to.',
              via: 'Roads you choose\nTime to breathe before each junction\nOne new thing at a time',
            },
            {
              from: 'Parking is my weak spot',
              lesson: 'Parking & Maneuvering Practice',
              text: 'Slowly, in the lot first, with plenty of room — then on a real street, with real curbs and real cars.',
              via: 'Parallel parking\nReversing into a space\nThree-point turns',
            },
            {
              from: 'My road test is coming up',
              lesson: 'Road Test Preparation',
              text: 'A test-style drive on busier roads, honest feedback afterwards, and time on whatever needs it. The test itself is the DMV’s.',
              via: 'A test-style drive\nThe maneuvers that need work\nMirrors, signals and full stops',
            },
            {
              from: 'I haven’t driven in years',
              lesson: 'Refresher Driving Lesson',
              text: 'Licensed but out of practice? We start somewhere quiet and build back up to the roads you actually need to drive.',
              via: 'The controls, again\nBusier roads, when you’re ready\nThe drives you need — work, school, the freeway',
            },
          ],
        },
        {
          type: 'longText',
          id: 'start.care',
          label: 'A note on permits',
          help: 'Shown under the answers. Keep it general: point students to the DMV for the rules rather than explaining them.',
          default:
            'To drive on public roads you’ll need an instruction permit or a driver’s licence, and the rules depend on your age. Please check what applies to you with the California DMV before you book, and bring your permit or licence to every lesson.',
          maxLength: 320,
          rows: 3,
        },
      ],
    },
    {
      id: 'lessons',
      label: 'Lessons',
      description:
        'The words around your lessons. The lessons themselves — names, descriptions, lengths and prices — are edited in Services. A description can end with “Good for: nervous drivers”, shown as its own line.',
      fields: [
        { type: 'text', id: 'lessons.title', label: 'Heading', help: EMPHASIS, default: 'Lessons & *prices.*', maxLength: 44, required: true },
        {
          type: 'longText',
          id: 'lessons.intro',
          label: 'Introduction',
          default: 'Every lesson is private: you, the instructor and the training car. Each is booked on its own — no packages, no contracts.',
          maxLength: 240,
          rows: 3,
        },
        {
          type: 'text',
          id: 'lessons.footnote',
          label: 'Small print under the lessons',
          default: 'Paid on the day, by card or cash, after the lesson. Nothing is paid online, and there are no deposits.',
          maxLength: 200,
        },
      ],
    },
    {
      id: 'route',
      label: 'The route',
      description: 'How lessons move from the empty lot to busy roads — up to five stops, drawn as a route on a small map.',
      fields: [
        { type: 'text', id: 'route.title', label: 'Heading', help: EMPHASIS, default: 'From the empty lot *to the on-ramp.*', maxLength: 56, required: true },
        {
          type: 'longText',
          id: 'route.intro',
          label: 'Introduction',
          default:
            'Nobody starts on the freeway. We move on when the last place feels easy — a lesson might stay in the lot, or cover three of these stops.',
          maxLength: 260,
          rows: 3,
        },
        {
          type: 'list',
          id: 'route.steps',
          label: 'Stops',
          help: 'Up to five, in order: a short title and a sentence or two. Each lights up its part of the route on the map.',
          itemLabel: 'Stop',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 28, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 220, rows: 3 },
          ],
          default: [
            { title: 'The empty lot', text: 'Seat, mirrors and pedals. Moving off, steering and stopping — with nothing else moving.' },
            { title: 'Quiet streets', text: 'Speed, turns and stop signs on wide residential streets, at times of day when they’re calm.' },
            { title: 'Junctions & lights', text: 'Four-way stops, traffic lights, left turns and lane position — one at a time.' },
            { title: 'Busier roads', text: 'Changing lanes, keeping your space, and reading what other drivers are about to do.' },
            { title: 'The on-ramp', text: 'Merging, matching speed and leaving the freeway again — only when the rest feels easy.' },
          ],
        },
      ],
    },
    {
      id: 'car',
      label: 'In the car',
      description: 'How you teach — a few plain promises about the lesson itself, beside a photograph.',
      fields: [
        { type: 'text', id: 'car.title', label: 'Heading', help: EMPHASIS, default: 'One instructor. One car. *One student.*', maxLength: 56, required: true },
        {
          type: 'list',
          id: 'car.items',
          label: 'Promises',
          help: 'Up to five. Describe how you teach — never promise a result, a pass or a licence.',
          itemLabel: 'Promise',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 48, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 240, rows: 3 },
          ],
          default: [
            { title: 'Told before, not during', text: 'You hear what’s coming — the turn, the lane, the stop — well before we get there. No sudden instructions.' },
            { title: 'The second brake is mine', text: 'The training car has an instructor’s brake on the passenger side, so you are never driving on your own.' },
            { title: 'Calm voice, plain words', text: 'No shouting, no sighing, no jargon. Mistakes are how driving is learned — we just go round again.' },
            { title: 'A note after every lesson', text: 'What went well and what to practise next — for you, or for whoever drives with you between lessons.' },
          ],
        },
        {
          type: 'image',
          id: 'car.photo',
          label: 'Photo (wide)',
          help: `Wide (3:2). ${SAMPLE_HELP}`,
          default: L('car-beside', 'Through the driver’s window: a teenager steers with both hands while an adult in a striped shirt sits beside him, watching the road.'),
          aspectRatio: 3 / 2,
        },
      ],
    },
    {
      id: 'seat',
      label: 'From the passenger seat',
      description: 'Five photographs from lessons, in a strip with short captions.',
      fields: [
        { type: 'text', id: 'seat.title', label: 'Heading', help: EMPHASIS, default: 'From the *passenger seat.*', maxLength: 44, required: true },
        { type: 'image', id: 'seat.photo1', label: 'Photo 1 (tall)', help: SAMPLE_HELP, default: T('seat-window', 'A teenager at the wheel of a dark car and an adult beside him, both looking ahead through the open window.'), aspectRatio: 2 / 3 },
        { type: 'text', id: 'seat.caption1', label: 'Caption 1', default: 'Eyes up, road ahead', maxLength: 48 },
        { type: 'image', id: 'seat.photo2', label: 'Photo 2 (tall)', help: SAMPLE_HELP, default: T('seat-smile', 'A smiling teenager in a grey sweatshirt holds the steering wheel with both hands.'), aspectRatio: 2 / 3 },
        { type: 'text', id: 'seat.caption2', label: 'Caption 2', default: 'Nine and three', maxLength: 48 },
        { type: 'image', id: 'seat.photo3', label: 'Photo 3 (tall)', help: SAMPLE_HELP, default: T('seat-selector', 'The gear selector of an automatic car between two seats, beside a wooden console.'), aspectRatio: 2 / 3 },
        { type: 'text', id: 'seat.caption3', label: 'Caption 3', default: 'D is for drive', maxLength: 48 },
        { type: 'image', id: 'seat.photo4', label: 'Photo 4 (tall)', help: SAMPLE_HELP, default: T('seat-road', 'Seen from behind the passenger seat: a teenager steers and smiles at the road ahead.'), aspectRatio: 2 / 3 },
        { type: 'text', id: 'seat.caption4', label: 'Caption 4', default: 'First right turn, done', maxLength: 48 },
        { type: 'image', id: 'seat.photo5', label: 'Photo 5 (tall)', help: SAMPLE_HELP, default: T('seat-lean', 'An adult leans in at the passenger window to talk to a teenager holding the steering wheel.'), aspectRatio: 2 / 3 },
        { type: 'text', id: 'seat.caption5', label: 'Caption 5', default: 'One last word before we go', maxLength: 48 },
      ],
    },
    {
      id: 'faq',
      label: 'Before you book',
      description: 'Practical answers and policies. Until you edit them they are labelled “Sample policies”.',
      fields: [
        { type: 'text', id: 'faq.title', label: 'Heading', help: EMPHASIS, default: 'Before *you book.*', maxLength: 44, required: true },
        {
          type: 'list',
          id: 'faq.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 12,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 600, rows: 4 },
          ],
          default: [
            {
              question: 'Where do lessons start?',
              answer:
                'Every lesson starts and ends at the meeting point below — a quiet lot where the first minutes happen away from traffic. There are no pickups, so the whole lesson is driving time.',
            },
            {
              question: 'Do I need a permit?',
              answer:
                'To drive on public roads you’ll need an instruction permit or a driver’s licence, and the rules depend on your age. Please check what applies to you with the California DMV before you book. Bring the permit or licence itself to every lesson — and please don’t type its number in the booking form.',
            },
            {
              question: 'The student is under 18. Who books?',
              answer:
                'A parent or guardian books and comes to the first lesson to say hello. The DMV has its own rules for drivers under 18 — check them first, and ask the instructor before you book if you need a lesson to count toward anything. This website doesn’t issue certificates.',
            },
            {
              question: 'Which lesson should I book first?',
              answer:
                'Every new student starts with the first lesson, whatever their experience: it’s where we see how you drive and agree what comes next. After that, book the lesson that fits — each one on its own.',
            },
            {
              question: 'Whose car do I drive?',
              answer:
                'The instructor’s training car: an automatic with an instructor’s brake on the passenger side. You don’t need a car of your own.',
            },
            {
              question: 'What should I bring?',
              answer: 'Your permit or licence, any glasses or contact lenses you drive in, and flat, comfortable shoes. Water on hot days.',
            },
            {
              question: 'How many lessons will I need?',
              answer:
                'It depends on where you start, how often you drive between lessons and how you feel — nobody can honestly promise a number. You decide when to book the next one.',
            },
            {
              question: 'Will this help me pass my road test?',
              answer:
                'Road Test Preparation practises a test-style drive and the maneuvers that need work, with honest feedback. The test itself is the DMV’s — no instructor can promise a result.',
            },
            {
              question: 'What if I need to cancel or move my lesson?',
              answer: 'Please let the instructor know at least 24 hours before, so the time can go to another student. Arriving late may mean a shorter lesson.',
            },
            {
              question: 'What about bad weather?',
              answer: 'Rain is good practice. In storms, heavy smoke or extreme heat the instructor will get in touch to move the time.',
            },
            {
              question: 'How do I pay?',
              answer: 'On the day, after the lesson, by card or cash. Nothing is paid online and there are no deposits or lesson packages.',
            },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The closing booking band and the top of the booking sheet.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Mirror, signal, *pick a time.*', maxLength: 56, required: true },
        {
          type: 'longText',
          id: 'book.intro',
          label: 'Introduction',
          default: 'Choose a lesson and a time. Every request is read by the instructor and confirmed by email, usually within a day.',
          maxLength: 240,
          rows: 3,
        },
        {
          type: 'image',
          id: 'book.photo',
          label: 'Photo (wide)',
          help: `Wide (3:2), shown in the closing booking band. Remove it for text only. ${SAMPLE_HELP}`,
          default: L('book-mirror', 'A young driver’s eyes, narrowed in concentration, in a car’s rear-view mirror against a pale sky.'),
          aspectRatio: 3 / 2,
        },
      ],
    },
    {
      id: 'visit',
      label: 'Meeting point',
      description: 'Hours, address, phone and email come from your Business settings. Add how to find the meeting point.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Every lesson *starts here.*', maxLength: 44, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Finding the meeting point',
          default:
            'Lessons start and end in the rear lot behind the address — turn in from the side street and park in any visitor space. The training car waits at the far end, away from traffic. By appointment only.',
          maxLength: 400,
          rows: 3,
        },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photo (wide)',
          help: `Wide (3:2). The meeting point itself, or the car, reads best. ${SAMPLE_HELP}`,
          default: L('meet-lot', 'A dark sedan on an empty concrete lot under a wide white sky, a young driver at the wheel.'),
          aspectRatio: 3 / 2,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line under the name', default: 'Private driving lessons, one student at a time, in Sacramento.', maxLength: 80 }],
    },
    {
      id: 'seo',
      label: 'Search & sharing',
      description: 'Search engines and link previews show new text after the website is next deployed.',
      fields: [
        {
          type: 'text',
          id: 'seo.title',
          label: 'Page title',
          help: 'Search engines and link previews show new text after the website is next deployed.',
          default: 'Slow Lane Driving Lessons — private driving lessons in Sacramento',
          maxLength: 80,
          required: true,
        },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Page description',
          help: 'One or two sentences for search results. Updated after the next deploy.',
          default:
            'Private driving lessons in East Sacramento: first lessons, nervous drivers, parking practice, road test preparation and refreshers. One instructor, one car, one student. Book online.',
          maxLength: 180,
          rows: 3,
          required: true,
        },
      ],
    },
  ],
});
