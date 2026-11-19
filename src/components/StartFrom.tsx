import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { START_SAMPLE_PHOTOS } from '../content/samplePhotos';
import type { Resource } from '../lib/resource';
import { KIND_ARROW, durationSpoken, kindOf, minutesLabel, priceLabel, serviceFor, shortName } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SectionLabel } from './SectionLabel';
import { SignArrow } from './SignArrow';

interface StartFromProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/**
 * "Where are you starting from?" — planned like a route. The visitor picks the answer that sounds like
 * them (a tab list: arrow keys, Home, End) and the route card shows FROM (their words), three stops on
 * the way (what the lesson practises) and the destination: the lesson it points at with its LIVE length
 * and price from the engine (`serviceFor`: the owner names the lesson in the answer). Book opens that
 * lesson with "Starting from: I've never driven" written into the booking note (never over what the
 * student typed). An answer whose lesson isn't offered shows no Book button — never a stored price or id.
 * Below: a plain word about permits (the DMV decides, not this site).
 */
export function StartFrom({ values, services, business, onBook }: StartFromProps) {
  const items = values['start.items'];
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();
  if (items.length === 0) return null;
  const index = Math.min(active, items.length - 1);
  const item = items[index];
  const list = services.status === 'ready' ? services.data : [];
  const service = serviceFor(list, item.lesson);
  const locale = business?.locale ?? 'en-US';
  const via = item.via
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 4);
  const photo = item.photo ?? START_SAMPLE_PHOTOS[index] ?? null;
  const samplePhoto = !item.photo;

  // A tap on a phone: the answers stack above the route, so bring the route into view.
  const choose = (i: number) => {
    setActive(i);
    if (!window.matchMedia('(max-width: 899.98px)').matches) return;
    requestAnimationFrame(() => {
      const el = panel.current;
      if (!el || el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
    });
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = items.length - 1;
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
    const next = moves[e.key];
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="start section" id="start" aria-labelledby="start-title">
      <div className="shell">
        <SectionLabel n="01">Where to start</SectionLabel>
        <header className="start__head">
          <h2 id="start-title" className="section-title" data-reveal="">
            <Emphasis text={values['start.title']} />
          </h2>
          {values['start.intro'] && <p className="section-intro">{values['start.intro']}</p>}
        </header>

        <div className="planner">
          <div className="planner__answers" role="tablist" aria-label="Where are you starting from?" aria-orientation="vertical">
            {items.map((it, i) => (
              <button
                key={`${i}-${it.from}`}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === index}
                aria-controls={`${id}-panel`}
                tabIndex={i === index ? 0 : -1}
                className="origin"
                onClick={() => choose(i)}
                onKeyDown={onKey}
              >
                <span className="origin__pin" aria-hidden="true" />
                <span className="origin__text">{it.from}</span>
              </button>
            ))}
          </div>

          <div className="planner__card" ref={panel} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`} key={index}>
            <ol className="trip" role="list">
              <li className="trip__stop trip__stop--from">
                <span className="trip__mark" aria-hidden="true" />
                <span className="trip__label">From</span>
                <span className="trip__from">“{item.from}”</span>
                {item.text && <span className="trip__text">{item.text}</span>}
              </li>
              {via.map((v) => (
                <li className="trip__stop trip__stop--via" key={v}>
                  <span className="trip__mark" aria-hidden="true" />
                  <span className="trip__label">Via</span>
                  <span className="trip__via">{v}</span>
                </li>
              ))}
              <Destination service={service} loading={services.status === 'loading'} locale={locale} answer={item.from} onBook={onBook} />
            </ol>
            {photo && (
              <figure className="planner__photo">
                <Photo image={photo} sizes="(min-width: 1200px) 22vw, (min-width: 900px) 30vw, 88vw" />
                {samplePhoto && <figcaption className="photo-label">Sample photo</figcaption>}
              </figure>
            )}
          </div>
        </div>

        {values['start.care'] && (
          <p className="start__care">
            <span className="start__care-mark" aria-hidden="true">
              i
            </span>
            <span className="prewrap">{values['start.care']}</span>
          </p>
        )}
      </div>
    </section>
  );
}

function Destination({
  service,
  loading,
  locale,
  answer,
  onBook,
}: {
  service: Service | null;
  loading: boolean;
  locale: string;
  answer: string;
  onBook: StartBooking;
}) {
  if (loading) {
    return (
      <li className="trip__stop trip__stop--to" aria-hidden="true">
        <span className="skeleton skeleton--row" />
      </li>
    );
  }
  if (!service) return null;
  return (
    <li className="trip__stop trip__stop--to">
      <span className="trip__mark" aria-hidden="true">
        <SignArrow shape={KIND_ARROW[kindOf(service)]} />
      </span>
      <span className="trip__label">To</span>
      <span className="trip__dest">{shortName(service.name)}</span>
      <span className="trip__meta">
        <span>
          <span aria-hidden="true">{minutesLabel(service.durationMinutes)}</span>
          <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
        </span>
        <span className="trip__price">{priceLabel(service, locale)}</span>
      </span>
      <a className="btn btn--sign trip__book" href="#book" onClick={bookLink(onBook, service.id, `Starting from: ${answer}`)}>
        Book this lesson<span className="sr-only">: {service.name}</span>
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      </a>
    </li>
  );
}
