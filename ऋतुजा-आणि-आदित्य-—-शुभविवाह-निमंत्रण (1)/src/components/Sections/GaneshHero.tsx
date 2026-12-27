import {ART, SHLOKA} from '../../data/wedding';

function splitWords(line: string): string[] {
  return line.trim().split(/\s+/);
}

export function GaneshHero() {
  const headingWords = splitWords(SHLOKA.heading);
  const line1Words = splitWords(SHLOKA.line1);
  const line2Words = splitWords(SHLOKA.line2);

  let delayIdx = 0;

  return (
    <section
      id="ganesh"
      aria-label="श्री गणेश वंदना"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-start overflow-x-clip overflow-y-hidden bg-[#fbf5e5]"
    >
      {/* Full-viewport Ganesh watercolor artwork */}
      <picture className="pointer-events-none absolute inset-0 h-full w-full select-none">
        <source media="(min-width: 768px)" srcSet={ART.ganeshLandscape} />
        <img
          src={ART.ganeshPortrait}
          alt="कमळावर विराजमान श्री गणेशाचे जलरंग चित्र, फुलांच्या माळा, घंटा आणि मोर"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[50%_18%] sm:object-[50%_15%] md:object-[50%_18%]"
        />
      </picture>

      {/* Soft cream top veil for clear shloka legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28vh] bg-gradient-to-b from-[#fbf5e5]/82 via-[#fbf5e5]/36 to-transparent"
      />

      {/* Soft bottom fade into #fbf5e5 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[16vh] bg-gradient-to-t from-[#fbf5e5] via-[#fbf5e5]/60 to-transparent"
      />

      {/* Word-by-word animated shloka */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-5 pt-[2.8vh] text-center sm:pt-[3vh] md:pt-[2.4vh]">
        <h1 className="font-display text-[1.55rem] leading-[1.28] tracking-[0.02em] text-[#3a2c15] drop-shadow-[0_1px_12px_rgba(251,245,229,0.95)] sm:text-[1.95rem] md:text-[2.15rem]">
          {headingWords.map((word, idx) => {
            const delay = (delayIdx++ * 220) + 180;
            return (
              <span
                key={`h-${idx}`}
                className="shloka-word mx-[0.18em]"
                style={{animationDelay: `${delay}ms`}}
              >
                {word}
              </span>
            );
          })}
        </h1>

        <div className="mt-1.5 flex flex-col items-center gap-0.5 text-[0.92rem] leading-[1.55] font-medium text-[#433f2b] drop-shadow-[0_1px_10px_rgba(251,245,229,0.95)] sm:mt-2 sm:text-[1.04rem] md:text-[1.08rem]">
          <p className="text-balance">
            {line1Words.map((word, idx) => {
              const delay = (delayIdx++ * 180) + 260;
              return (
                <span
                  key={`l1-${idx}`}
                  className="shloka-word mx-[0.16em]"
                  style={{animationDelay: `${delay}ms`}}
                >
                  {word}
                </span>
              );
            })}
          </p>
          <p className="text-balance">
            {line2Words.map((word, idx) => {
              const delay = (delayIdx++ * 180) + 260;
              return (
                <span
                  key={`l2-${idx}`}
                  className="shloka-word mx-[0.16em]"
                  style={{animationDelay: `${delay}ms`}}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
