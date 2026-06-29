import { useState } from 'react'

import {
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  PRIORITY_LABELS,
  type ItemCategory,
  type ListItem,
  type Priority,
} from '../types'
import { useShoppingStore, type ItemDraft } from '../store/useShoppingStore'
import { PriceComparison } from './PriceComparison'

interface Props {
  listId: string
  existing: ListItem | null
  onClose: () => void
}

const PRIORITIES: Priority[] = ['low', 'normal', 'high']

/** Modal zum Anlegen oder Bearbeiten eines Artikels (Modul 1). */
export function ItemEditor({ listId, existing, onClose }: Props) {
  const addItem = useShoppingStore((s) => s.addItem)
  const updateItem = useShoppingStore((s) => s.updateItem)

  const [name, setName] = useState(existing?.name ?? '')
  const [quantity, setQuantity] = useState(existing?.quantity ?? '')
  const [category, setCategory] = useState<ItemCategory>(
    existing?.category ?? 'lebensmittel',
  )
  const [priority, setPriority] = useState<Priority>(
    existing?.priority ?? 'normal',
  )
  const [note, setNote] = useState(existing?.note ?? '')
  const [dueDate, setDueDate] = useState(existing?.dueDate ?? '')
  const [isFavorite, setIsFavorite] = useState(existing?.isFavorite ?? false)
  const [isRecurring, setIsRecurring] = useState(existing?.isRecurring ?? false)

  const save = () => {
    const trimmed = name.trim()
    if (!trimmed) return
    const draft: ItemDraft = {
      name: trimmed,
      quantity: quantity.trim(),
      done: existing?.done ?? false,
      priority,
      category,
      note: note.trim() || undefined,
      dueDate: dueDate || undefined,
      isFavorite,
      isRecurring,
    }
    if (existing) updateItem(listId, existing.id, draft)
    else addItem(listId, draft)
    onClose()
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className="sheet"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="sheet-handle" />
        <h2>{existing ? 'Artikel bearbeiten' : 'Artikel hinzufügen'}</h2>

        <label className="field">
          <span>Artikelname</span>
          <input
            autoFocus
            value={name}
            placeholder="z. B. Milch"
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && save()}
          />
        </label>

        <label className="field">
          <span>Menge</span>
          <input
            value={quantity}
            placeholder="z. B. 1 L, 500 g, 2x"
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Kategorie</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ItemCategory)}
          >
            {CATEGORY_ORDER.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_ICONS[c]} {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </label>

        <div className="field">
          <span>Priorität</span>
          <div className="segmented">
            {PRIORITIES.map((p) => (
              <button
                key={p}
                type="button"
                className={priority === p ? 'active' : ''}
                onClick={() => setPriority(p)}
              >
                {PRIORITY_LABELS[p]}
              </button>
            ))}
          </div>
        </div>

        <label className="field">
          <span>Notiz (optional)</span>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </label>

        <label className="field">
          <span>Fälligkeitsdatum (optional)</span>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>

        <label className="switch">
          <input
            type="checkbox"
            checked={isFavorite}
            onChange={(e) => setIsFavorite(e.target.checked)}
          />
          <span>⭐ Favorit</span>
        </label>

        <label className="switch">
          <input
            type="checkbox"
            checked={isRecurring}
            onChange={(e) => setIsRecurring(e.target.checked)}
          />
          <span>🔁 Wiederkehrendes Produkt</span>
        </label>

        <PriceComparison productName={name} />

        <div className="sheet-actions">
          <button className="btn-text" onClick={onClose}>
            Abbrechen
          </button>
          <button className="btn-primary" onClick={save}>
            Speichern
          </button>
        </div>
      </div>
    </div>
  )
}
