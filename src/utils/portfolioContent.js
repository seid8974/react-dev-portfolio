export const CONTENT_TYPES = ['projects', 'skills', 'services', 'testimonials']

async function getAdminSupabase() {
  const { supabase } = await import('../admin/auth/supabase')
  if (!supabase) throw new Error('Supabase is not configured.')
  return supabase
}

export async function loadPortfolioContent(type, fallback = []) {
  if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY) return fallback
  const supabase = await getAdminSupabase()
  const { data: section, error: sectionError } = await supabase
    .from('portfolio_content_sections').select('content_type').eq('content_type', type).limit(1)
  if (sectionError) throw sectionError
  if (!section.length) return fallback

  const { data, error } = await supabase
    .from('portfolio_content').select('id,payload,sort_order').eq('content_type', type).order('sort_order', { ascending: true })
  if (error) throw error
  return (data || []).map(({ id, payload, sort_order }) => ({ ...payload, id, _sortOrder: sort_order }))
}

export async function initializePortfolioSection(type, fallback = []) {
  const supabase = await getAdminSupabase()

  const { data: section, error: sectionError } = await supabase
    .from('portfolio_content_sections')
    .select('content_type')
    .eq('content_type', type)
    .maybeSingle()
  if (sectionError) throw sectionError
  if (!section) {
    const { error: initError } = await supabase
    .from('portfolio_content_sections')
      .upsert({ content_type: type }, { onConflict: 'content_type', ignoreDuplicates: true })
    if (initError) throw initError
  }

  const { data: currentSection, error: currentSectionError } = await supabase
    .from('portfolio_content_sections')
    .select('content_type, seeded')
    .eq('content_type', type)
    .single()
  if (currentSectionError) throw currentSectionError
  if (currentSection.seeded) return

  if (fallback.length) {
    const rows = fallback.map((item, index) => ({
      content_type: type,
      id: String(item.id),
      payload: item,
      sort_order: index,
    }))
    const { error } = await supabase.from('portfolio_content').upsert(rows, {
      onConflict: 'content_type,id',
    })
    if (error) throw error
  }

  const { error: seededError } = await supabase
    .from('portfolio_content_sections')
    .update({ seeded: true })
    .eq('content_type', type)
  if (seededError) throw seededError
}

export async function savePortfolioItem(type, item, sortOrder = 0) {
  const supabase = await getAdminSupabase()

  const payload = { ...item }
  delete payload._sortOrder
  const row = {
    content_type: type,
    id: String(item.id),
    payload,
    sort_order: sortOrder,
    updated_at: new Date().toISOString(),
  }
  const { error } = await supabase.from('portfolio_content').upsert(row, {
    onConflict: 'content_type,id',
  })
  if (error) throw error
}

export async function deletePortfolioItem(type, id) {
  const supabase = await getAdminSupabase()
  const { error } = await supabase
    .from('portfolio_content')
    .delete()
    .eq('content_type', type)
    .eq('id', String(id))
  if (error) throw error
}
