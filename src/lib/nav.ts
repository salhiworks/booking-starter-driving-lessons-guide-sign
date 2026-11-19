/** The page's sections, in order — the header, the phone menu and the footer all list these. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#start', label: 'Where to start' },
  { href: '#lessons', label: 'Lessons & prices' },
  { href: '#route', label: 'The route' },
  { href: '#car', label: 'In the car', header: false },
  { href: '#questions', label: 'Before you book', header: false },
  { href: '#visit', label: 'Meeting point' },
];
