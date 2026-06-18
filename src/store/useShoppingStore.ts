import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

import type { ListItem, ShoppingList } from '../types'
import { LocalShoppingRepository } from '../repositories/localShoppingRepository'
import type { ShoppingRepository } from '../repositories/shoppingRepository'

// Repository – hier später gegen Supabase austauschbar.
const repo: ShoppingRepository = new LocalShoppingRepository()

/** Felder für einen neuen/bearbeiteten Artikel (ohne System-Felder). */
export type ItemDraft = Omit<ListItem, 'id' | 'createdAt'>

interface ShoppingState {
  lists: ShoppingList[]
  loading: boolean
  selectedListId: string | null

  load: () => Promise<void>
  selectList: (id: string | null) => void

  addList: (name: string, emoji: string) => void
  renameList: (listId: string, name: string, emoji?: string) => void
  removeList: (listId: string) => void

  addItem: (listId: string, draft: ItemDraft) => void
  updateItem: (listId: string, itemId: string, draft: ItemDraft) => void
  toggleDone: (listId: string, itemId: string) => void
  removeItem: (listId: string, itemId: string) => void
  archiveDone: (listId: string) => void
}

export const useShoppingStore = create<ShoppingState>((set, get) => {
  // Speichert den aktuellen Zustand und benachrichtigt die UI.
  const commit = (lists: ShoppingList[]) => {
    set({ lists })
    void repo.saveLists(lists)
  }

  const mapLists = (
    listId: string,
    fn: (list: ShoppingList) => ShoppingList,
  ): ShoppingList[] =>
    get().lists.map((l) => (l.id === listId ? fn(l) : l))

  return {
    lists: [],
    loading: true,
    selectedListId: null,

    load: async () => {
      set({ loading: true })
      const lists = await repo.loadLists()
      set({ lists, loading: false })
    },

    selectList: (id) => set({ selectedListId: id }),

    addList: (name, emoji) => {
      const list: ShoppingList = {
        id: uuidv4(),
        name,
        emoji,
        items: [],
        createdAt: new Date().toISOString(),
      }
      commit([...get().lists, list])
    },

    renameList: (listId, name, emoji) => {
      commit(
        mapLists(listId, (l) => ({ ...l, name, emoji: emoji ?? l.emoji })),
      )
    },

    removeList: (listId) => {
      commit(get().lists.filter((l) => l.id !== listId))
      if (get().selectedListId === listId) set({ selectedListId: null })
    },

    addItem: (listId, draft) => {
      const item: ListItem = {
        ...draft,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      }
      commit(mapLists(listId, (l) => ({ ...l, items: [...l.items, item] })))
    },

    updateItem: (listId, itemId, draft) => {
      commit(
        mapLists(listId, (l) => ({
          ...l,
          items: l.items.map((i) =>
            i.id === itemId ? { ...i, ...draft } : i,
          ),
        })),
      )
    },

    toggleDone: (listId, itemId) => {
      commit(
        mapLists(listId, (l) => ({
          ...l,
          items: l.items.map((i) =>
            i.id === itemId ? { ...i, done: !i.done } : i,
          ),
        })),
      )
    },

    removeItem: (listId, itemId) => {
      commit(
        mapLists(listId, (l) => ({
          ...l,
          items: l.items.filter((i) => i.id !== itemId),
        })),
      )
    },

    // Erledigte entfernen; wiederkehrende Produkte nur zurücksetzen.
    archiveDone: (listId) => {
      commit(
        mapLists(listId, (l) => ({
          ...l,
          items: l.items.flatMap((i) => {
            if (!i.done) return [i]
            if (i.isRecurring) return [{ ...i, done: false }]
            return []
          }),
        })),
      )
    },
  }
})
