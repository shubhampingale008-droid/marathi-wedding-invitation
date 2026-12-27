import {SHUBH_VIVAH_EVENT} from '../../data/wedding';

interface CelebrationsProps {
  onOpenModal: () => void;
}

export function Celebrations({onOpenModal}: CelebrationsProps) {
  return (
    <section
      id="celebrations"
      aria-label="विवाह विधी"
      className="paper-section relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-x-clip px-5 py-24 sm:py-28"
    >
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <p className="font-serif-mr text-[0.92rem] font-medium tracking-[0.06em] text-[#73561f]">
          कार्ड उघडण्यासाठी क्लिक करा
        </p>
        <h2 className="font-display mt-2 text-[2.25rem] leading-[1.25] text-[#3a2c15] sm:text-[2.65rem]">
          विवाह विधी
        </h2>
        <div className="gold-divider mt-3 mb-9 w-28" />

        {/* Single centered 9:16 Shubh Vivah card */}
        <button
          type="button"
          onClick={onOpenModal}
          aria-label="शुभ विवाह कार्ड पूर्ण आकारात पहा"
          className="group relative mx-auto block aspect-[9/16] w-[86vw] max-w-[360px] cursor-pointer overflow-hidden rounded-2xl border border-[#c9ab6f]/65 bg-[#fdf8ec] shadow-[0_18px_48px_rgba(58,44,21,0.14)] transition-transform duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(58,44,21,0.18)]"
        >
          {/* Card watercolor artwork */}
          <img
            src={SHUBH_VIVAH_EVENT.image}
            alt="शुभ विवाह निमंत्रण पत्रिका सजावट"
            referrerPolicy="no-referrer"
            className="art-blend pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Right-aligned readable Marathi typography inside open cream area */}
          <div className="absolute top-[14%] right-[6%] left-[31%] z-10 flex flex-col items-end text-right">
            <span className="font-display tabular-nums text-[2.7rem] leading-none text-[#73561f] sm:text-[3rem]">
              {SHUBH_VIVAH_EVENT.day}
            </span>
            <span className="tabular-nums mt-1.5 text-[13.5px] font-medium leading-[1.45] text-[#433f2b] sm:text-[14.5px]">
              {SHUBH_VIVAH_EVENT.dateLine}
            </span>

            <div className="my-4 h-px w-20 bg-gradient-to-l from-[#9e7d3b] to-transparent" />

            <h3 className="font-display text-[2rem] leading-[1.2] text-[#3a2c15] sm:text-[2.25rem]">
              {SHUBH_VIVAH_EVENT.title}
            </h3>

            <p className="mt-2.5 text-[13.5px] leading-[1.6] italic text-[#433f2b] sm:text-[14.5px]">
              {SHUBH_VIVAH_EVENT.description}
            </p>

            <p className="tabular-nums mt-4 text-[14px] font-semibold leading-[1.5] text-[#3a2c15] sm:text-[15px]">
              {SHUBH_VIVAH_EVENT.time}
            </p>

            <p className="mt-1.5 text-[13px] leading-[1.5] text-[#574e36] sm:text-[14px]">
              {SHUBH_VIVAH_EVENT.venue}
            </p>
          </div>
        </button>

        {/* Subtle label below card */}
        <p className="mt-4 font-serif-mr text-[1.05rem] font-semibold text-[#3a2c15]">
          {SHUBH_VIVAH_EVENT.title}
        </p>
      </div>
    </section>
  );
}
