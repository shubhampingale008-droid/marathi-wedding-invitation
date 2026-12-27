import {Calendar, MapPin} from 'lucide-react';
import {useState} from 'react';
import {ART, COUPLE, LINKS} from '../../data/wedding';
import {ScrollMonogram} from '../ScrollMonogram';

interface ScrollInviteProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function ScrollInvite({isOpen, onToggle}: ScrollInviteProps) {
  const [showCalendarCta, setShowCalendarCta] = useState(false);

  return (
    <section
      id="scroll"
      aria-label="उलगडणारी विवाह पत्रिका"
      className="paper-section relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip px-5 py-20 sm:py-24"
    >
      {/* Top-left rose watercolor floral */}
      <img
        src={ART.floralTlRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute top-0 left-0 w-[180px] sm:w-[240px] md:w-[300px]"
      />

      {/* Bottom-right rose watercolor floral */}
      <img
        src={ART.floralBrRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute right-0 bottom-0 w-[200px] sm:w-[270px] md:w-[340px]"
      />

      {/* Interactive Scroll */}
      <div className="relative z-10 flex w-full max-w-[410px] flex-col items-center">
        {/* Top wooden roller */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls="scroll-parchment"
          aria-label={isOpen ? 'पत्रिका पुन्हा गुंडाळा' : 'पत्रिका उघडा'}
          className="group relative flex w-full cursor-pointer items-center justify-center focus-visible:outline-none"
        >
          <span className="scroll-cap h-7 w-4 shrink-0 rounded-l-full" />
          <span className="scroll-roller h-5 flex-1 transition-transform duration-200 group-hover:brightness-105" />
          <span className="scroll-cap h-7 w-4 shrink-0 rounded-r-full" />
        </button>

        {/* Parchment body */}
        <div
          id="scroll-parchment"
          onClick={() => {
            if (!isOpen) onToggle();
          }}
          className={`relative w-[91%] border-x border-[#c9ab6f]/55 bg-[#fdf8ec] shadow-[0_14px_40px_rgba(58,44,21,0.12)] transition-colors ${
            !isOpen ? 'cursor-pointer' : ''
          }`}
        >
          {/* Inner delicate gold frame */}
          <div className="pointer-events-none absolute inset-x-3 inset-y-2 border-x border-[#c9ab6f]/28" aria-hidden="true" />

          {/* Always visible monogram header */}
          <div className="relative z-10 flex flex-col items-center px-6 pt-6 pb-4">
            <ScrollMonogram />
          </div>

          {/* Unrolling invitation content */}
          <div
            className="scroll-body relative z-10 px-6 text-center"
            style={{
              maxHeight: isOpen ? '620px' : '0px',
              paddingTop: isOpen ? '0.25rem' : '0px',
              paddingBottom: isOpen ? '1.9rem' : '0px',
            }}
          >
            <div className="gold-divider mx-auto mb-5 w-28" />

            <p className="text-[0.85rem] font-medium tracking-[0.14em] text-[#73561f]">
              विवाह निमंत्रण
            </p>

            <h2 className="font-display mt-4 text-[2.15rem] leading-[1.28] text-[#3a2c15] sm:text-[2.45rem]">
              {COUPLE.brideFull}
            </h2>
            <p className="font-serif-mr my-1.5 text-[1rem] italic text-[#9e7d3b]">आणि</p>
            <h2 className="font-display text-[2.15rem] leading-[1.28] text-[#3a2c15] sm:text-[2.45rem]">
              {COUPLE.groomFull}
            </h2>

            <div className="gold-divider mx-auto my-5 w-24" />

            {/* Clickable date pill toggling Google Calendar link */}
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCalendarCta((prev) => !prev);
                }}
                aria-expanded={showCalendarCta}
                className="tabular-nums inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#b08d47]/70 bg-[#fbf5e5] px-5 py-2 text-[0.95rem] font-semibold text-[#3a2c15] transition-colors duration-200 hover:border-[#73561f] hover:bg-[#f6eedb]"
              >
                <Calendar className="h-4 w-4 text-[#73561f]" aria-hidden="true" />
                <span>{COUPLE.weddingDate}</span>
              </button>

              {showCalendarCta && (
                <a
                  href={LINKS.googleCalendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#3a2c15] px-5 py-2 text-[0.875rem] font-medium text-[#fbf5e5] transition-colors duration-200 hover:bg-[#73561f]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Google Calendar मध्ये जोडा</span>
                </a>
              )}

              <p className="mt-2.5 text-[0.78rem] text-[#574e36]">
                कॅलेंडरमध्ये जोडण्यासाठी तारखेवर क्लिक करा
              </p>
            </div>

            {/* Venue link */}
            <a
              href={LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-[0.96rem] font-medium text-[#433f2b] underline decoration-[#c9ab6f] underline-offset-4 transition-colors hover:text-[#73561f]"
            >
              <MapPin className="h-4 w-4 text-[#9e7d3b]" aria-hidden="true" />
              <span>{COUPLE.venueShort}</span>
            </a>
          </div>
        </div>

        {/* Bottom wooden roller */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls="scroll-parchment"
          aria-label={isOpen ? 'पत्रिका पुन्हा गुंडाळा' : 'पत्रिका उघडा'}
          className="group relative flex w-full cursor-pointer items-center justify-center focus-visible:outline-none"
        >
          <span className="scroll-cap h-7 w-4 shrink-0 rounded-l-full" />
          <span className="scroll-roller h-5 flex-1 transition-transform duration-200 group-hover:brightness-105" />
          <span className="scroll-cap h-7 w-4 shrink-0 rounded-r-full" />
        </button>

        {/* Toggle hint */}
        <button
          type="button"
          onClick={onToggle}
          className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 text-[0.92rem] font-medium text-[#574e36] transition-colors hover:text-[#3a2c15]"
        >
          {!isOpen && (
            <span
              className="gold-dot-pulse inline-block h-2 w-2 rounded-full bg-[#b08d47]"
              aria-hidden="true"
            />
          )}
          <span>
            {isOpen ? 'पत्रिका पुन्हा गुंडाळण्यासाठी क्लिक करा' : 'पत्रिका उघडण्यासाठी क्लिक करा'}
          </span>
        </button>
      </div>
    </section>
  );
}
