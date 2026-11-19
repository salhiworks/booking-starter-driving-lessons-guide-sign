/**
 * A section's label, like the exit tab on top of a guide sign: a small sign-coloured tab with the
 * section's number, its name in small capitals, then a thin lane line run out to the edge of the text
 * (decorative). One tab per section, in order — the page reads like a road with numbered exits.
 */
export function SectionLabel({ n, children, tone }: { n?: string; children: string; tone?: 'night' }) {
  return (
    <div className={`label${tone ? ` label--${tone}` : ''}`} data-reveal="">
      <p className="label__name">
        {n && (
          <span className="label__tab" aria-hidden="true">
            <span className="label__exit">Exit</span>
            {n}
          </span>
        )}
        <span className="label__text">{children}</span>
      </p>
      <span className="label__line" aria-hidden="true" />
    </div>
  );
}
