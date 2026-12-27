import {type CSSProperties, useMemo} from 'react';
import {createPortal} from 'react-dom';

interface FallingPetalsProps {
  burstKey: number;
}

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  dur: string;
  delay: string;
  drift: string;
  rotStart: string;
  scale: number;
  color: string;
  accent: string;
}

const PETAL_COLORS: Array<[string, string]> = [
  ['#d8738b', '#f2b8c6'], // rose
  ['#e48ca5', '#f7cbd7'], // soft lotus pink
  ['#c4576f', '#e7a0b0'], // deep rose
  ['#eab1c0', '#fce2e8'], // blush petal
  ['#d49b6a', '#f1d6b8'], // soft marigold blush
];

export function FallingPetals({burstKey}: FallingPetalsProps) {
  const petals = useMemo<PetalSpec[]>(() => {
    if (burstKey === 0) return [];
    return Array.from({length: 24}, (_, idx) => {
      const [color, accent] = PETAL_COLORS[idx % PETAL_COLORS.length];
      // Deterministic varied distribution using golden angle
      const seed = (idx * 37 + burstKey * 19) % 100;
      const leftPct = 4 + ((idx * 4.1 + (seed % 7)) % 92);
      const size = 14 + (seed % 11);
      const dur = 3.8 + ((seed % 26) / 10);
      const delay = (idx * 0.14) % 1.9;
      const drift = (idx % 2 === 0 ? 1 : -1) * (24 + (seed % 34));
      const rotStart = (seed * 3.6) % 360;
      const scale = 0.85 + ((seed % 35) / 100);
      return {
        id: idx,
        left: `${leftPct.toFixed(1)}%`,
        size,
        dur: `${dur.toFixed(2)}s`,
        delay: `${delay.toFixed(2)}s`,
        drift: `${drift}px`,
        rotStart: `${rotStart.toFixed(0)}deg`,
        scale,
        color,
        accent,
      };
    });
  }, [burstKey]);

  if (burstKey === 0 || typeof document === 'undefined') return null;

  return createPortal(
    <div key={burstKey} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {petals.map((petal) => {
        const style = {
          left: petal.left,
          '--petal-dur': petal.dur,
          '--petal-delay': petal.delay,
          '--petal-drift': petal.drift,
          '--petal-rot-start': petal.rotStart,
          '--petal-scale': petal.scale,
        } as CSSProperties;

        return (
          <svg
            key={petal.id}
            style={style}
            width={petal.size}
            height={petal.size * 1.2}
            viewBox="0 0 24 28"
            className="falling-petal"
          >
            <path
              d="M12 1C18.5 6 22 13 19.5 20.5C17.6 25.5 14 27 12 27C10 27 6.4 25.5 4.5 20.5C2 13 5.5 6 12 1Z"
              fill={petal.color}
              fillOpacity="0.86"
            />
            <path
              d="M12 3C15.8 7.5 17.5 13 15.8 19C14.7 22.8 13.2 24.4 12 24.8C10.8 24.4 9.3 22.8 8.2 19C6.5 13 8.2 7.5 12 3Z"
              fill={petal.accent}
              fillOpacity="0.55"
            />
          </svg>
        );
      })}
    </div>,
    document.body,
  );
}
