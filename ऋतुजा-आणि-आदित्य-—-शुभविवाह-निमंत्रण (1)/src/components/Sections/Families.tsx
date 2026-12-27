import {ART} from '../../data/wedding';

export function Families() {
  return (
    <section
      id="families"
      aria-label="निमंत्रक परिवार"
      className="paper-section relative flex min-h-[92svh] w-full flex-col items-center justify-center overflow-x-clip px-6 py-28 sm:py-32"
    >
      {/* Top-left yellow/pink watercolor florals */}
      <img
        src={ART.floralTlYellow}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute top-0 left-0 w-[165px] sm:w-[225px] md:w-[280px]"
      />

      {/* Bottom-right rose watercolor florals */}
      <img
        src={ART.floralBrRose}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="art-blend pointer-events-none absolute right-0 bottom-0 w-[195px] sm:w-[265px] md:w-[330px]"
      />

      {/* Centered families copy */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <p className="font-serif-mr text-[1.22rem] leading-[1.7] font-semibold text-[#3a2c15] sm:text-[1.45rem]">
          मेघा पिंगळे व शिरीषकुमार पिंगळे
        </p>
        <p className="font-serif-mr mt-1.5 text-[1.05rem] text-[#574e36] sm:text-[1.15rem]">
          आपल्याला
        </p>

        <div className="gold-divider my-6 w-28 sm:w-36" />

        <h2 className="font-display text-[2.85rem] leading-[1.2] text-[#3a2c15] sm:text-[3.5rem] md:text-[3.9rem]">
          ऋतुजा
        </h2>
        <p className="font-serif-mr my-1.5 text-[1.08rem] italic text-[#9e7d3b] sm:text-[1.2rem]">
          आणि
        </p>
        <h2 className="font-display text-[2.85rem] leading-[1.2] text-[#3a2c15] sm:text-[3.5rem] md:text-[3.9rem]">
          आदित्य
        </h2>

        <p className="font-serif-mr mt-3.5 text-[0.98rem] leading-[1.6] text-[#574e36] sm:text-[1.08rem]">
          (कविता दंताळे व रविंद्र दंताळे यांचे सुपुत्र)
        </p>

        <p className="font-serif-mr mt-6 max-w-md text-[1.08rem] leading-[1.75] font-medium text-[#433f2b] sm:text-[1.2rem]">
          यांच्या विवाहाचे सस्नेह निमंत्रण देत आहोत.
        </p>
      </div>
    </section>
  );
}
