import type { PriceEntry } from '../types'

/** Vereinheitlicht Produktnamen als Schlüssel (Kleinbuchstaben, getrimmt). */
export function normalizeProduct(name: string): string {
  return name.trim().toLowerCase()
}

/**
 * Preise für ein Produkt: pro Laden nur der zuletzt erfasste Preis,
 * aufsteigend nach Preis sortiert (günstigster zuerst).
 */
export function pricesFor(entries: PriceEntry[], product: string): PriceEntry[] {
  const key = normalizeProduct(product)
  const latestByStore = new Map<string, PriceEntry>()
  for (const e of entries) {
    if (e.product !== key) continue
    const current = latestByStore.get(e.store)
    if (!current || e.date > current.date) latestByStore.set(e.store, e)
  }
  return [...latestByStore.values()].sort((a, b) => a.price - b.price)
}

/** Günstigster aktueller Preis für ein Produkt (oder null). */
export function cheapestFor(
  entries: PriceEntry[],
  product: string,
): PriceEntry | null {
  return pricesFor(entries, product)[0] ?? null
}

/** Formatiert einen Betrag als deutschen Euro-Preis, z. B. "0,95 €". */
export function formatPrice(value: number): string {
  return value.toLocaleString('de-DE', {
    style: 'currency',
    currency: 'EUR',
  })
}

/** Liest eine Preiseingabe wie "0,95" oder "1.09" als Zahl. */
export function parsePrice(input: string): number | null {
  const normalized = input.replace(/\s|€/g, '').replace(',', '.')
  const value = Number.parseFloat(normalized)
  return Number.isFinite(value) && value >= 0 ? value : null
}
