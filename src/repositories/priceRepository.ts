import type { PriceEntry } from '../types'

/** Datenhaltung der Preis-Datenbank (lokal; später Supabase). */
export interface PriceRepository {
  loadEntries(): Promise<PriceEntry[]>
  saveEntries(entries: PriceEntry[]): Promise<void>
}
