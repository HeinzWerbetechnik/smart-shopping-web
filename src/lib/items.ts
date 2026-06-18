import {
  CATEGORY_ORDER,
  PRIORITY_RANK,
  type ItemCategory,
  type ListItem,
} from '../types'

/**
 * Sortierung innerhalb einer Kategorie:
 * offen vor erledigt → Favorit zuerst → höhere Priorität → Name.
 */
export function compareItems(a: ListItem, b: ListItem): number {
  if (a.done !== b.done) return a.done ? 1 : -1
  if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1
  const byPriority = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  if (byPriority !== 0) return byPriority
  return a.name.localeCompare(b.name, 'de', { sensitivity: 'base' })
}

/** Artikel nach Kategorie gruppiert und sortiert (automatische Sortierung). */
export function groupByCategory(
  items: ListItem[],
): { category: ItemCategory; items: ListItem[] }[] {
  const map = new Map<ItemCategory, ListItem[]>()
  for (const item of items) {
    const bucket = map.get(item.category)
    if (bucket) bucket.push(item)
    else map.set(item.category, [item])
  }
  return CATEGORY_ORDER.filter((c) => map.has(c)).map((category) => ({
    category,
    items: map.get(category)!.sort(compareItems),
  }))
}

export function listProgress(list: { items: ListItem[] }): number {
  if (list.items.length === 0) return 0
  const done = list.items.filter((i) => i.done).length
  return done / list.items.length
}
