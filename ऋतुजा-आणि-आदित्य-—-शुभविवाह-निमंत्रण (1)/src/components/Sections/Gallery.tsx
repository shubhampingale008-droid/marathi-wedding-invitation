import {GALLERY_PHOTOS, type GalleryPhoto} from '../../data/wedding';

interface GalleryProps {
  onSelectPhoto: (index: number) => void;
}

export function Gallery({onSelectPhoto}: GalleryProps) {
  const [p1, p7, p3, p8, p4, p5, p6] = GALLERY_PHOTOS;

  const renderDesktopTile = (photo: GalleryPhoto, index: number, extraClass: string, fit: 'cover' | 'contain' = 'cover') => (
    <button
      key={photo.id}
      type="button"
      onClick={() => onSelectPhoto(index)}
      aria-label={`${photo.caption} — फोटो मोठा करून पहा`}
      className={`group relative cursor-pointer overflow-hidden rounded-xl border border-[#c9ab6f]/45 bg-[#f6eedb] shadow-[0_10px_28px_rgba(58,44,21,0.08)] transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(58,44,21,0.14)] ${extraClass}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
          fit === 'contain' ? 'object-contain bg-[#f6eedb]' : 'object-cover object-top'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2f301e]/75 via-[#2f301e]/25 to-transparent p-3.5 text-left opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      >
        <p className="text-[0.86rem] font-medium text-[#fbf5e5]">{photo.caption}</p>
      </div>
    </button>
  );

  return (
    <section
      id="pre-wedding"
      aria-label="फोटो गॅलरी"
      className="paper-section relative flex w-full flex-col items-center justify-center overflow-x-clip py-24 sm:py-28"
    >
      <div className="mb-10 flex flex-col items-center px-5 text-center">
        <p className="font-serif-mr text-[0.95rem] font-medium tracking-[0.12em] text-[#73561f]">
          ऋतुजा आणि आदित्य
        </p>
        <h2 className="font-display mt-2 text-[2.3rem] leading-[1.22] text-[#3a2c15] sm:text-[2.75rem]">
          फोटो गॅलरी
        </h2>
        <div className="gold-divider mt-3 w-28" />
      </div>

      {/* Mobile (< md): Centered horizontal snap carousel */}
      <div
        id="gallery-carousel"
        role="region"
        aria-label="छायाचित्र कॅरोसेल"
        className="no-scrollbar relative flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-[11vw] pb-4 md:hidden"
      >
        {GALLERY_PHOTOS.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => onSelectPhoto(index)}
            aria-label={`${photo.caption} — फोटो मोठा करून पहा`}
            className="relative flex w-[78vw] max-w-[340px] shrink-0 snap-center cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#c9ab6f]/50 bg-[#fdf8ec] shadow-[0_12px_32px_rgba(58,44,21,0.12)]"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-auto max-h-[68svh] w-full object-cover"
            />
            <span className="px-4 py-3 text-center text-[0.9rem] font-medium text-[#433f2b]">
              {photo.caption}
            </span>
          </button>
        ))}
      </div>

      {/* Desktop (md+): Balanced 4-column editorial grid */}
      <div className="mx-auto hidden w-full max-w-6xl px-6 md:grid md:grid-cols-4 md:gap-5 lg:gap-6">
        {/* Row 1: 4 portrait 3:4 tiles */}
        {renderDesktopTile(p1, 0, 'aspect-[3/4]')}
        {renderDesktopTile(p7, 1, 'aspect-[3/4]')}
        {renderDesktopTile(p3, 2, 'aspect-[3/4]')}
        {renderDesktopTile(p8, 3, 'aspect-[3/4]')}

        {/* Row 2: portrait 3:4 (photo4), landscape col-span-2 aspect-[3/2] (photo5), collage 3:4 object-contain (photo6) */}
        {renderDesktopTile(p4, 4, 'aspect-[3/4]')}
        {renderDesktopTile(p5, 5, 'col-span-2 aspect-[3/2]')}
        {renderDesktopTile(p6, 6, 'aspect-[3/4]', 'contain')}
      </div>
    </section>
  );
}
