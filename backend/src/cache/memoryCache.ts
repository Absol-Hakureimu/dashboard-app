interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

// Caché en memoria muy simple. Suficiente para un proyecto de portafolio;
// en producción real se reemplazaría por Redis para soportar múltiples instancias.
class MemoryCache {
  private store = new Map<string, CacheEntry<unknown>>();

  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }

    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs: number): void {
    this.store.set(key, { value, expiresAt: Date.now() + ttlMs });
  }
}

export const cache = new MemoryCache();
