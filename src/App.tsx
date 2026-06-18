import { useEffect } from 'react'

import { useShoppingStore } from './store/useShoppingStore'
import { ListsOverview } from './components/ListsOverview'
import { ListDetail } from './components/ListDetail'

export default function App() {
  const loading = useShoppingStore((s) => s.loading)
  const selectedListId = useShoppingStore((s) => s.selectedListId)
  const load = useShoppingStore((s) => s.load)

  useEffect(() => {
    void load()
  }, [load])

  if (loading) {
    return <div className="screen center muted">Laden …</div>
  }

  return selectedListId ? (
    <ListDetail listId={selectedListId} />
  ) : (
    <ListsOverview />
  )
}
