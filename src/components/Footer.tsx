import type { CSSProperties } from 'react';
import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { telHref } from '../lib/contact';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { NAV } from '../lib/nav';

const YEAR = new Date().getFullYear();

export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const contact = business?.contact;
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          {values['footer.tagline'] && <p className="site-footer__tagline">{values['footer.tagline']}</p>}
          <a className="btn btn--sign" href="#book" onClick={bookLink(onBook)}>
            {values['hero.cta']}
            <span className="btn__arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
        <nav className="site-footer__col" aria-label="Footer">
          <p className="site-footer__label">On this page</p>
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {contact && (contact.address || contact.phone || contact.email) && (
          <div className="site-footer__col">
            <p className="site-footer__label">Contact</p>
            <address className="site-footer__contact">
              {contact.address && <span className="prewrap">{contact.address}</span>}
              {contact.phone && <a href={telHref(contact.phone)}>{contact.phone}</a>}
              {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
            </address>
          </div>
        )}
      </div>
      {/* The name painted on the road, the way words are painted on asphalt — letters drawn tall so they
          read from a driver's seat — between a dashed lane line and a stop line. Decorative: the name is
          also in the header and the © line. */}
      <div className="site-footer__mark" aria-hidden="true" data-reveal="">
        <span className="site-footer__dashes" />
        <p className="site-footer__name" style={{ '--chars': Math.max(values['brand.wordmark'].length, 4) } as CSSProperties}>
          <span>{values['brand.wordmark']}</span>
        </p>
        <span className="site-footer__stop" />
      </div>
      <div className="site-footer__meta">
        <p>
          © {YEAR} {business?.name ?? values['brand.wordmark']}
        </p>
        <a className="site-footer__staff" href="/admin/">
          Owner login
        </a>
      </div>
    </footer>
  );
}
