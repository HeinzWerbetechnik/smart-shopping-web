import { PRIORITY_COLORS, type ListItem } from '../types'

interface Props {
  item: ListItem
  onToggle: () => void
  onEdit: () => void
  onDelete: () => void
}

function formatDue(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })
}

/** Eine Artikelzeile in der Detailansicht. */
export function ListItemRow({ item, onToggle, onEdit, onDelete }: Props) {
  const subtitle = [
    item.quantity || null,
    item.dueDate ? `fällig ${formatDue(item.dueDate)}` : null,
    item.note || null,
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <div className={`item-row${item.done ? ' done' : ''}`}>
      <input
        type="checkbox"
        checked={item.done}
        onChange={onToggle}
        aria-label={`${item.name} erledigt`}
      />
      <div className="item-main" onClick={onEdit}>
        <div className="item-name">{item.name}</div>
        {subtitle && <div className="item-sub">{subtitle}</div>}
      </div>
      <div className="item-flags">
        {item.isRecurring && <span title="Wiederkehrend">🔁</span>}
        {item.isFavorite && <span title="Favorit">⭐</span>}
        {item.priority !== 'normal' && (
          <span
            className="priority-dot"
            style={{ background: PRIORITY_COLORS[item.priority] }}
          />
        )}
      </div>
      <button className="icon-btn" onClick={onDelete} aria-label="Löschen">
        🗑️
      </button>
    </div>
  )
}
