import type { SiteImage } from '@profitstudio/booking-engine';

/**
 * Sample photos for list items (the engine's content lists cannot carry an image default): an answer
 * whose photo field is empty shows the sample photo in its place, labelled "Sample photo".
 * Keys are photo-variant keys (src/content/photoVariants.ts). Sources: see PHOTOS.md.
 */
const S = (name: string, alt: string): SiteImage => ({ src: `/photos/${name}-800.webp`, alt, width: 800, height: 800 });

/** "Where are you starting from?" — by position. */
export const START_SAMPLE_PHOTOS: readonly SiteImage[] = [
  S('start-first', 'Seen from the back seat: an adult in the passenger seat hands a set of car keys to the teenager at the wheel.'),
  S('start-beginner', 'A hand in a grey sleeve grips the top of a steering wheel in front of a wood-trimmed dashboard.'),
  S('start-nerves', 'An adult in the passenger seat smiles at the teenager at the wheel, who smiles back.'),
  S('start-parking', 'A teenager’s face in a car’s side mirror, looking back calmly.'),
  S('start-test', 'A teenager at the wheel frowns in concentration at the road ahead.'),
  S('start-refresher', 'Seen from the back seat: an adult in a striped shirt sits in the car and looks down at the controls.'),
];
