import {MapPin} from 'lucide-react';
import {ART, COUPLE, LINKS} from '../../data/wedding';

export function Venue() {
  return (
    <section
      id="venue"
      aria-label="विवाह स्थळ"
      className="paper-section relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip px-6 pt-28 pb-56 sm:pb-64 md:py-32"
    >
      {/* Top-right decorative artwork */}
      <img
        src={ART.venueTr}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute top-0 right-0 w-[165px] sm:w-[225px] md:w-[280px]"
      />

      {/* Centered venue details */}
      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <p className="font-serif-mr text-[0.95rem] font-medium tracking-[0.14em] text-[#73561f]">
          विवाह स्थळ
        </p>

        <a
          href={LINKS.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-3 flex flex-col items-center focus-visible:outline-none"
        >
          <h2 className="font-display text-[2.65rem] leading-[1.2] text-[#3a2c15] transition-colors group-hover:text-[#73561f] sm:text-[3.25rem]">
            {COUPLE.venueName}
          </h2>

          <div className="gold-divider my-5 w-28" />

          <address className="not-italic text-[1.02rem] leading-[1.85] text-[#433f2b] sm:text-[1.12rem]">
            {COUPLE.venueAddressLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </address>
        </a>

        <a
          href={LINKS.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#9e7d3b] bg-[#fdf8ec] px-7 py-2.5 text-[0.98rem] font-semibold text-[#3a2c15] shadow-[0_6px_18px_rgba(58,44,21,0.08)] transition-all duration-200 hover:bg-[#3a2c15] hover:text-[#fbf5e5]"
        >
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Google Maps मध्ये पहा</span>
        </a>
      </div>

      {/* Mobile bottom full-width courtyard artwork */}
      <img
        src={ART.venueBottom}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute right-0 bottom-0 left-0 mx-auto w-full max-w-[440px] md:hidden"
      />

      {/* Tablet / Desktop edge-anchored split courtyard locked to identical height */}
      <img
        src={ART.venueBottomLeft}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute bottom-0 left-0 hidden h-[260px] w-auto object-contain object-left-bottom md:block lg:h-[310px]"
      />
      <img
        src={ART.venueBottomRight}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute right-0 bottom-0 hidden h-[260px] w-auto object-contain object-right-bottom md:block lg:h-[310px]"
      />
    </section>
  );
}
