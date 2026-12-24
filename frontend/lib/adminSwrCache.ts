interface CacheEntry<T = any> {
  data: T;
  fetchedAt: number;
}

const ADMIN_CACHE_TTL_MS = 60_000;
const memoryCache = new Map<string, CacheEntry>();
const inFlight = new Map<string, Promise<any>>();

export function getCachedAdminJson<T = any>(url: string): T | null {
  const entry = memoryCache.get(url);
  if (!entry) return null;
  return entry.data as T;
}

export async function fetchAdminJsonWithCache<T = any>(
  url: string,
  options?: { force?: boolean; init?: RequestInit }
): Promise<T | null> {
  const now = Date.now();
  const existing = memoryCache.get(url);
  if (!options?.force && existing && now - existing.fetchedAt < ADMIN_CACHE_TTL_MS) {
    return existing.data as T;
  }

  const pending = inFlight.get(url);
  if (pending && !options?.force) {
    return pending as Promise<T | null>;
  }

  const req = fetch(url, options?.init)
    .then(async (res) => {
      if (!res.ok) return null;
      const json = await res.json();
      memoryCache.set(url, { data: json, fetchedAt: Date.now() });
      return json as T;
    })
    .catch(() => null)
    .finally(() => {
      inFlight.delete(url);
    });

  inFlight.set(url, req);
  return req;
}

export function prefetchAdminJson(url: string): void {
  if (typeof window === 'undefined') return;
  const existing = memoryCache.get(url);
  if (existing && Date.now() - existing.fetchedAt < ADMIN_CACHE_TTL_MS) return;
  if (inFlight.has(url)) return;
  void fetchAdminJsonWithCache(url);
}

export function invalidateAdminCache(urlPrefix?: string): void {
  if (!urlPrefix) {
    memoryCache.clear();
    return;
  }
  for (const key of Array.from(memoryCache.keys())) {
    if (key.startsWith(urlPrefix)) {
      memoryCache.delete(key);
    }
  }
}
