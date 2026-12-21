import { useEffect, useState } from 'react'
import { loadPortfolioContent } from '../utils/portfolioContent'

const REFRESH_INTERVAL_MS = 30_000

export default function usePortfolioContent(type, fallback, withStatus = false) {
  const [items, setItems] = useState(fallback)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    let loading = false

    const refresh = async () => {
      if (loading) return
      loading = true
      try {
        const content = await loadPortfolioContent(type, fallback)
        if (active) {
          setItems((current) => JSON.stringify(current) === JSON.stringify(content) ? current : content)
          setStatus('ready')
        }
      } catch (error) {
        if (active) {
          console.error(`Could not load ${type} from Supabase:`, error)
          setStatus('error')
        }
      } finally {
        loading = false
      }
    }

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') refresh()
    }

    refresh()
    const interval = window.setInterval(refreshWhenVisible, REFRESH_INTERVAL_MS)
    window.addEventListener('focus', refreshWhenVisible)
    document.addEventListener('visibilitychange', refreshWhenVisible)
    return () => {
      active = false
      window.clearInterval(interval)
      window.removeEventListener('focus', refreshWhenVisible)
      document.removeEventListener('visibilitychange', refreshWhenVisible)
    }
  }, [type, fallback])

  return withStatus ? { items, status } : items
}
