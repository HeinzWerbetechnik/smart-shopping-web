import { useState } from 'react'

import { useShoppingStore } from '../store/useShoppingStore'
import { groupByCategory } from '../lib/items'
import { CATEGORY_ICONS, CATEGORY_LABELS, type ListItem } from '../types'
import { ListItemRow } from './ListItemRow'
import { ItemEditor } from './ItemEditor'

interface Props {
  listId: string
}

/** Detailansicht einer Liste: Artikel nach Kategorie gruppiert (Modul 1). */
export function ListDetail({ listId }: Props) {
  const list = useShoppingStore((s) => s.lists.find((l) => l.id === listId))
  const selectList = useShoppingStore((s) => s.selectList)
  const toggleDone = useShoppingStore((s) => s.toggleDone)
  const removeItem = useShoppingStore((s) => s.removeItem)
  const removeList = useShoppingStore((s) => s.removeList)
  const archiveDone = useShoppingStore((s) => s.archiveDone)

  const [editing, setEditing] = useState<ListItem | null>(null)
  const [showEditor, setShowEditor] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  if (!list) {
    selectList(null)
    return null
  }

  const groups = groupByCategory(list.items)

  const openEditor = (item: ListItem | null) => {
    setEditing(item)
    setShowEditor(true)
  }

  const deleteList = () => {
    if (confirm(`Liste „${list.name}" mit allen Artikeln löschen?`)) {
      removeList(list.id)
    }
  }

  return (
    <div className="screen">
      <header className="app-bar">
        <button
          className="icon-btn"
          onClick={() => selectList(null)}
          aria-label="Zurück"
        >
          ‹
        </button>
        <h1>
          {list.emoji} {list.name}
        </h1>
        <div className="menu-wrap">
          <button
            className="icon-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menü"
          >
            ⋮
          </button>
          {menuOpen && (
            <div className="menu" onMouseLeave={() => setMenuOpen(false)}>
              <button
                onClick={() => {
                  archiveDone(list.id)
                  setMenuOpen(false)
                }}
              >
                🗂️ Erledigte archivieren
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false)
                  deleteList()
                }}
              >
                🗑️ Liste löschen
              </button>
            </div>
          )}
        </div>
      </header>

      {list.items.length === 0 ? (
        <div className="empty">
          <p className="muted">Noch keine Artikel – tippe auf „+ Artikel".</p>
        </div>
      ) : (
        <div className="groups">
          {groups.map(({ category, items }) => (
            <section key={category} className="group">
              <h3 className="group-title">
                {CATEGORY_ICONS[category]} {CATEGORY_LABELS[category]}
              </h3>
              {items.map((item) => (
                <ListItemRow
                  key={item.id}
                  item={item}
                  onToggle={() => toggleDone(list.id, item.id)}
                  onEdit={() => openEditor(item)}
                  onDelete={() => removeItem(list.id, item.id)}
                />
              ))}
            </section>
          ))}
        </div>
      )}

      <button className="fab" onClick={() => openEditor(null)}>
        + Artikel
      </button>

      {showEditor && (
        <ItemEditor
          listId={list.id}
          existing={editing}
          onClose={() => setShowEditor(false)}
        />
      )}
    </div>
  )
}
