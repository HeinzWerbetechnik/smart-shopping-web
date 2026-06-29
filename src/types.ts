// Datenmodelle und Aufzählungen für Modul 1 (Einkaufslisten).

export type Priority = 'low' | 'normal' | 'high'

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Niedrig',
  normal: 'Normal',
  high: 'Hoch',
}

// Höhere Priorität zuerst → für die Sortierung.
export const PRIORITY_RANK: Record<Priority, number> = {
  high: 0,
  normal: 1,
  low: 2,
}

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: '#9e9e9e',
  normal: '#607d8b',
  high: '#e53935',
}

export type ItemCategory =
  | 'lebensmittel'
  | 'obstGemuese'
  | 'getraenke'
  | 'tiefkuehl'
  | 'haushalt'
  | 'drogerie'
  | 'baumarkt'
  | 'sonstiges'

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  lebensmittel: 'Lebensmittel',
  obstGemuese: 'Obst & Gemüse',
  getraenke: 'Getränke',
  tiefkuehl: 'Tiefkühl',
  haushalt: 'Haushalt',
  drogerie: 'Drogerie',
  baumarkt: 'Baumarkt',
  sonstiges: 'Sonstiges',
}

export const CATEGORY_ICONS: Record<ItemCategory, string> = {
  lebensmittel: '🍞',
  obstGemuese: '🥦',
  getraenke: '🥤',
  tiefkuehl: '❄️',
  haushalt: '🧹',
  drogerie: '🧴',
  baumarkt: '🔨',
  sonstiges: '📦',
}

// Reihenfolge der Kategorie-Abschnitte in der Detailansicht.
export const CATEGORY_ORDER: ItemCategory[] = [
  'lebensmittel',
  'obstGemuese',
  'getraenke',
  'tiefkuehl',
  'haushalt',
  'drogerie',
  'baumarkt',
  'sonstiges',
]

export interface ListItem {
  id: string
  name: string
  /** Freitext-Menge, z. B. "1 L", "500 g", "2x". */
  quantity: string
  done: boolean
  priority: Priority
  category: ItemCategory
  note?: string
  /** ISO-Datum (yyyy-mm-dd) oder undefined. */
  dueDate?: string
  isFavorite: boolean
  /** Wiederkehrendes Produkt – bleibt nach Archivierung erhalten. */
  isRecurring: boolean
  createdAt: string
}

export interface ShoppingList {
  id: string
  name: string
  emoji: string
  items: ListItem[]
  createdAt: string
}

// --- Preisvergleich (eigene Preis-Datenbank) ---

/** Auswählbare Läden für den Preisvergleich. */
export const STORES = [
  'Penny',
  'Netto',
  'Rewe',
  'Aldi',
  'Lidl',
  'Edeka',
  'Kaufland',
  'dm',
  'Rossmann',
  'Sonstiges',
] as const

export type Store = (typeof STORES)[number]

/** Ein erfasster Preis für ein Produkt in einem bestimmten Laden. */
export interface PriceEntry {
  id: string
  /** normalisierter Produktname (Kleinbuchstaben, getrimmt) als Schlüssel */
  product: string
  store: Store
  price: number
  /** ISO-Zeitstempel der Erfassung */
  date: string
}
