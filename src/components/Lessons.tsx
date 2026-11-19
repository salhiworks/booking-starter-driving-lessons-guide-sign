import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { KIND_ARROW, KIND_LABEL, durationSpoken, indexOrder, kindOf, minutesLabel, priceTerms, shortName, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { SectionLabel } from './SectionLabel';
import { SignArrow } from './SignArrow';

interface LessonsProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * Lessons & prices: the heading stands to the left (sticky on wide screens); beside it one plate per
 * engine service, in page order (the first lesson first, the refresher last). Each plate leads with its
 * sign arrow on a small sign, then what kind of lesson it is, the name, what it practises and who it
 * suits, the live length and price, and its own Book. Nothing here is stored: rename a service in the
 * dashboard and the plate follows (an unknown kind goes straight ahead).
 */
export function Lessons({ values, services, business, onRetry, onBook }: LessonsProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section className="lessons section" id="lessons" aria-labelledby="lessons-title">
      <div className="shell lessons__grid">
        <header className="lessons__head">
          <SectionLabel n="02">Lessons & prices</SectionLabel>
          <h2 id="lessons-title" className="section-title" data-reveal="">
            <Emphasis text={values['lessons.title']} />
          </h2>
          {values['lessons.intro'] && <p className="section-intro">{values['lessons.intro']}</p>}
          {values['lessons.footnote'] && services.status === 'ready' && services.data.length > 0 && (
            <p className="lessons__footnote">{values['lessons.footnote']}</p>
          )}
        </header>
        <Plates services={services} locale={locale} onRetry={onRetry} onBook={onBook} />
      </div>
    </section>
  );
}

function Plates({ services, locale, onRetry, onBook }: { services: Resource<Service[]>; locale: string; onRetry: () => void; onBook: StartBooking }) {
  if (services.status === 'loading') {
    return (
      <div className="plates plates--loading" aria-busy="true">
        <p className="sr-only" role="status">
          Loading lessons…
        </p>
        {[0, 1, 2].map((i) => (
          <span className="skeleton skeleton--block plates__skeleton" key={i} aria-hidden="true" />
        ))}
      </div>
    );
  }
  if (services.status === 'error') {
    if (services.error.code === 'NOT_CONFIGURED') {
      return <p className="quiet-state">Lessons and prices will be listed here soon.</p>;
    }
    return (
      <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
        <p>We couldn’t load the lessons just now.</p>
      </Notice>
    );
  }
  if (services.data.length === 0) return <p className="quiet-state">Lessons will be listed here soon — call or email to book in the meantime.</p>;

  return (
    <ol className="plates" role="list">
      {indexOrder(services.data).map((s) => {
        const kind = kindOf(s);
        const { lead, goodFor } = splitDescription(s.description);
        const price = priceTerms(s, locale);
        return (
          <li className={`plate plate--${kind}`} key={s.id} data-reveal="">
            <span className="plate__sign" aria-hidden="true">
              <SignArrow shape={KIND_ARROW[kind]} />
            </span>
            <div className="plate__main">
              <p className="plate__kind">{KIND_LABEL[kind]}</p>
              <h3 className="plate__name">{shortName(s.name)}</h3>
              {lead && <p className="plate__desc">{lead}</p>}
              {goodFor && (
                <p className="plate__good">
                  <span className="plate__good-label">Good for</span> {goodFor}
                </p>
              )}
            </div>
            <dl className="plate__figures">
              <div>
                <dt>Length</dt>
                <dd>
                  <span aria-hidden="true">{minutesLabel(s.durationMinutes)}</span>
                  <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                </dd>
              </div>
              <div>
                <dt>{price.label}</dt>
                <dd className="plate__price">{price.amount}</dd>
              </div>
            </dl>
            <a className={`btn ${kind === 'first' ? 'btn--sign' : 'btn--outline'} plate__book`} href="#book" onClick={bookLink(onBook, s.id)}>
              Book<span className="sr-only"> {s.name}</span>
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
