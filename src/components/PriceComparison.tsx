import { useState } from 'react'

import { STORES, type Store } from '../types'
import { usePriceStore } from '../store/usePriceStore'
import { formatPrice, parsePrice, pricesFor } from '../lib/prices'

interface Props {
  productName: string
}

/** Zeigt die erfassten Preise eines Produkts je Laden + Eingabe neuer Preise. */
export function PriceComparison({ productName }: Props) {
  const entries = usePriceStore((s) => s.entries)
  const addPrice = usePriceStore((s) => s.addPrice)
  const removePrice = usePriceStore((s) => s.removePrice)

  const [store, setStore] = useState<Store>('Penny')
  const [priceText, setPriceText] = useState('')
  const [error, setError] = useState<string | null>(null)

  const name = productName.trim()
  const prices = name ? pricesFor(entries, name) : []

  const submit = () => {
    const value = parsePrice(priceText)
    if (value === null) {
      setError('Bitte einen gültigen Preis eingeben (z. B. 0,95)')
      return
    }
    addPrice(name, store, value)
    setPriceText('')
    setError(null)
  }

  if (!name) return null

  return (
    <div className="price-compare">
      <span className="field-label">Preisvergleich</span>

      {prices.length === 0 ? (
        <p className="muted price-empty">
          Noch keine Preise erfasst. Trage unten den ersten ein.
        </p>
      ) : (
        <ul className="price-list">
          {prices.map((p, idx) => (
            <li key={p.id} className={`price-row${idx === 0 ? ' cheapest' : ''}`}>
              <span className="price-store">{p.store}</span>
              <span className="price-value">{formatPrice(p.price)}</span>
              {idx === 0 && <span className="badge-cheapest">günstigster</span>}
              <button
                type="button"
                className="icon-btn price-del"
                aria-label="Preis entfernen"
                onClick={() => removePrice(p.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="price-add">
        <select
          value={store}
          onChange={(e) => setStore(e.target.value as Store)}
          aria-label="Laden"
        >
          {STORES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          inputMode="decimal"
          placeholder="z. B. 0,95"
          value={priceText}
          onChange={(e) => setPriceText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          aria-label="Preis"
        />
        <button type="button" className="btn-primary price-add-btn" onClick={submit}>
          + Preis
        </button>
      </div>
      {error && <p className="price-error">{error}</p>}
    </div>
  )
}
