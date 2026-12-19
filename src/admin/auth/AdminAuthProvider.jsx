import { useCallback, useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from './supabase'
import { AdminAuthContext } from './AdminAuthContext'

const verifyAdminMembership = async (userId) => {
  const { data, error } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle()

  return { isAdmin: Boolean(data), error }
}

export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(isSupabaseConfigured)

  useEffect(() => {
    if (!supabase) return undefined

    let active = true
    const applySession = async (nextSession) => {
      if (!active) return
      setSession(nextSession)
      if (!nextSession) {
        setIsAdmin(false)
        setLoading(false)
        return
      }

      const { isAdmin: hasAccess } = await verifyAdminMembership(nextSession.user.id)
      if (!active) return

      setIsAdmin(hasAccess)
      setLoading(false)
      if (!hasAccess) await supabase.auth.signOut()
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      queueMicrotask(() => void applySession(nextSession))
    })

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        setLoading(false)
        return
      }
      void applySession(data.session)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const signIn = useCallback(async (email, password) => {
    if (!supabase) return { error: new Error('Supabase is not configured. Add the project URL and publishable key to .env.local.') }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error }

    const { isAdmin: hasAccess, error: membershipError } = await verifyAdminMembership(data.user.id)
    if (membershipError || !hasAccess) {
      await supabase.auth.signOut()
      return {
        error: new Error(membershipError
          ? 'Admin access is not set up yet. Apply the Supabase SQL setup from supabase/migrations.'
          : 'This account is not approved for admin access.'),
      }
    }

    setSession(data.session)
    setIsAdmin(true)
    return { error: null }
  }, [])

  const signOut = useCallback(async () => {
    if (!supabase) return { error: null }
    const { error } = await supabase.auth.signOut()
    if (!error) {
      setSession(null)
      setIsAdmin(false)
    }
    return { error }
  }, [])

  const value = useMemo(() => ({
    session,
    user: session?.user ?? null,
    isAdmin,
    loading,
    isConfigured: isSupabaseConfigured,
    signIn,
    signOut,
  }), [session, isAdmin, loading, signIn, signOut])

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}
