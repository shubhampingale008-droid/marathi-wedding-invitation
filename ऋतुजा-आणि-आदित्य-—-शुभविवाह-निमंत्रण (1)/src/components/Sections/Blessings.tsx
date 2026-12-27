import {ART} from '../../data/wedding';

export function Blessings() {
  return (
    <section
      id="blessings"
      aria-label="शुभ आशीर्वाद"
      className="paper-section relative flex min-h-[92svh] w-full flex-col items-center justify-center overflow-x-clip px-6 py-28 sm:py-32"
    >
      {/* Top-right swaying hanging brass bells */}
      <img
        src={ART.bellsTr}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend bells-animate pointer-events-none absolute top-0 right-2 w-[135px] sm:right-8 sm:w-[175px] md:right-14 md:w-[205px]"
      />

      {/* Centered blessings copy */}
      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <p className="font-display text-[2rem] leading-[1.4] text-[#3a2c15] sm:text-[2.45rem] md:text-[2.75rem]">
          कै. कुसुम पिंगळे
        </p>
        <p className="font-serif-mr my-2 text-[1.05rem] italic text-[#9e7d3b] sm:text-[1.15rem]">
          आणि
        </p>
        <p className="font-display text-[2rem] leading-[1.4] text-[#3a2c15] sm:text-[2.45rem] md:text-[2.75rem]">
          कै. हिरालाल पिंगळे
        </p>

        <div className="gold-divider my-6 w-32 sm:w-40" />

        <p className="font-serif-mr text-[1.1rem] font-medium tracking-[0.04em] text-[#433f2b] sm:text-[1.25rem]">
          यांच्या शुभ आशीर्वादाने
        </p>
      </div>

      {/* Bottom-center pink lotuses */}
      <img
        src={ART.lotusesBottom}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend lotus-rise pointer-events-none absolute bottom-0 left-1/2 w-[300px] -translate-x-1/2 sm:w-[400px] md:w-[470px]"
      />
    </section>
  );
}
