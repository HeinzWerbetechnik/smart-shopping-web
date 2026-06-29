import type { PriceEntry } from '../types'
import type { PriceRepository } from './priceRepository'

const STORAGE_KEY = 'price_book_v1'

/** Lokale Persistenz der Preise via localStorage. */
export class LocalPriceRepository implements PriceRepository {
  async loadEntries(): Promise<PriceEntry[]> {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    try {
      return JSON.parse(raw) as PriceEntry[]
    } catch {
      return []
    }
  }

  async saveEntries(entries: PriceEntry[]): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }
}
