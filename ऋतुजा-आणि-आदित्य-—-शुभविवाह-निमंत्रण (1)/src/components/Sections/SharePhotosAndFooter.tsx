import {AlertCircle, Check, ImagePlus, Images} from 'lucide-react';
import {type ChangeEvent, type DragEvent, useCallback, useEffect, useRef, useState} from 'react';
import {ART, COUPLE, toDevanagari} from '../../data/wedding';
import {
  type AlbumPhoto,
  DRIVE_SCRIPT_URL,
  getAlbumPhotos,
  listDriveAlbumPhotos,
  mergeAndDedupePhotos,
  uploadGuestPhoto,
} from '../../utils/albumStorage';
import {AlbumModal} from '../AlbumModal';

interface UploadProgressItem {
  id: string;
  name: string;
  progress: number;
  done: boolean;
  error?: string;
}

export function SharePhotosAndFooter() {
  const [photos, setPhotos] = useState<AlbumPhoto[]>([]);
  const [uploads, setUploads] = useState<UploadProgressItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [albumOpen, setAlbumOpen] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const localPhotosRef = useRef<AlbumPhoto[]>([]);
  const drivePhotosRef = useRef<AlbumPhoto[]>([]);

  const syncAlbum = useCallback(async () => {
    setSyncError('');
    const localPhotos = await getAlbumPhotos();
    localPhotosRef.current = localPhotos;

    if (!DRIVE_SCRIPT_URL) {
      drivePhotosRef.current = [];
      setPhotos(mergeAndDedupePhotos([], localPhotos));
      return;
    }

    // Show cached local/known photos immediately while Drive loads
    setPhotos(mergeAndDedupePhotos(drivePhotosRef.current, localPhotos));
    setIsSyncing(true);

    try {
      const drivePhotos = await listDriveAlbumPhotos();
      drivePhotosRef.current = drivePhotos;
      setPhotos(mergeAndDedupePhotos(drivePhotos, localPhotos));
    } catch (err) {
      setSyncError(
        err instanceof Error && err.message
          ? err.message
          : 'Drive मधील फोटो सिंक करताना अडचण आली.',
      );
      setPhotos(mergeAndDedupePhotos(drivePhotosRef.current, localPhotos));
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    void syncAlbum();
  }, [syncAlbum]);

  const handleOpenAlbum = () => {
    setAlbumOpen(true);
    void syncAlbum();
  };

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploadError('');

    const imageFiles = Array.from(fileList).filter((file) => file.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setUploadError('कृपया केवळ फोटो (Image) फाइल्स निवडा.');
      return;
    }

    const initialItems: UploadProgressItem[] = imageFiles.map((file, idx) => ({
      id: `${Date.now()}_${idx}_${file.name}`,
      name: file.name,
      progress: 0,
      done: false,
    }));

    setUploads((prev) => [...initialItems, ...prev]);

    for (let i = 0; i < imageFiles.length; i++) {
      const file = imageFiles[i];
      const itemId = initialItems[i].id;
      try {
        const saved = await uploadGuestPhoto(file, (pct) => {
          setUploads((prev) =>
            prev.map((entry) => (entry.id === itemId ? {...entry, progress: pct} : entry)),
          );
        });
        if (saved.source === 'drive') {
          drivePhotosRef.current = mergeAndDedupePhotos([saved, ...drivePhotosRef.current], []);
        } else {
          localPhotosRef.current = mergeAndDedupePhotos([], [saved, ...localPhotosRef.current]);
        }
        setPhotos(mergeAndDedupePhotos(drivePhotosRef.current, localPhotosRef.current));
        setUploads((prev) =>
          prev.map((entry) =>
            entry.id === itemId ? {...entry, progress: 100, done: true, error: undefined} : entry,
          ),
        );
      } catch (err) {
        const message =
          err instanceof Error && err.message
            ? err.message
            : 'हा फोटो अपलोड करताना अडचण आली. कृपया पुन्हा प्रयत्न करा.';
        setUploads((prev) =>
          prev.map((entry) =>
            entry.id === itemId ? {...entry, done: false, error: message} : entry,
          ),
        );
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    void handleFiles(e.target.files);
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    void handleFiles(e.dataTransfer.files);
  };

  const handleDeletedLocal = (id: string) => {
    localPhotosRef.current = localPhotosRef.current.filter((p) => p.id !== id);
    setPhotos(mergeAndDedupePhotos(drivePhotosRef.current, localPhotosRef.current));
  };

  return (
    <>
      <section
        id="share-photos"
        aria-label="लग्नातील खास क्षण"
        className="paper-section relative flex min-h-[92svh] w-full flex-col items-center justify-center overflow-x-clip px-5 pt-28 pb-36 sm:pb-44"
      >
        {/* Top-left and top-right rose watercolor florals */}
        <img
          src={ART.floralTlRose}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="art-blend pointer-events-none absolute top-0 left-0 w-[160px] sm:w-[220px] md:w-[270px]"
        />
        <img
          src={ART.floralTrRose}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="art-blend pointer-events-none absolute top-0 right-0 w-[160px] sm:w-[220px] md:w-[270px]"
        />

        <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
          <p className="font-serif-mr text-[0.95rem] font-medium tracking-[0.06em] text-[#73561f]">
            {COUPLE.brideFirst} आणि {COUPLE.groomFirst} यांच्यासाठी
          </p>

          <h2 className="font-display mt-2 text-[2.25rem] leading-[1.28] text-[#3a2c15] sm:text-[2.75rem]">
            लग्नातील खास क्षण टिपलेत का ?
          </h2>

          <p className="mt-2.5 text-[1.04rem] leading-[1.6] text-[#433f2b] sm:text-[1.12rem]">
            ते त्यांच्या आठवणींच्या अल्बममध्ये जोडा
          </p>

          <div className="gold-divider my-6 w-28" />

          {/* Drag-and-drop / click file picker */}
          <div
            role="button"
            tabIndex={0}
            aria-label="फोटो अपलोड करण्यासाठी क्लिक करा किंवा ड्रॉप करा"
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 transition-colors duration-200 ${
              isDragging
                ? 'border-[#73561f] bg-[#f6eedb]'
                : 'border-[#c9ab6f] bg-[#fdf8ec]/90 hover:border-[#9e7d3b] hover:bg-[#f6eedb]/70'
            }`}
          >
            <ImagePlus className="h-9 w-9 text-[#9e7d3b]" aria-hidden="true" />
            <p className="mt-3 text-[1rem] font-semibold text-[#3a2c15]">
              फोटो अपलोड करण्यासाठी क्लिक करा
            </p>
            <p className="mt-1 text-[0.88rem] text-[#574e36]">किंवा येथे ड्रॉप करा</p>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {uploadError && (
            <p role="alert" className="mt-3 text-[0.88rem] font-medium text-[#8b2c2c]">
              {uploadError}
            </p>
          )}

          {/* Per-file progress bars */}
          {uploads.length > 0 && (
            <ul className="mt-4 flex w-full flex-col gap-2.5 text-left">
              {uploads.map((item) => (
                <li
                  key={item.id}
                  className={`rounded-xl border px-4 py-2.5 ${
                    item.error
                      ? 'border-[#d4a3a3] bg-[#fbefef]'
                      : 'border-[#c9ab6f]/45 bg-[#fdf8ec]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[0.85rem] text-[#3a2c15]">
                    <span className="truncate font-medium">{item.name}</span>
                    <span className="tabular-nums flex shrink-0 items-center gap-1 font-semibold text-[#73561f]">
                      {item.error ? (
                        <AlertCircle className="h-4 w-4 text-[#8b2c2c]" aria-label="अपलोड त्रुटी" />
                      ) : item.done ? (
                        <Check className="h-4 w-4 text-[#4a6328]" aria-label="अपलोड पूर्ण" />
                      ) : (
                        `${toDevanagari(item.progress)}%`
                      )}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#e9dcc0]">
                    <div
                      className={`h-full transition-all duration-200 ${
                        item.error ? 'bg-[#a63a3a]' : item.done ? 'bg-[#5a7335]' : 'bg-[#9e7d3b]'
                      }`}
                      style={{width: `${item.error ? 100 : item.progress}%`}}
                    />
                  </div>
                  {item.error && (
                    <p role="alert" className="mt-1.5 text-[0.8rem] leading-[1.45] text-[#8b2c2c]">
                      {item.error}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}

          {/* View Album button */}
          <button
            type="button"
            onClick={handleOpenAlbum}
            className="mt-6 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#9e7d3b] bg-[#fdf8ec] px-6 py-2.5 text-[0.96rem] font-semibold text-[#3a2c15] transition-colors duration-200 hover:bg-[#3a2c15] hover:text-[#fbf5e5]"
          >
            <Images className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">अल्बम पहा ({toDevanagari(photos.length)})</span>
          </button>

          {!DRIVE_SCRIPT_URL && (
            <p className="mt-3 max-w-sm text-[0.82rem] leading-[1.55] text-[#574e36]">
              Drive अपलोड स्क्रिप्ट जोडल्यानंतर सर्व फोटो Drive मध्ये सेव्ह होतील
            </p>
          )}
        </div>

        {/* Bottom-center pink lotuses */}
        <img
          src={ART.lotusesBottom}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="art-blend pointer-events-none absolute bottom-0 left-1/2 w-[300px] -translate-x-1/2 sm:w-[400px] md:w-[460px]"
        />
      </section>

      {/* Clean footer */}
      <footer className="w-full border-t border-[#c9ab6f]/45 bg-[#f6eedb] px-5 py-8 text-center">
        <p className="font-serif-mr text-[0.96rem] font-semibold text-[#3a2c15]">
          {COUPLE.brideFirst} आणि {COUPLE.groomFirst} · {COUPLE.shortDate}
        </p>
        <p className="mt-1.5 text-[0.86rem] text-[#574e36]">निर्मिती: शुभम पिंगळे</p>
      </footer>

      {albumOpen && (
        <AlbumModal
          photos={photos}
          isSyncing={isSyncing}
          syncError={syncError}
          onRefresh={() => void syncAlbum()}
          onClose={() => setAlbumOpen(false)}
          onDeleted={handleDeletedLocal}
        />
      )}
    </>
  );
}
