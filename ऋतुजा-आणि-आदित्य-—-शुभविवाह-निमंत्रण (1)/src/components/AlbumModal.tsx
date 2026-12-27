import {Download, RefreshCw, Trash2, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {toDevanagari} from '../data/wedding';
import {
  type AlbumPhoto,
  buildDriveDownloadUrl,
  deleteAlbumPhoto,
  DRIVE_SCRIPT_URL,
  upgradeDriveImageUrl,
} from '../utils/albumStorage';

interface AlbumModalProps {
  photos: AlbumPhoto[];
  isSyncing: boolean;
  syncError: string;
  onRefresh: () => void;
  onClose: () => void;
  onDeleted: (id: string) => void;
}

export function AlbumModal({
  photos,
  isSyncing,
  syncError,
  onRefresh,
  onClose,
  onDeleted,
}: AlbumModalProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<AlbumPhoto | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedPhoto) {
          setSelectedPhoto(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, selectedPhoto]);

  const getGridSrc = (photo: AlbumPhoto) => photo.remoteUrl || photo.dataUrl;

  const getFullSrc = (photo: AlbumPhoto) => {
    if (photo.remoteUrl) {
      return upgradeDriveImageUrl(photo.remoteUrl, 2000);
    }
    return photo.dataUrl;
  };

  const handleDownload = (photo: AlbumPhoto) => {
    const link = document.createElement('a');
    if (photo.source === 'drive') {
      const url =
        photo.downloadUrl ||
        (photo.driveFileId ? buildDriveDownloadUrl(photo.driveFileId) : photo.remoteUrl || '');
      if (!url) return;
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.download = photo.name || 'vivah-photo.jpg';
    } else {
      link.href = photo.dataUrl;
      link.download = photo.name || 'vivah-photo.jpg';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = async (photo: AlbumPhoto) => {
    if (photo.source !== 'local') return;
    await deleteAlbumPhoto(photo.id);
    onDeleted(photo.id);
    if (selectedPhoto?.id === photo.id) {
      setSelectedPhoto(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="आठवणींचा अल्बम"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2f301e]/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88svh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#c9ab6f]/70 bg-[#fbf5e5] shadow-[0_28px_80px_rgba(20,15,6,0.4)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#c9ab6f]/45 bg-[#fdf8ec] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h3 className="font-display text-[1.5rem] text-[#3a2c15] sm:text-[1.75rem]">
              आठवणींचा अल्बम
            </h3>
            <p className="tabular-nums text-[0.84rem] text-[#574e36]">
              एकूण फोटो: {toDevanagari(photos.length)}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {DRIVE_SCRIPT_URL && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={isSyncing}
                aria-label="अल्बम रिफ्रेश करा"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#c9ab6f]/65 bg-[#fbf5e5] px-3.5 py-1.5 text-[0.84rem] font-medium whitespace-nowrap text-[#3a2c15] transition-colors hover:bg-[#f6eedb] disabled:cursor-wait disabled:opacity-65"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{isSyncing ? 'ताजे करत आहे...' : 'रिफ्रेश'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="अल्बम बंद करा"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c9ab6f]/65 bg-[#fbf5e5] text-[#3a2c15] transition-colors hover:bg-[#3a2c15] hover:text-[#fbf5e5]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {syncError && (
          <div
            role="alert"
            className="border-b border-[#d8b4b4] bg-[#fbefef] px-5 py-2.5 text-[0.84rem] text-[#8b2c2c] sm:px-6"
          >
            {syncError}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {isSyncing && photos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <RefreshCw className="h-6 w-6 animate-spin text-[#9e7d3b]" aria-hidden="true" />
              <p className="mt-3 text-[0.98rem] font-medium text-[#433f2b]">
                सामायिक अल्बममधील फोटो लोड होत आहेत...
              </p>
            </div>
          ) : photos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <p className="text-[1.05rem] font-medium text-[#433f2b]">
                अजून कोणताही फोटो जोडलेला नाही.
              </p>
              <p className="mt-1.5 text-[0.88rem] text-[#574e36]">
                लग्नातील खास क्षण शेअर करण्यासाठी फोटो अपलोड करा.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#c9ab6f]/45 bg-[#fdf8ec] shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    aria-label={`${photo.name} पूर्ण आकारात पहा`}
                    className="aspect-square w-full cursor-pointer overflow-hidden bg-[#f6eedb]"
                  >
                    <img
                      src={getGridSrc(photo)}
                      alt={photo.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </button>
                  <div className="flex items-center justify-between gap-2 px-3 py-2">
                    <span className="truncate text-[0.78rem] text-[#433f2b]">{photo.name}</span>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleDownload(photo)}
                        aria-label={`${photo.name} डाउनलोड करा`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#3a2c15] transition-colors hover:bg-[#e9dcc0]"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                      </button>
                      {photo.source === 'local' && (
                        <button
                          type="button"
                          onClick={() => void handleDelete(photo)}
                          aria-label={`${photo.name} हटवा`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#8b2c2c] transition-colors hover:bg-[#f4dddd]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full-size album photo viewer (=w2000 for Drive photos) */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="फोटो पूर्ण आकारात"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedPhoto(null);
          }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#1e1a12]/92 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-3 flex w-full max-w-4xl items-center justify-between gap-3 text-[#fbf5e5]"
          >
            <span className="truncate text-[0.92rem] font-medium">{selectedPhoto.name}</span>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => handleDownload(selectedPhoto)}
                aria-label={`${selectedPhoto.name} डाउनलोड करा`}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#c9ab6f]/55 bg-[#2f281a]/85 px-4 text-[0.84rem] font-medium whitespace-nowrap text-[#fbf5e5] transition-colors hover:bg-[#c9ab6f] hover:text-[#2f281a]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>डाउनलोड</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="पूर्ण दृश्य बंद करा"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#c9ab6f]/55 bg-[#2f281a]/85 text-[#fbf5e5] transition-colors hover:bg-[#c9ab6f] hover:text-[#2f281a]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <img
            src={getFullSrc(selectedPhoto)}
            alt={selectedPhoto.name}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[78svh] max-w-full rounded-xl border border-[#c9ab6f]/35 object-contain shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
          />
        </div>
      )}
    </div>
  );
}
