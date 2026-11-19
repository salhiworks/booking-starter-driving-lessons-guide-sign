import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { SectionLabel } from './SectionLabel';

/*
 * The map: a small, made-up neighbourhood seen from above (decorative — the stops are described in
 * words beside it). Streets are the gaps between blocks; the boulevard and the freeway are wider. The
 * route runs from the lot (P) through quiet streets, a four-way stop and a traffic light, along the
 * boulevard and up the on-ramp. Five segments, one per stop.
 */
const COLS = [0, 80, 200, 320, 440, 560, 640];
const ROWS = [86, 180, 280, 380, 480, 520];
const PARK = { c: 4, r: 2 };
const LOT = { c: 1, r: 3 };
const SEGMENTS = [
  'M104 452 H170 V404',
  'M170 404 V392 Q170 380 182 380 H200 V280 H320',
  'M320 280 V180',
  'M320 180 H556',
  'M556 180 C596 180 604 152 604 120 C604 86 612 66 640 62',
];
const STOPS: [number, number][] = [
  [170, 404],
  [320, 280],
  [320, 180],
  [556, 180],
  [604, 112],
];

export function Route({ values }: { values: SiteValues }) {
  const steps = values['route.steps'].slice(0, 5);
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  if (steps.length === 0) return null;
  const index = Math.min(active, steps.length - 1);
  const step = steps[index];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = steps.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    setActive(moves[e.key]);
    tabs.current[moves[e.key]]?.focus();
  };

  return (
    <section className="route section on-night" id="route" aria-labelledby="route-title">
      <div className="shell">
        <SectionLabel n="03" tone="night">
          The route
        </SectionLabel>
        <div className="route__grid">
          <div className="route__copy">
            <h2 id="route-title" className="section-title" data-reveal="">
              <Emphasis text={values['route.title']} />
            </h2>
            {values['route.intro'] && <p className="section-intro">{values['route.intro']}</p>}
            <div className="route__stops" role="tablist" aria-label="Stops on the route" aria-orientation="vertical">
              {steps.map((s, i) => (
                <button
                  key={`${i}-${s.title}`}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${i}`}
                  aria-selected={i === index}
                  aria-controls={`${id}-panel`}
                  tabIndex={i === index ? 0 : -1}
                  className={`stop${i < index ? ' stop--passed' : ''}`}
                  onClick={() => setActive(i)}
                  onKeyDown={onKey}
                >
                  <span className="stop__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="stop__title">{s.title}</span>
                </button>
              ))}
            </div>
            <div className="route__panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`} key={index}>
              <p className="route__count">
                Stop {index + 1} of {steps.length}
              </p>
              <h3 className="route__title">{step.title}</h3>
              {step.text && <p className="route__text">{step.text}</p>}
            </div>
          </div>
          <figure className="route__map" data-reveal="">
            <RouteMap count={steps.length} active={index} onPick={setActive} />
          </figure>
        </div>
      </div>
    </section>
  );
}

function RouteMap({ count, active, onPick }: { count: number; active: number; onPick: (i: number) => void }) {
  const blocks: { x: number; y: number; w: number; h: number; kind: 'block' | 'park' | 'lot' }[] = [];
  for (let r = 0; r < ROWS.length - 1; r++) {
    for (let c = 0; c < COLS.length - 1; c++) {
      const top = ROWS[r] + (r === 0 ? 0 : ROWS[r] === 180 ? 17 : 10);
      const bottom = ROWS[r + 1] - (ROWS[r + 1] === 180 ? 17 : 10);
      const left = COLS[c] + (c === 0 ? 0 : 10);
      const right = COLS[c + 1] - (c === COLS.length - 2 ? 0 : 10);
      const kind = c === PARK.c && r === PARK.r ? 'park' : c === LOT.c && r === LOT.r ? 'lot' : 'block';
      blocks.push({ x: left, y: top, w: right - left, h: bottom - top, kind });
    }
  }
  const lot = blocks.find((b) => b.kind === 'lot')!;
  const park = blocks.find((b) => b.kind === 'park')!;
  // Texture: houses along the residential blocks, larger buildings along the boulevard, trees in the park.
  const houses: { x: number; y: number; w: number; h: number }[] = [];
  for (const b of blocks) {
    if (b.kind !== 'block' || b.w < 40) continue;
    if (b.y < 180) {
      houses.push({ x: b.x + 8, y: b.y + b.h - 34, w: b.w - 16, h: 26 });
      continue;
    }
    const n = Math.max(1, Math.floor((b.w - 10) / 22));
    const step = (b.w - 10) / n;
    for (let i = 0; i < n; i++) {
      houses.push({ x: b.x + 5 + i * step + 3, y: b.y + 6, w: step - 6, h: 12 });
      if (b.h > 50) houses.push({ x: b.x + 5 + i * step + 3, y: b.y + b.h - 18, w: step - 6, h: 12 });
    }
  }
  const trees: [number, number][] = [];
  for (let ty = park.y + 30; ty < park.y + park.h - 8; ty += 18) {
    for (let tx = park.x + 14; tx < park.x + park.w - 8; tx += 20) trees.push([tx + ((ty / 18) % 2) * 6, ty]);
  }
  return (
    <svg className="map" viewBox="0 0 640 520" role="img" aria-label="A small map of the route: from a parking lot, through quiet streets, a four-way stop and a traffic light, along a boulevard and up the on-ramp to the freeway.">
      <rect className="map__street" width="640" height="520" />
      {/* The freeway across the top, with its lane lines. */}
      <rect className="map__freeway" x="0" y="34" width="640" height="52" />
      <line className="map__lane" x1="0" y1="60" x2="640" y2="60" />
      <text className="map__name" x="16" y="26">
        Freeway
      </text>
      {blocks.map((b, i) => (
        <rect key={i} className={`map__block map__block--${b.kind}`} x={b.x} y={b.y} width={b.w} height={b.h} rx="6" />
      ))}
      {houses.map((h, i) => (
        <rect key={`h${i}`} className="map__house" x={h.x} y={h.y} width={h.w} height={h.h} rx="2" />
      ))}
      {trees.map(([x, y], i) => (
        <circle key={`t${i}`} className="map__tree" cx={x} cy={y} r="5" />
      ))}
      {/* The lot's parking stalls. */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} className="map__stall" x1={lot.x + 12 + i * 15} y1={lot.y + 8} x2={lot.x + 12 + i * 15} y2={lot.y + 30} />
      ))}
      <line className="map__center" x1="0" y1="180" x2="640" y2="180" />
      <text className="map__name" x="16" y="172">
        Boulevard
      </text>
      <text className="map__name map__name--park" x={park.x + 10} y={park.y + 18}>
        Park
      </text>
      {/* A stop sign at the four-way stop, a traffic light on the boulevard. */}
      <path className="map__stop-sign" d="M334 290 l4 -4 h6 l4 4 v6 l-4 4 h-6 l-4 -4 z" />
      <g className="map__light" transform="translate(332 192)">
        <rect width="10" height="24" rx="3" />
        <circle cx="5" cy="5" r="2.4" />
        <circle cx="5" cy="12" r="2.4" />
        <circle cx="5" cy="19" r="2.4" />
      </g>

      {SEGMENTS.slice(0, count).map((d, i) => (
        <g key={i} className={`map__seg${i <= active ? ' is-lit' : ''}`}>
          <path className="map__seg-base" d={d} />
          <path className="map__seg-lit" d={d} pathLength={1} />
        </g>
      ))}
      <g className="map__start" transform="translate(104 452)">
        <rect x="-13" y="-13" width="26" height="26" rx="5" />
        <text x="0" y="6">
          P
        </text>
      </g>
      {STOPS.slice(0, count).map(([x, y], i) => (
        <g
          key={i}
          className={`map__pin${i === active ? ' is-active' : i < active ? ' is-passed' : ''}`}
          transform={`translate(${x} ${y})`}
          onClick={() => onPick(i)}
          aria-hidden="true"
        >
          <circle r="15" />
          <text y="5">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}
