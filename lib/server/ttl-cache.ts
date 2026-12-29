/**
 * Server-side in-memory TTL cache with in-flight request deduplication.
 * Prevents duplicate upstream crawls when concurrent requests hit the same key.
 */
export class TtlDedupCache<T> {
  private readonly cache = new Map<string, { data: T; expiresAt: number }>();
  private readonly inFlight = new Map<string, Promise<T>>();

  constructor(
    private readonly ttlMs: number,
    private readonly maxEntries = 200,
  ) {}

  async getOrFetch(key: string, fetcher: () => Promise<T>): Promise<T> {
    const now = Date.now();
    const cached = this.cache.get(key);
    if (cached && cached.expiresAt > now) {
      return cached.data;
    }

    const pending = this.inFlight.get(key);
    if (pending) return pending;

    const task = (async () => {
      const data = await fetcher();
      if (this.cache.size >= this.maxEntries) {
        const oldestKey = this.cache.keys().next().value;
        if (oldestKey !== undefined) {
          this.cache.delete(oldestKey);
        }
      }
      this.cache.set(key, {
        data,
        expiresAt: Date.now() + this.ttlMs,
      });
      return data;
    })();

    this.inFlight.set(key, task);
    try {
      return await task;
    } finally {
      this.inFlight.delete(key);
    }
  }
}
