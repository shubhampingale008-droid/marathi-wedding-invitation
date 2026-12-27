export interface AlbumPhoto {
  id: string;
  driveFileId?: string;
  name: string;
  size?: number;
  mimeType: string;
  dataUrl: string;
  createdAt: number;
  source: 'local' | 'drive';
  remoteUrl?: string;
  downloadUrl?: string;
}

interface DriveFileEntry {
  id?: string | number;
  name?: string;
  fileName?: string;
  url?: string;
  downloadUrl?: string;
  mimeType?: string;
  size?: number | string;
  createdAt?: string | number;
}

interface DriveListResponse {
  ok?: boolean;
  files?: DriveFileEntry[];
  error?: string;
  message?: string;
}

interface DriveUploadResponse {
  ok?: boolean;
  id?: string | number;
  fileId?: string | number;
  url?: string;
  fileUrl?: string;
  downloadUrl?: string;
  error?: string;
  message?: string;
}

const DB_NAME = 'rutuja_aditya_wedding_album';
const STORE_NAME = 'photos';
const DB_VERSION = 1;

export const DRIVE_FOLDER_ID = '1KVEQArzr9pSHRk_zu4E8P4BaqAD8VdSy';
export const DRIVE_SCRIPT_URL =
  (import.meta.env.VITE_DRIVE_SCRIPT_URL as string | undefined)?.trim() || '';

export function buildDriveViewUrl(id: string, width = 1200): string {
  return `https://lh3.googleusercontent.com/d/${encodeURIComponent(id)}=w${width}`;
}

export function buildDriveDownloadUrl(id: string): string {
  return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`;
}

export function upgradeDriveImageUrl(url: string, targetWidth = 2000): string {
  if (!url) return url;
  if (url.includes('lh3.googleusercontent.com/')) {
    if (/=w\d+/.test(url)) {
      return url.replace(/=w\d+/, `=w${targetWidth}`);
    }
    if (/=s\d+/.test(url)) {
      return url.replace(/=s\d+/, `=w${targetWidth}`);
    }
    return `${url}=w${targetWidth}`;
  }
  return url;
}

function normalizeUrlKey(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  return trimmed.replace(/=(w|s)\d+$/i, '');
}

function parseCreatedAt(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === 'string' && value.trim()) {
    const parsed = Date.parse(value);
    if (!Number.isNaN(parsed)) return parsed;
    const asNum = Number(value);
    if (Number.isFinite(asNum)) return asNum;
  }
  return Date.now();
}

function parseAppsScriptResponse<T>(rawText: string, contentType: string | null, status: number): T {
  const trimmed = rawText.trim();
  const looksLikeHtml =
    (contentType !== null && contentType.toLowerCase().includes('text/html')) ||
    /^<!doctype\s+html/i.test(trimmed) ||
    /^<html[\s>]/i.test(trimmed) ||
    /^<head[\s>]/i.test(trimmed) ||
    /^<body[\s>]/i.test(trimmed);

  if (looksLikeHtml) {
    throw new Error(
      'Apps Script ने JSON ऐवजी HTML प्रतिसाद दिला. कृपया वेब अ‍ॅपची परवानगी "Anyone" आणि योग्य Deployment URL तपासा.',
    );
  }

  if (!trimmed) {
    throw new Error(`Apps Script कडून रिकामा प्रतिसाद मिळाला (HTTP ${status}).`);
  }

  try {
    return JSON.parse(trimmed) as T;
  } catch {
    throw new Error(
      `Apps Script कडून अवैध JSON प्रतिसाद मिळाला (HTTP ${status}). कृपया Deployment तपासा.`,
    );
  }
}

export function mergeAndDedupePhotos(
  drivePhotos: AlbumPhoto[],
  localPhotos: AlbumPhoto[],
): AlbumPhoto[] {
  const merged: AlbumPhoto[] = [];
  const seenIds = new Set<string>();
  const seenDriveIds = new Set<string>();
  const seenRemoteUrls = new Set<string>();
  const seenNameSize = new Set<string>();

  const registerAndAdd = (photo: AlbumPhoto) => {
    const idKey = photo.id.trim();
    const driveIdKey = photo.driveFileId?.trim() || null;
    const urlKey = normalizeUrlKey(photo.remoteUrl);
    const hasSize = typeof photo.size === 'number' && Number.isFinite(photo.size) && photo.size > 0;
    const nameSizeKey =
      photo.name && hasSize ? `${photo.name.trim().toLowerCase()}::${photo.size}` : null;

    if (idKey && seenIds.has(idKey)) return;
    if (driveIdKey && seenDriveIds.has(driveIdKey)) return;
    if (urlKey && seenRemoteUrls.has(urlKey)) return;
    if (nameSizeKey && seenNameSize.has(nameSizeKey)) return;

    if (idKey) seenIds.add(idKey);
    if (driveIdKey) seenDriveIds.add(driveIdKey);
    if (urlKey) seenRemoteUrls.add(urlKey);
    if (nameSizeKey) seenNameSize.add(nameSizeKey);

    merged.push(photo);
  };

  // Drive photos take precedence over local cached/fallback copies
  for (const photo of drivePhotos) {
    registerAndAdd(photo);
  }
  for (const photo of localPhotos) {
    registerAndAdd(photo);
  }

  return merged.sort((a, b) => b.createdAt - a.createdAt);
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {keyPath: 'id'});
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB उघडताना त्रुटी आली'));
  });
}

export async function getAlbumPhotos(): Promise<AlbumPhoto[]> {
  try {
    const db = await openDb();
    return await new Promise<AlbumPhoto[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const items = (req.result as AlbumPhoto[]).sort((a, b) => b.createdAt - a.createdAt);
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveAlbumPhoto(photo: AlbumPhoto): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(photo);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteAlbumPhoto(id: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listDriveAlbumPhotos(): Promise<AlbumPhoto[]> {
  if (!DRIVE_SCRIPT_URL) return [];

  const sep = DRIVE_SCRIPT_URL.includes('?') ? '&' : '?';
  const requestUrl = `${DRIVE_SCRIPT_URL}${sep}_t=${Date.now()}`;

  const response = await fetch(requestUrl, {
    method: 'GET',
    redirect: 'follow',
  });

  const rawText = await response.text();
  const payload = parseAppsScriptResponse<DriveListResponse>(
    rawText,
    response.headers.get('content-type'),
    response.status,
  );

  if (!response.ok || payload.ok === false || payload.error) {
    throw new Error(
      payload.error ||
        payload.message ||
        `Drive मधील फोटो मिळवता आले नाहीत (HTTP ${response.status}).`,
    );
  }

  const entries = Array.isArray(payload.files) ? payload.files : [];
  return entries
    .filter((entry) => entry && entry.id !== undefined && String(entry.id).trim() !== '')
    .map((entry) => {
      const driveId = String(entry.id).trim();
      const rawSize = typeof entry.size === 'string' ? Number(entry.size) : entry.size;
      const size = typeof rawSize === 'number' && Number.isFinite(rawSize) && rawSize > 0 ? rawSize : undefined;
      const remoteUrl = (entry.url && entry.url.trim()) || buildDriveViewUrl(driveId, 1200);
      const downloadUrl =
        (entry.downloadUrl && entry.downloadUrl.trim()) || buildDriveDownloadUrl(driveId);

      return {
        id: driveId,
        driveFileId: driveId,
        name: (entry.name || entry.fileName || 'vivah-photo.jpg').trim(),
        size,
        mimeType: entry.mimeType || 'image/jpeg',
        dataUrl: '',
        createdAt: parseCreatedAt(entry.createdAt),
        source: 'drive' as const,
        remoteUrl,
        downloadUrl,
      };
    });
}

function readFileAsDataUrl(file: File, onProgress?: (pct: number) => void): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.min(70, Math.round((event.loaded / event.total) * 70)));
      }
    };
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('फाइल वाचता आली नाही'));
    reader.readAsDataURL(file);
  });
}

export async function uploadGuestPhoto(
  file: File,
  onProgress: (pct: number) => void,
): Promise<AlbumPhoto> {
  onProgress(10);
  const dataUrl = await readFileAsDataUrl(file, onProgress);
  const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
  const mimeType = file.type || 'image/jpeg';

  if (DRIVE_SCRIPT_URL) {
    onProgress(78);
    const response = await fetch(DRIVE_SCRIPT_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify({
        folderId: DRIVE_FOLDER_ID,
        name: file.name,
        fileName: file.name,
        mimeType,
        base64,
      }),
    });

    const rawText = await response.text();
    const payload = parseAppsScriptResponse<DriveUploadResponse>(
      rawText,
      response.headers.get('content-type'),
      response.status,
    );

    if (!response.ok || payload.ok === false || payload.error) {
      throw new Error(
        payload.error ||
          payload.message ||
          `Drive वर फोटो अपलोड करता आला नाही (HTTP ${response.status}).`,
      );
    }

    const rawId = payload.id ?? payload.fileId;
    const driveFileId = rawId !== undefined && String(rawId).trim() !== '' ? String(rawId).trim() : '';

    if (!driveFileId && !payload.url && !payload.fileUrl) {
      throw new Error('Apps Script ने फोटोचा ID किंवा URL परत पाठवला नाही.');
    }

    const remoteUrl =
      (payload.url && payload.url.trim()) ||
      (payload.fileUrl && payload.fileUrl.trim()) ||
      (driveFileId ? buildDriveViewUrl(driveFileId, 1200) : undefined);

    const downloadUrl =
      (payload.downloadUrl && payload.downloadUrl.trim()) ||
      (driveFileId ? buildDriveDownloadUrl(driveFileId) : undefined);

    const photoId = driveFileId || `drive_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const drivePhoto: AlbumPhoto = {
      id: photoId,
      driveFileId: driveFileId || undefined,
      name: file.name,
      size: file.size,
      mimeType,
      dataUrl: remoteUrl ? '' : dataUrl,
      createdAt: Date.now(),
      source: 'drive',
      remoteUrl,
      downloadUrl,
    };

    try {
      await saveAlbumPhoto(drivePhoto);
    } catch {
      // Ignore local cache write failure if Drive upload itself succeeded
    }

    onProgress(100);
    return drivePhoto;
  }

  onProgress(86);
  const localPhoto: AlbumPhoto = {
    id: `photo_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    size: file.size,
    mimeType,
    dataUrl,
    createdAt: Date.now(),
    source: 'local',
  };
  await saveAlbumPhoto(localPhoto);
  await new Promise((r) => setTimeout(r, 220));
  onProgress(100);
  return localPhoto;
}
