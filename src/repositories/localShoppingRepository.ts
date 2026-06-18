import type { ShoppingList } from '../types'
import type { ShoppingRepository } from './shoppingRepository'

const STORAGE_KEY = 'shopping_lists_v1'

/** Lokale Persistenz via localStorage. Funktioniert offline im Browser. */
export class LocalShoppingRepository implements ShoppingRepository {
  async loadLists(): Promise<ShoppingList[]> {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    try {
      return JSON.parse(raw) as ShoppingList[]
    } catch {
      return []
    }
  }

  async saveLists(lists: ShoppingList[]): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lists))
  }
}
