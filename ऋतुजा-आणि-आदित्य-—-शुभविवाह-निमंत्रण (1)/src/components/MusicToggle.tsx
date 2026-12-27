import {Volume2, VolumeX} from 'lucide-react';

interface MusicToggleProps {
  isPlaying: boolean;
  userMuted: boolean;
  onToggle: () => void;
}

export function MusicToggle({isPlaying, userMuted, onToggle}: MusicToggleProps) {
  const showPrompt = !isPlaying && !userMuted;

  return (
    <div
      data-music-control="true"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2.5 sm:right-6 sm:bottom-6"
    >
      {showPrompt && (
        <button
          type="button"
          data-music-control="true"
          onClick={onToggle}
          className="cursor-pointer rounded-full border border-[#b08d47]/70 bg-[#fdf8ec]/95 px-3.5 py-2 text-[0.82rem] font-medium whitespace-nowrap text-[#3a2c15] shadow-[0_8px_24px_rgba(58,44,21,0.14)] backdrop-blur-sm transition-colors hover:bg-[#f6eedb]"
        >
          संगीत चालू करा
        </button>
      )}

      <button
        type="button"
        data-music-control="true"
        onClick={onToggle}
        aria-label={isPlaying ? 'संगीत बंद करा' : 'संगीत चालू करा'}
        aria-pressed={isPlaying}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#9e7d3b]/80 bg-[#fdf8ec]/95 text-[#3a2c15] shadow-[0_10px_28px_rgba(58,44,21,0.18)] backdrop-blur-sm transition-all duration-200 hover:bg-[#3a2c15] hover:text-[#fbf5e5]"
      >
        {isPlaying ? (
          <Volume2 className="h-5 w-5" aria-hidden="true" />
        ) : (
          <VolumeX className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
