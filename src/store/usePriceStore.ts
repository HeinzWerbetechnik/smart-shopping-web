import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'

import type { PriceEntry, Store } from '../types'
import { normalizeProduct } from '../lib/prices'
import { LocalPriceRepository } from '../repositories/localPriceRepository'
import type { PriceRepository } from '../repositories/priceRepository'

const repo: PriceRepository = new LocalPriceRepository()

interface PriceState {
  entries: PriceEntry[]
  loaded: boolean
  load: () => Promise<void>
  /** Setzt/aktualisiert den Preis eines Produkts für einen Laden. */
  addPrice: (product: string, store: Store, price: number) => void
  removePrice: (id: string) => void
}

export const usePriceStore = create<PriceState>((set, get) => {
  const commit = (entries: PriceEntry[]) => {
    set({ entries })
    void repo.saveEntries(entries)
  }

  return {
    entries: [],
    loaded: false,

    load: async () => {
      const entries = await repo.loadEntries()
      set({ entries, loaded: true })
    },

    addPrice: (product, store, price) => {
      const entry: PriceEntry = {
        id: uuidv4(),
        product: normalizeProduct(product),
        store,
        price,
        date: new Date().toISOString(),
      }
      commit([...get().entries, entry])
    },

    removePrice: (id) => {
      commit(get().entries.filter((e) => e.id !== id))
    },
  }
})
