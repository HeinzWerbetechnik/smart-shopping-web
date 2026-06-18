import type { ShoppingList } from '../types'

/**
 * Abstraktion über die Datenhaltung. Aktuell localStorage; später lässt sich
 * hier eine Supabase-Implementierung einhängen (Familien-Sharing + Sync),
 * ohne Store oder UI zu ändern.
 */
export interface ShoppingRepository {
  loadLists(): Promise<ShoppingList[]>
  saveLists(lists: ShoppingList[]): Promise<void>
}
