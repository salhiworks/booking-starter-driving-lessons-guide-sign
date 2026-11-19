import type { Preset } from '@profitstudio/booking-engine';

/**
 * Slow Lane Driving Lessons' own preset (INTEGRATION.md §5): the sample lessons, hours and policies
 * preview mode shows, and the starter set the dashboard offers an owner who has no services yet
 * (<BookingAdmin presets>). Prices are in US dollars, in cents.
 *
 * WHAT A BOOKING IS HERE. One booking = ONE private driving lesson: a reserved block of the instructor's
 * time with ONE student, in the instructor's ONE training car, on the business's one calendar, starting
 * and ending at the meeting point. Its length is the time behind the wheel; the buffer after it is the
 * drive back to the meeting point and the lesson notes. There are no packages, no lesson blocks and no
 * pickups: every lesson is booked on its own. The instructor reviews and confirms every request
 * (`autoConfirm: false`) — among other things, to check the student can legally drive with them.
 *
 * WHAT A PRICE IS HERE. The engine has one price per service: the price of that one lesson, paid on the
 * day — never online, no deposits, no lesson packs (they need an engine with payments).
 *
 * Honest teaching: a description says what a lesson PRACTISES, never what a student WILL achieve — no
 * "pass first time", no pass rates, no guaranteed licence, no legal advice about permits (the DMV
 * decides). A description may end with "Good for: …" — who it usually suits, in plain terms. The website
 * shows it as its own line.
 *
 * The website reads each lesson's KIND (first · beginner · confidence · parking · test · refresher) from
 * its name (src/lib/services.ts) — to put the first lesson first, to give each lesson its sign arrow, and
 * to link the "Where are you starting from?" answers to a lesson.
 */
export const sitePreset = {
  id: 'driving-lessons',
  label: 'Private Driving Lessons',
  terminology: { customer: 'student', customers: 'students', booking: 'lesson', bookings: 'lessons' },
  previewBusiness: {
    name: 'Sample Driving Lessons',
    currency: 'USD',
    locale: 'en-US',
    contact: {
      email: 'hello@example.com',
      phone: '+1 916-555-0100',
      address: '100 Example Street, Sacramento, CA',
    },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 42,
    autoConfirm: false,
    requirePhone: true,
    pendingHoldMinutes: 1440,
    verificationWindowMinutes: 15,
  },
  // One instructor, one car: daytime lessons Monday to Friday, a late Wednesday for after school and
  // work, a Saturday morning when the streets are quiet; closed Sunday.
  workingHours: [
    { weekday: 1, start: '09:00', end: '17:00' },
    { weekday: 2, start: '09:00', end: '17:00' },
    { weekday: 3, start: '12:00', end: '20:00' },
    { weekday: 4, start: '09:00', end: '17:00' },
    { weekday: 5, start: '09:00', end: '15:00' },
    { weekday: 6, start: '08:00', end: '14:00' },
  ],
  services: [
    {
      name: 'First Driving Lesson',
      description:
        'Where every new student starts. We begin in a quiet, empty lot: the seat, the mirrors, the pedals and the wheel, then moving off, steering and stopping smoothly — and a few quiet streets if you are ready. You leave knowing which lesson to book next. Good for: anyone who has never driven, and every new student',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 13000,
      priceFrom: false,
    },
    {
      name: 'Beginner Driving Lesson',
      description:
        'Steady practice on quiet streets, then a little busier: speed, turns, stop signs, lane position and what to look for at every junction. Good for: learners with a permit who have driven a few times',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 8500,
      priceFrom: false,
    },
    {
      name: 'Driving Confidence Session',
      description:
        'A slower lesson for anyone driving makes nervous. You choose the roads, we stop whenever you want to, and every step is talked through before we get there. Good for: anxious learners and licensed drivers who avoid busy roads',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 12500,
      priceFrom: false,
    },
    {
      name: 'Parking & Maneuvering Practice',
      description:
        'Parallel parking, reversing into a space, three-point turns and backing in a straight line — practised slowly in the lot first, then on a real street. Good for: learners and drivers who would rather not park',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 9000,
      priceFrom: false,
    },
    {
      name: 'Road Test Preparation',
      description:
        'A test-style drive on busier roads with honest feedback afterwards, then time on the maneuvers and habits that need it. Not a test and not an official assessment. Good for: learners with a road test coming up',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 13500,
      priceFrom: false,
    },
    {
      name: 'Refresher Driving Lesson',
      description:
        'Back behind the wheel after a break — we start wherever feels comfortable and build back up to the roads you need to drive. Good for: licensed drivers out of practice',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 9500,
      priceFrom: false,
    },
  ],
} satisfies Preset;
