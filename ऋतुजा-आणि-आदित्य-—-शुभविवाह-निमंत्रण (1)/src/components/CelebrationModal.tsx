import {X} from 'lucide-react';
import {useEffect} from 'react';
import {SHUBH_VIVAH_EVENT} from '../data/wedding';

interface CelebrationModalProps {
  onClose: () => void;
}

export function CelebrationModal({onClose}: CelebrationModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="शुभ विवाह सविस्तर निमंत्रण"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2f301e]/72 p-4 backdrop-blur-[3px] sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative aspect-[9/16] max-h-[90svh] w-full max-w-[460px] overflow-hidden rounded-2xl border border-[#c9ab6f]/75 bg-[#fdf8ec] shadow-[0_28px_80px_rgba(20,15,6,0.45)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="बंद करा"
          className="absolute top-3.5 right-3.5 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c9ab6f]/70 bg-[#fbf5e5]/92 text-[#3a2c15] shadow-sm transition-colors hover:bg-[#3a2c15] hover:text-[#fbf5e5]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <img
          src={SHUBH_VIVAH_EVENT.image}
          alt="शुभ विवाह निमंत्रण पत्रिका सजावट"
          referrerPolicy="no-referrer"
          className="art-blend pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute top-[14%] right-[7%] left-[31%] z-10 flex flex-col items-end text-right">
          <span className="font-display tabular-nums text-[3rem] leading-none text-[#73561f] sm:text-[3.5rem]">
            {SHUBH_VIVAH_EVENT.day}
          </span>
          <span className="tabular-nums mt-2 text-[14.5px] font-medium leading-[1.45] text-[#433f2b] sm:text-[16px]">
            {SHUBH_VIVAH_EVENT.dateLine}
          </span>

          <div className="my-5 h-px w-24 bg-gradient-to-l from-[#9e7d3b] to-transparent" />

          <h3 className="font-display text-[2.2rem] leading-[1.2] text-[#3a2c15] sm:text-[2.55rem]">
            {SHUBH_VIVAH_EVENT.title}
          </h3>

          <p className="mt-3 text-[14.5px] leading-[1.65] italic text-[#433f2b] sm:text-[16px]">
            {SHUBH_VIVAH_EVENT.description}
          </p>

          <p className="tabular-nums mt-5 text-[15px] font-semibold leading-[1.5] text-[#3a2c15] sm:text-[16.5px]">
            {SHUBH_VIVAH_EVENT.time}
          </p>

          <p className="mt-2 text-[14.5px] leading-[1.55] text-[#574e36] sm:text-[15.5px]">
            {SHUBH_VIVAH_EVENT.venue}
          </p>
        </div>
      </div>
    </div>
  );
}
