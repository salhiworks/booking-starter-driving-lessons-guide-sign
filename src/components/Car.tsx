import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { SectionLabel } from './SectionLabel';

/**
 * In the car: how the instructor teaches — a few plain promises numbered like lanes, beside a wide
 * photograph of the two front seats — then "From the passenger seat", five tall photographs in a strip
 * (a swipe strip on phones) with short captions. Every default photo is labelled "Sample photo".
 */
export function Car({ values, ownerFields }: { values: SiteValues; ownerFields: string[] }) {
  const items = values['car.items'];
  const photo = values['car.photo'];
  const seats = [1, 2, 3, 4, 5]
    .map((n) => {
      const key = `seat.photo${n}` as 'seat.photo1';
      return { n, key, image: values[key], caption: values[`seat.caption${n}` as 'seat.caption1'] };
    })
    .filter((s) => s.image);
  return (
    <section className="car section" id="car" aria-labelledby="car-title">
      <div className="shell">
        <SectionLabel n="04">In the car</SectionLabel>
        <div className="car__grid">
          <header className="car__head">
            <h2 id="car-title" className="section-title" data-reveal="">
              <Emphasis text={values['car.title']} />
            </h2>
          </header>
          {photo && (
            <figure className="car__photo" data-reveal="">
              <Photo image={photo} sizes="(min-width: 1100px) 52vw, 100vw" />
              {!ownerFields.includes('car.photo') && <figcaption className="photo-label">Sample photo</figcaption>}
            </figure>
          )}
          {items.length > 0 && (
            <ol className="promises" role="list">
              {items.map((it, i) => (
                <li className="promise" key={`${i}-${it.title}`} data-reveal="">
                  <span className="promise__lane" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="promise__title">{it.title}</h3>
                  {it.text && <p className="promise__text">{it.text}</p>}
                </li>
              ))}
            </ol>
          )}
        </div>

        {seats.length > 0 && (
          <div className="seat">
            <h3 className="seat__title">
              <Emphasis text={values['seat.title']} />
            </h3>
            <ul className="seat__strip" role="list">
              {seats.map((s) => (
                <li className="shot" key={s.n} data-reveal="">
                  <figure>
                    <Photo image={s.image!} sizes="(min-width: 1100px) 19vw, (min-width: 700px) 30vw, 64vw" />
                    {!ownerFields.includes(s.key) && <span className="photo-label">Sample photo</span>}
                    {s.caption && <figcaption className="shot__caption">{s.caption}</figcaption>}
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
