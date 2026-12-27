import {useCallback, useRef, useState} from 'react';
import {CelebrationModal} from './components/CelebrationModal';
import {FallingPetals} from './components/FallingPetals';
import {GalleryLightbox} from './components/GalleryLightbox';
import {MusicToggle} from './components/MusicToggle';
import {Blessings} from './components/Sections/Blessings';
import {Celebrations} from './components/Sections/Celebrations';
import {Families} from './components/Sections/Families';
import {GaneshHero} from './components/Sections/GaneshHero';
import {Gallery} from './components/Sections/Gallery';
import {Rsvp} from './components/Sections/Rsvp';
import {ScrollInvite} from './components/Sections/ScrollInvite';
import {SendWishes} from './components/Sections/SendWishes';
import {SharePhotosAndFooter} from './components/Sections/SharePhotosAndFooter';
import {Venue} from './components/Sections/Venue';
import {AUDIO_SRC} from './data/wedding';
import {useAutoScroll} from './hooks/useAutoScroll';
import {useBackgroundMusic} from './hooks/useBackgroundMusic';

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [scrollOpen, setScrollOpen] = useState(false);
  const [petalBurstKey, setPetalBurstKey] = useState(0);
  const [vivahModalOpen, setVivahModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const {isPlaying, userMuted, toggleMusic, attemptPlay} = useBackgroundMusic(audioRef);

  const triggerScrollOpen = useCallback(() => {
    setScrollOpen((wasOpen) => {
      if (!wasOpen) {
        setPetalBurstKey((k) => k + 1);
      }
      return true;
    });
    void attemptPlay();
  }, [attemptPlay]);

  const handleToggleScroll = useCallback(() => {
    setScrollOpen((prev) => {
      const next = !prev;
      if (next) {
        setPetalBurstKey((k) => k + 1);
        void attemptPlay();
      }
      return next;
    });
  }, [attemptPlay]);

  useAutoScroll({
    onArriveScrollSection: triggerScrollOpen,
  });

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#fbf5e5] text-[#2f301e]">
      {/* Real DOM audio element for reliable iOS Safari & mobile WebView playback */}
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" playsInline className="hidden" />

      <main>
        {/* 1. श्री गणेश */}
        <GaneshHero />

        {/* 2. उलगडणारी पत्रिका */}
        <ScrollInvite isOpen={scrollOpen} onToggle={handleToggleScroll} />

        {/* 3. आशीर्वाद */}
        <Blessings />

        {/* 4. निमंत्रक परिवार */}
        <Families />

        {/* 5. विवाह विधी — फक्त शुभ विवाह */}
        <Celebrations onOpenModal={() => setVivahModalOpen(true)} />

        {/* 6. विवाह स्थळ */}
        <Venue />

        {/* 7. संपर्क (फोटो गॅलरीच्या वर) */}
        <Rsvp />

        {/* 8. फोटो गॅलरी */}
        <Gallery onSelectPhoto={(index) => setLightboxIndex(index)} />

        {/* 9. शुभेच्छा पाठवा */}
        <SendWishes />

        {/* 10. लग्नातील खास क्षण + Footer */}
        <SharePhotosAndFooter />
      </main>

      {/* Fixed Music Toggle */}
      <MusicToggle isPlaying={isPlaying} userMuted={userMuted} onToggle={toggleMusic} />

      {/* Portal Falling Petals shower */}
      <FallingPetals burstKey={petalBurstKey} />

      {/* Full-size 9:16 Shubh Vivah Modal */}
      {vivahModalOpen && <CelebrationModal onClose={() => setVivahModalOpen(false)} />}

      {/* Gallery Lightbox */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          currentIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
