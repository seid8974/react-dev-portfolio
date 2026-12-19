import { Navigate } from 'react-router-dom'
import { useAdminAuth } from './useAdminAuth'

export default function RequireAdmin({ children }) {
  const { isAdmin, loading } = useAdminAuth()

  if (loading) {
    return <main className="flex min-h-screen items-center justify-center bg-[#090a09] text-sm text-white/60">Checking admin access…</main>
  }

  if (!isAdmin) return <Navigate to="/admin/login" replace />
  return children
}
