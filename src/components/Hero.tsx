import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { firstOfKind, indexOrder, kindOf, minutesLabel, priceLabel } from '../lib/services';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SignArrow } from './SignArrow';

/** imagesizes must match the preloads in index.html. */
export const HERO_SIZES = 'min(100vw, 104rem)';
const HERO_SMALL = { key: '/photos/hero-seat-phone-960.webp', media: '(max-width: 759.98px)', sizes: '100vw' };

interface HeroProps {
  values: SiteValues;
  ownerFields: string[];
  services: Resource<Service[]>;
  business: Business | null;
  opening: OpeningInfo;
  onBook: StartBooking;
}

/**
 * The first screen, on concrete. The headline in Overpass (the open-source heir of the US road-sign
 * lettering), very large, beside the introduction and the main action; under it a wide photograph seen
 * from the back seat, filling whatever height the screen has left. Hung over the photo's top edge, like
 * a sign on a gantry: a guide sign in the sign colour with a "Start here" tab and the live facts — the
 * first lesson's length and price, and the price lessons start from — all from the engine.
 * Phones: headline and action first, then the photo, then the sign.
 */
export function Hero({ values, ownerFields, services, business, opening, onBook }: HeroProps) {
  const photo = values['hero.photo'];
  const own = ownerFields.includes('hero.photo');
  const kicker = values['hero.kicker'].trim();
  const place = values['hero.place'].trim();
  const secondary = values['hero.secondary'].trim();
  return (
    <section className={`hero${photo ? '' : ' hero--no-photo'}`} id="top" aria-labelledby="hero-title">
      <div className="shell hero__top">
        <p className="hero__kicker">
          {kicker && <span className="hero__kicker-what">{kicker}</span>}
          {place && <span>{place}</span>}
          {opening.status && (
            <span className="hero__open" data-open={opening.status.open}>
              <span className="hero__open-dot" aria-hidden="true" />
              {opening.status.text}
            </span>
          )}
        </p>
        <h1 id="hero-title" className="hero__title">
          <Emphasis text={values['hero.title']} />
        </h1>
        <div className="hero__side">
          {values['hero.lede'] && <p className="hero__lede">{values['hero.lede']}</p>}
          <div className="hero__actions">
            <a className="btn btn--sign btn--large" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </a>
            {secondary && (
              <a className="text-link" href="#start">
                {secondary}
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="shell hero__stage">
        {photo && (
          <figure className="hero__figure">
            <Photo image={photo} sizes={HERO_SIZES} priority className="frame--hero" small={own ? undefined : HERO_SMALL} />
            {!own && <figcaption className="photo-label">Sample photo</figcaption>}
          </figure>
        )}
        <Gantry tab={values['hero.signTab'].trim()} services={services} business={business} onBook={onBook} />
      </div>
    </section>
  );
}

/**
 * The guide sign: the first lesson (length · price) and the price the other lessons start from, live
 * from the engine, each only if offered. The whole sign is one link to the first lesson's booking.
 */
function Gantry({ tab, services, business, onBook }: { tab: string; services: Resource<Service[]>; business: Business | null; onBook: StartBooking }) {
  if (services.status !== 'ready' || services.data.length === 0) {
    return services.status === 'loading' ? <div className="gantry gantry--loading" aria-hidden="true" /> : null;
  }
  const locale = business?.locale ?? 'en-US';
  const list = services.data;
  const first = firstOfKind(list, 'first');
  const others = indexOrder(list)
    .filter((s) => kindOf(s) !== 'first' && s.priceCents !== null && s.priceCents > 0)
    .sort((a, b) => (a.priceCents ?? 0) - (b.priceCents ?? 0));
  const rows: { arrow: 'ahead' | 'bear'; term: string; value: string; detail?: string }[] = [];
  if (first) rows.push({ arrow: 'ahead', term: 'First lesson', value: priceLabel(first, locale), detail: minutesLabel(first.durationMinutes) });
  if (others[0]) {
    rows.push({
      arrow: 'bear',
      term: others.length > 1 ? 'Lessons from' : shortLabel(others[0].name),
      value: priceLabel(others[0], locale).replace(/^from /, ''),
      detail: minutesLabel(others[0].durationMinutes),
    });
  }
  if (rows.length === 0) return null;
  return (
    <div className="gantry" data-reveal="">
      <span className="gantry__hanger gantry__hanger--a" aria-hidden="true" />
      <span className="gantry__hanger gantry__hanger--b" aria-hidden="true" />
      {tab && (
        <p className="gantry__tab" aria-hidden="true">
          {tab}
        </p>
      )}
      <div className="gantry__panel">
        <dl className="gantry__rows">
          {rows.map((r) => (
            <div className="gantry__row" key={r.term}>
              <SignArrow shape={r.arrow} className="gantry__arrow" />
              <dt>{r.term}</dt>
              <dd>
                <span className="gantry__value">{r.value}</span>
                {r.detail && <span className="gantry__detail">{r.detail}</span>}
              </dd>
            </div>
          ))}
        </dl>
        {first && (
          <a className="gantry__book" href="#book" onClick={bookLink(onBook, first.id)}>
            Book the first lesson<span className="sr-only">: {first.name}</span>
            <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </div>
  );
}

const shortLabel = (name: string) => (name.length > 22 ? `${name.slice(0, 21)}…` : name);
