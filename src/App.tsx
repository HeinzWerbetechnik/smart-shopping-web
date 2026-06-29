import { useEffect } from 'react'

import { useShoppingStore } from './store/useShoppingStore'
import { usePriceStore } from './store/usePriceStore'
import { ListsOverview } from './components/ListsOverview'
import { ListDetail } from './components/ListDetail'

export default function App() {
  const loading = useShoppingStore((s) => s.loading)
  const selectedListId = useShoppingStore((s) => s.selectedListId)
  const load = useShoppingStore((s) => s.load)
  const loadPrices = usePriceStore((s) => s.load)

  useEffect(() => {
    void load()
    void loadPrices()
  }, [load, loadPrices])

  if (loading) {
    return <div className="screen center muted">Laden …</div>
  }

  return selectedListId ? (
    <ListDetail listId={selectedListId} />
  ) : (
    <ListsOverview />
  )
}
