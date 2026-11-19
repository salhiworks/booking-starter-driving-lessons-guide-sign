import { formatMoney } from '@profitstudio/booking-engine';
import type { Service } from '@profitstudio/booking-engine';

/**
 * The instructor's lessons. The engine (2.0.0-beta.3) has no service categories and no per-service
 * metadata, and a service's id is a database UUID this site cannot know when it is built — so
 * everything is read from the service's own engine data:
 *
 *   1. its KIND (first · beginner · confidence · parking · test · refresher), from its NAME, else its
 *      description, else "other" — it orders the list (the first lesson first, the refresher last),
 *      gives each lesson its sign arrow, and links the "Where are you starting from?" answers;
 *   2. who it is GOOD FOR: the part after "Good for:" in the description;
 *   3. its LENGTH: the time behind the wheel; its PRICE: one lesson, paid on the day, never online.
 *
 * The site never invents a lesson: an owner who renames, removes or adds services sees exactly the
 * engine's list. Stable categories need an engine version — see docs/ENGINE-PROPOSAL-driving-lessons.md
 * in the Niche Pack workspace.
 */
export type SessionKind = 'first' | 'beginner' | 'confidence' | 'parking' | 'test' | 'refresher' | 'other';

/** Checked in this order: "Refresher Driving Lesson" is a refresher before "driving lesson" means a beginner. */
const KINDS: { id: Exclude<SessionKind, 'other'>; test: RegExp }[] = [
  { id: 'refresher', test: /\b(refresh\w*|returning|back behind|back on the road|rusty|out of practi[cs]e)\b/i },
  { id: 'test', test: /\b(road[- ]?tests?|tests?|exams?|mock|pre[- ]?test)\b/i },
  { id: 'parking', test: /\b(park\w*|maneuv\w*|manoeuv\w*|revers\w*|three[- ]point|backing)\b/i },
  { id: 'confidence', test: /\b(confiden\w*|nervous|anxi\w*|calm\w*|fear\w*)\b/i },
  { id: 'first', test: /\b(first|initial|intro\w*|starter|getting started|assessment|trial)\b/i },
  { id: 'beginner', test: /\b(beginners?|learners?|basics?|standard|practi[cs]e|driving lessons?)\b/i },
];

/**
 * Each kind's sign arrow — drawn like the arrows on a road sign (SignArrow.tsx): straight on for the
 * first lesson, a gentle bend for a beginner, a long easy curve for confidence, a reverse arrow into a
 * bay for parking, an exit for the road test, a turn back for the refresher.
 */
export type ArrowShape = 'ahead' | 'bear' | 'curve' | 'reverse' | 'exit' | 'return';
export const KIND_ARROW: Record<SessionKind, ArrowShape> = {
  first: 'ahead',
  beginner: 'bear',
  confidence: 'curve',
  parking: 'reverse',
  test: 'exit',
  refresher: 'return',
  other: 'ahead',
};

export const KIND_LABEL: Record<SessionKind, string> = {
  first: 'Start here',
  beginner: 'Learning',
  confidence: 'At your pace',
  parking: 'Maneuvers',
  test: 'Test coming up',
  refresher: 'Back again',
  other: 'Lesson',
};

const norm = (s: string | null | undefined) => (s ?? '').trim().replace(/\s+/g, ' ');

function kindFromText(text: string): SessionKind | null {
  for (const k of KINDS) if (k.test.test(text)) return k.id;
  return null;
}

/** "Recall & Focus" → recall; "Initial Training Consultation" → first; "Agility Taster" → other. */
export function kindOf(service: Pick<Service, 'name' | 'description'>): SessionKind {
  return kindFromText(service.name) ?? kindFromText(lead(service.description)) ?? 'other';
}

const ORDER: SessionKind[] = ['first', 'beginner', 'confidence', 'parking', 'test', 'other', 'refresher'];

/**
 * The name the page sets large: without the words every lesson shares
 * ("Beginner Driving Lesson" → "Beginner Lesson"; "Driving Confidence Session" → "Confidence Session").
 * The full name stays in the booking sheet, the summary and every email.
 */
export function shortName(name: string): string {
  const stripped = norm(name.replace(/\b(private|driving)\b/gi, ' ').replace(/\s*[—–\-·:|/(),&]+\s*$/g, ''));
  return stripped || norm(name);
}

/** For the booking sheet: the first lesson apart, then the lessons, then the refresher. */
export interface Kind {
  id: 'start' | 'sessions' | 'next';
  label: string;
  services: Service[];
}

export function kinds(services: readonly Service[]): Kind[] {
  const start = services.filter((s) => kindOf(s) === 'first');
  const next = services.filter((s) => kindOf(s) === 'refresher');
  const rest = services.filter((s) => {
    const k = kindOf(s);
    return k !== 'first' && k !== 'refresher';
  });
  const groups: Kind[] = [];
  if (start.length) groups.push({ id: 'start', label: 'New here? Start with', services: start });
  if (rest.length) groups.push({ id: 'sessions', label: 'Lessons', services: rest });
  if (next.length) groups.push({ id: 'next', label: 'Already licensed', services: next });
  return groups;
}

/** The services in page order: the first lesson, the others in the owner's order, the refresher last. */
export function indexOrder(services: readonly Service[]): Service[] {
  const rank = (s: Service) => {
    const k = kindOf(s);
    return k === 'first' ? 0 : k === 'refresher' ? 2 : 1;
  };
  return services.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).map((x) => x.s);
}

/** The first service of a kind, in page order. */
export function firstOfKind(services: readonly Service[], kind: SessionKind): Service | null {
  return indexOrder(services).find((s) => kindOf(s) === kind) ?? null;
}

/** Lower-case words, accents and punctuation dropped: "Parking & Maneuvering" → "parking maneuvering". */
const words = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/**
 * The lesson an answer points at, from the owner's words ("Parking & Maneuvering Practice", or just "Parking"):
 *   1. a service with exactly that name; 2. a service whose name contains those words, from the start
 *   of a word; 3. the first service of the kind those words name. Null when nothing matches — the
 *   answer then shows no Book button.
 */
export function serviceFor(services: readonly Service[], sessionWords: string): Service | null {
  const want = words(sessionWords);
  if (!want) return null;
  const list = indexOrder(services);
  const exact = list.find((s) => words(s.name) === want);
  if (exact) return exact;
  const startOfWord = new RegExp(`(^| )${want.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`);
  const partial = list.find((s) => startOfWord.test(words(s.name)));
  if (partial) return partial;
  const kind = kindFromText(sessionWords);
  return kind ? firstOfKind(list, kind) : null;
}

export interface Described {
  lead: string;
  /** "Learners with a permit…" — the part after "Good for:", or null. */
  goodFor: string | null;
}

const GOOD_FOR = /(?:^|[\s.])(?:good for|best for|ideal for)\s*:\s*/i;

function lead(description: string | null | undefined): string {
  return splitDescription(description).lead;
}

/** "…on a real street. Good for: nervous drivers" → { lead: "…on a real street.", goodFor: "Nervous drivers" }. */
export function splitDescription(description: string | null | undefined): Described {
  const text = (description ?? '').trim();
  const m = GOOD_FOR.exec(text);
  if (!m) return { lead: text, goodFor: null };
  const raw = text.slice(m.index + m[0].length).trim().replace(/\.$/, '');
  return {
    lead: text.slice(0, m.index + (m[0].startsWith('.') ? 1 : 0)).trim(),
    goodFor: raw ? raw[0].toUpperCase() + raw.slice(1) : null,
  };
}

/** Kept for the shared booking flow: every lesson starts at the meeting point, so there is no format to show. */
export function formatOf(_service: Pick<Service, 'description'>): { kind: 'studio'; label: string } | null {
  return null;
}

/** The booking sheet shows the lesson's full name. */
export function splitName(name: string): { base: string; size: string | null } {
  return { base: name, size: null };
}

export type Role = SessionKind;
export function roleOf(service: Pick<Service, 'name'>): Role {
  return kindOf({ name: service.name, description: null });
}

/** "45 min", "1 h 30 min", "2 h" — the lesson's length, straight from the engine. */
export function durationLabel(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** "45 min", "60 min", "90 min", then "2 h". */
export function minutesLabel(minutes: number): string {
  return minutes <= 90 ? `${minutes} min` : durationLabel(minutes);
}

/** The same, for screen readers. */
export function durationSpoken(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${minutes} minutes`;
  const hours = `${h} hour${h > 1 ? 's' : ''}`;
  return m ? `${hours} ${m} minutes` : hours;
}

/** What the booking's LENGTH means: the time behind the wheel. */
export interface TimeTerms {
  role: Role;
  label: string;
  note: string | null;
}

export function timeTerms(service: Pick<Service, 'name' | 'description'>): TimeTerms {
  const role = kindOf(service);
  if (role === 'first') return { role, label: 'Length', note: 'Where every new student starts' };
  return { role, label: 'Length', note: null };
}

type PriceInput = Pick<Service, 'priceCents' | 'priceFrom' | 'currency' | 'name' | 'description'>;

/** Whole dollars print without ".00" — "$85", not "$85.00". */
const money = (cents: number, currency: string, locale: string) => formatMoney(cents, currency, locale).replace(/([.,])00(?!\d)/, '');

/**
 * What the engine's price MEANS on this site:
 *   free    → no charge
 *   from    → a starting price; the instructor confirms it before the lesson
 *   fixed   → the price of this one lesson, paid on the day — not online
 *   request → no price shown: ask the instructor
 */
export interface PriceTerms {
  kind: 'free' | 'from' | 'fixed' | 'request';
  label: string;
  amount: string;
  note: string | null;
}

export function priceTerms(service: PriceInput, locale: string): PriceTerms {
  if (service.priceCents === null) return { kind: 'request', label: 'Price', amount: 'Ask the instructor', note: null };
  if (service.priceCents === 0) return { kind: 'free', label: 'Price', amount: 'Free', note: 'No charge' };
  const amount = money(service.priceCents, service.currency, locale);
  if (service.priceFrom) return { kind: 'from', label: 'From', amount, note: 'Confirmed with you before the lesson' };
  return { kind: 'fixed', label: 'Per lesson', amount, note: null };
}

/** One line: "$85", "from $85", "Free", "Ask the instructor". */
export function priceLabel(service: PriceInput, locale: string): string {
  const t = priceTerms(service, locale);
  if (t.kind === 'from') return `from ${t.amount}`;
  return t.amount;
}

/** The lowest priced service in a list (for "Lessons from $85"), or null. */
export function cheapest(services: readonly Service[]): Service | null {
  const priced = services.filter((s) => s.priceCents !== null && s.priceCents > 0);
  priced.sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0));
  return priced[0] ?? null;
}

/** The order the page lists kinds in (the first lesson first, the refresher last). */
export const KIND_ORDER = ORDER;
