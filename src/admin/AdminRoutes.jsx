import { Route, Routes } from 'react-router-dom'
import AdminDashboard from './AdminDashboard'
import AdminLogin from './AdminLogin'
import { AdminAuthProvider } from './auth/AdminAuthProvider'
import RequireAdmin from './auth/RequireAdmin'

export default function AdminRoutes() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route index element={<AdminLogin />} />
        <Route path="login" element={<AdminLogin />} />
        <Route path="dashboard" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
        <Route path="demo" element={<AdminDashboard />} />
      </Routes>
    </AdminAuthProvider>
  )
}
