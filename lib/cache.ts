type CacheEntry = { etag: string; payload: any; expiresAt: number };

const TTL_MS = parseInt(process.env.CACHE_TTL_MS ?? '', 10) || 300_000; // 5 min
const store = new Map<string, CacheEntry>();

export function cacheGet(key: string): CacheEntry | undefined {
  const hit = store.get(key);
  if (!hit) return;
  if (Date.now() > hit.expiresAt) {
    store.delete(key);
    return;
  }
  return hit;
}

export function cacheSet(key: string, etag: string, payload: any) {
  store.set(key, { etag, payload, expiresAt: Date.now() + TTL_MS });
}

export function cacheKey(parts: Record<string, string | undefined>) {
  return Object.entries(parts)
    .sort(([a],[b]) => a.localeCompare(b))
    .map(([k,v]) => `${k}=${v ?? ''}`).join('&');
}
