export function ScrollMonogram() {
  return (
    <div className="relative flex flex-col items-center justify-center py-2 select-none" aria-hidden="true">
      <div className="relative flex items-center justify-center gap-3">
        {/* Left golden leaf accent */}
        <svg
          width="38"
          height="24"
          viewBox="0 0 38 24"
          fill="none"
          className="text-[#9e7d3b] opacity-90"
        >
          <path
            d="M36 12C28 12 20 8 11 4C14 10 14 14 11 20C20 16 28 12 36 12Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path d="M36 12C24 12 13 12 2 12" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
          <circle cx="5" cy="12" r="1.6" fill="currentColor" />
        </svg>

        {/* Ornate serif RA monogram */}
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#b08d47]/65 bg-[#fdf8ec]/90 shadow-[inset_0_0_0_3px_#fdf8ec,inset_0_0_0_4px_rgba(176,141,71,0.35)]">
          <span className="font-monogram text-[2.4rem] leading-none font-semibold tracking-[-0.08em] text-[#3a2c15]">
            R<span className="text-[#73561f]">A</span>
          </span>
          {/* Top tiny leaf diamond */}
          <span className="absolute -top-1.5 h-2.5 w-2.5 rotate-45 border border-[#b08d47] bg-[#fdf8ec]" />
          {/* Bottom tiny leaf diamond */}
          <span className="absolute -bottom-1.5 h-2.5 w-2.5 rotate-45 border border-[#b08d47] bg-[#fdf8ec]" />
        </div>

        {/* Right golden leaf accent */}
        <svg
          width="38"
          height="24"
          viewBox="0 0 38 24"
          fill="none"
          className="text-[#9e7d3b] opacity-90 scale-x-[-1]"
        >
          <path
            d="M36 12C28 12 20 8 11 4C14 10 14 14 11 20C20 16 28 12 36 12Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path d="M36 12C24 12 13 12 2 12" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
          <circle cx="5" cy="12" r="1.6" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
