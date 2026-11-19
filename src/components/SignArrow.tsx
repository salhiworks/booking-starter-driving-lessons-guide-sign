import type { ArrowShape } from '../lib/services';

/**
 * A road-sign arrow: a thick shaft with a broad head, drawn the way arrows are drawn on guide signs.
 * Decorative (aria-hidden) — the words beside it always say what it means.
 *   ahead · straight on (the first lesson)      bear · a gentle bend (a beginner)
 *   curve · a long, easy curve (confidence)     reverse · back into a bay (parking)
 *   exit · off to the side (the road test)      return · a turn back (the refresher)
 */
const SHAPES: Record<ArrowShape, { d: string; x: number; y: number; angle: number }> = {
  ahead: { d: 'M24 44 V17', x: 24, y: 15, angle: 0 },
  bear: { d: 'M17 44 V31 Q17 25 22 21 L29 16', x: 31.5, y: 14, angle: 50 },
  curve: { d: 'M13 44 C13 28 34 32 34 17', x: 34, y: 15, angle: 0 },
  reverse: { d: 'M14 6 V25 Q14 33 22 33 H31', x: 33, y: 33, angle: 90 },
  exit: { d: 'M14 42 L30 21', x: 31.5, y: 19, angle: 37 },
  return: { d: 'M33 44 V22 Q33 11 23.5 11 Q14 11 14 22 V27', x: 14, y: 29, angle: 180 },
};

export function SignArrow({ shape, className }: { shape: ArrowShape; className?: string }) {
  const s = SHAPES[shape];
  return (
    <svg className={`sign-arrow ${className ?? ''}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d={s.d} fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" />
      <path d="M0 -12 L12.5 3 L-12.5 3 Z" fill="currentColor" transform={`translate(${s.x} ${s.y}) rotate(${s.angle})`} />
    </svg>
  );
}
