import { useState } from 'react'

import { useShoppingStore } from '../store/useShoppingStore'
import { listProgress } from '../lib/items'

const EMOJIS = ['🛒', '🥦', '🍎', '🧀', '🧴', '💊', '🔨', '🐾']

/** Startbildschirm: Übersicht aller Einkaufslisten (Modul 1). */
export function ListsOverview() {
  const lists = useShoppingStore((s) => s.lists)
  const selectList = useShoppingStore((s) => s.selectList)
  const addList = useShoppingStore((s) => s.addList)

  const [showDialog, setShowDialog] = useState(false)
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('🛒')

  const create = () => {
    const trimmed = name.trim()
    if (!trimmed) return
    addList(trimmed, emoji)
    setName('')
    setEmoji('🛒')
    setShowDialog(false)
  }

  return (
    <div className="screen">
      <header className="app-bar">
        <h1>Meine Einkaufslisten</h1>
      </header>

      {lists.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">🛒</div>
          <p>Noch keine Einkaufslisten.</p>
          <p className="muted">Lege deine erste Liste an – z. B. Rewe oder Lidl.</p>
        </div>
      ) : (
        <div className="list-cards">
          {lists.map((list) => {
            const open = list.items.filter((i) => !i.done).length
            const done = list.items.length - open
            return (
              <button
                key={list.id}
                className="list-card"
                onClick={() => selectList(list.id)}
              >
                <span className="list-emoji">{list.emoji}</span>
                <span className="list-card-body">
                  <span className="list-card-title">{list.name}</span>
                  <span className="progress-track">
                    <span
                      className="progress-fill"
                      style={{ width: `${listProgress(list) * 100}%` }}
                    />
                  </span>
                  <span className="muted">
                    {list.items.length === 0
                      ? 'Noch keine Artikel'
                      : `${open} offen · ${done} erledigt`}
                  </span>
                </span>
                <span className="chevron">›</span>
              </button>
            )
          })}
        </div>
      )}

      <button className="fab" onClick={() => setShowDialog(true)}>
        + Neue Liste
      </button>

      {showDialog && (
        <div className="sheet-backdrop" onClick={() => setShowDialog(false)}>
          <div
            className="sheet"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="sheet-handle" />
            <h2>Neue Liste</h2>
            <label className="field">
              <span>Name</span>
              <input
                autoFocus
                value={name}
                placeholder="z. B. Rewe, Baumarkt, Apotheke"
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && create()}
              />
            </label>
            <div className="emoji-row">
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  className={`emoji-chip${emoji === e ? ' active' : ''}`}
                  onClick={() => setEmoji(e)}
                >
                  {e}
                </button>
              ))}
            </div>
            <div className="sheet-actions">
              <button className="btn-text" onClick={() => setShowDialog(false)}>
                Abbrechen
              </button>
              <button className="btn-primary" onClick={create}>
                Erstellen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
