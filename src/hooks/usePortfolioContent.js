import { useEffect, useState } from 'react'
import { loadPortfolioContent } from '../utils/portfolioContent'

export default function usePortfolioContent(type, fallback) {
  const [items, setItems] = useState(fallback)

  useEffect(() => {
    let active = true
    loadPortfolioContent(type, fallback)
      .then((content) => { if (active) setItems(content) })
      .catch((error) => console.error(`Could not load ${type} from Supabase:`, error))
    return () => { active = false }
  }, [type, fallback])

  return items
}
