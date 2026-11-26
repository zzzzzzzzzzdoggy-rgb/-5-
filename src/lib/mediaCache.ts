import { getMediaFromFirestore } from './firebase';

const memoryCache = new Map<string, string>();
const inflightCache = new Map<string, Promise<string | null>>();

const IDB_NAME = 'wonder_beetle_media_cache_v1';
const IDB_STORE = 'media';

export function extractMediaId(src?: string | null): string | null {
  if (!src || typeof src !== 'string') return null;

  if (src.startsWith('media://')) {
    const id = src.slice('media://'.length).trim();
    return /^[a-zA-Z0-9_-]{1,128}$/.test(id) ? id : null;
  }

  const midMatch = src.match(/[?&]mid=([a-zA-Z0-9_-]{1,128})/);
  if (midMatch && midMatch[1]) {
    return midMatch[1];
  }

  return null;
}

export function getCachedMediaSync(src?: string | null): string | null {
  if (!src) return null;
  const mediaId = extractMediaId(src);
  if (mediaId && memoryCache.has(mediaId)) {
    return memoryCache.get(mediaId) || null;
  }
  if (memoryCache.has(src)) {
    return memoryCache.get(src) || null;
  }
  return null;
}

function openMediaDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readFromIndexedDb(mediaId: string): Promise<string | null> {
  const db = await openMediaDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(mediaId);
      req.onsuccess = () => {
        resolve(typeof req.result === 'string' ? req.result : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeToIndexedDb(mediaId: string, dataUrl: string): Promise<void> {
  const db = await openMediaDb();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(dataUrl, mediaId);
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function cacheMediaDataUrl(srcOrId: string, dataUrl: string): void {
  if (!srcOrId || !dataUrl) return;
  const mediaId = extractMediaId(srcOrId) || srcOrId;
  memoryCache.set(mediaId, dataUrl);
  memoryCache.set(srcOrId, dataUrl);
  void writeToIndexedDb(mediaId, dataUrl);
}

export async function resolveMediaUrl(src?: string | null): Promise<string | null> {
  if (!src) return null;
  const mediaId = extractMediaId(src);
  if (!mediaId) return null;

  if (memoryCache.has(mediaId)) {
    return memoryCache.get(mediaId) || null;
  }

  const existingInflight = inflightCache.get(mediaId);
  if (existingInflight) {
    return existingInflight;
  }

  const promise = (async () => {
    try {
      const cachedIdb = await readFromIndexedDb(mediaId);
      if (cachedIdb) {
        memoryCache.set(mediaId, cachedIdb);
        return cachedIdb;
      }

      const cloudDoc = await getMediaFromFirestore(mediaId);
      if (cloudDoc?.dataUrl) {
        memoryCache.set(mediaId, cloudDoc.dataUrl);
        void writeToIndexedDb(mediaId, cloudDoc.dataUrl);
        return cloudDoc.dataUrl;
      }

      return null;
    } finally {
      inflightCache.delete(mediaId);
    }
  })();

  inflightCache.set(mediaId, promise);
  return promise;
}
