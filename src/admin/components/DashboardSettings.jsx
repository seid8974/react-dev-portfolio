import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Copy, Mail, Moon, Sun, UserRound } from 'lucide-react'
import Button from './ui/Button'
import Input from './ui/Input'
import ProjectImageUploader from './ProjectImageUploader'
import { defaultPortfolioStats, portfolioStatsFallback } from '../../datas/portfolioStats'
import { initializePortfolioSection, loadPortfolioContent, savePortfolioItem } from '../../utils/portfolioContent'

function ThemeDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef([])
  const options = [{ value: 'dark', label: 'Dark', icon: Moon }, { value: 'light', label: 'Light', icon: Sun }]

  useEffect(() => {
    if (!open) return undefined
    optionRefs.current[value === 'light' ? 1 : 0]?.focus()
    const onPointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, value])

  const close = () => { setOpen(false); triggerRef.current?.focus() }
  const onKeyDown = (event) => {
    if (event.key === 'Escape' && open) { event.preventDefault(); close(); return }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    if (!open) { setOpen(true); return }
    const current = optionRefs.current.indexOf(document.activeElement)
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + 2) % 2
    optionRefs.current[next]?.focus()
  }
  const SelectedIcon = value === 'light' ? Sun : Moon
  return <div ref={containerRef} className="relative" onKeyDown={onKeyDown} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    <span id="dashboard-theme-label" className="mb-2 block text-sm">Dashboard theme</span>
    <button ref={triggerRef} type="button" aria-labelledby="dashboard-theme-label dashboard-theme-value" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} className="theme-select-trigger flex h-10 w-full items-center gap-2 rounded-lg border px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
      <SelectedIcon size={16} aria-hidden="true" /><span id="dashboard-theme-value" className="flex-1">{value === 'light' ? 'Light' : 'Dark'}</span><ChevronDown size={16} aria-hidden="true" />
    </button>
    {open && <div role="listbox" aria-labelledby="dashboard-theme-label" className="theme-select-popover absolute left-0 right-0 top-full z-20 mt-1 rounded-lg border p-1 shadow-lg">
      {options.map(({ value: option, label, icon: Icon }, index) => <button key={option} ref={(element) => { optionRefs.current[index] = element }} type="button" role="option" aria-selected={value === option} onClick={() => { onChange(option); close() }} className="theme-select-option flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <Icon size={16} aria-hidden="true" /><span className="flex-1">{label}</span>{value === option && <Check size={15} aria-hidden="true" />}
      </button>)}
    </div>}
  </div>
}

function ProfileAvatar({ photo }) {
  const [failed, setFailed] = useState(false)
  return <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/15 text-primary">
    {photo && !failed ? <img src={photo} alt="" className="size-full object-cover" onError={() => setFailed(true)} /> : <UserRound size={22} aria-hidden="true" />}
  </div>
}

export default function DashboardSettings({ profile, email, theme, sidebarCollapsed, onSave, onDirtyChange, isDemo }) {
  const [tab, setTab] = useState('Profile')
  const [draft, setDraft] = useState({ ...profile })
  const [themeChoice, setThemeChoice] = useState(null)
  const [sidebarChoice, setSidebarChoice] = useState(null)
  const draftTheme = themeChoice?.base === theme ? themeChoice.value : theme
  const draftSidebar = sidebarChoice?.base === sidebarCollapsed ? sidebarChoice.value : sidebarCollapsed
  const [saved, setSaved] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  const [stats, setStats] = useState(defaultPortfolioStats)
  const [statsDraft, setStatsDraft] = useState(defaultPortfolioStats)
  const [statsStatus, setStatsStatus] = useState('')
  const [statsSaving, setStatsSaving] = useState(false)
  const [statsLoaded, setStatsLoaded] = useState(isDemo)
  const [statsLoadAttempt, setStatsLoadAttempt] = useState(0)
  const dirty = JSON.stringify(draft) !== JSON.stringify(profile) || draftTheme !== theme || draftSidebar !== sidebarCollapsed || JSON.stringify(statsDraft) !== JSON.stringify(stats)
  useEffect(() => {
    if (isDemo) return undefined
    let active = true
    loadPortfolioContent('stats', portfolioStatsFallback).then((items) => {
      if (!active) return
      const value = { ...defaultPortfolioStats, ...(items[0] || {}) }
      setStats(value)
      setStatsDraft(value)
      setStatsLoaded(true)
      setStatsStatus('')
    }).catch(() => { if (active) setStatsStatus('Could not load portfolio stats.') })
    return () => { active = false }
  }, [isDemo, statsLoadAttempt])
  useEffect(() => {
    onDirtyChange(dirty)
    const warn = (event) => { if (dirty) { event.preventDefault(); event.returnValue = '' } }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty, onDirtyChange])
  useEffect(() => () => onDirtyChange(false), [onDirtyChange])
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied.')
    } catch {
      setCopyStatus('Could not copy. Select the email address to copy it manually.')
    }
  }
  const update = (key, value) => { setDraft((current) => ({ ...current, [key]: value })); setSaved(false) }
  const submit = async (event) => {
    event.preventDefault()
    if (tab === 'Portfolio stats') {
      if (isDemo) { setStatsStatus('Sign in to save portfolio stats.'); return }
      if (!statsLoaded) return
      setStatsSaving(true)
      setStatsStatus('')
      try {
        await initializePortfolioSection('stats', portfolioStatsFallback)
        const item = { id: 'overview', yearsLearning: statsDraft.yearsLearning.trim(), projectsBuilt: statsDraft.projectsBuilt.trim(), technologies: statsDraft.technologies.trim() }
        await savePortfolioItem('stats', item)
        setStats(item)
        setStatsDraft(item)
        setStatsStatus('Portfolio stats saved.')
      } catch (error) {
        setStatsStatus(`Could not save stats. ${error.message}`)
      } finally { setStatsSaving(false) }
      return
    }
    onSave({ ...draft, theme: draftTheme, sidebarCollapsed: draftSidebar })
    setThemeChoice(null)
    setSidebarChoice(null)
    setSaved(true)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" aria-label="Settings sections">
        {['Profile', 'Account', 'Appearance', 'Portfolio stats'].map((name) => <Button key={name} type="button" variant={tab === name ? 'primary' : 'secondary'} aria-pressed={tab === name} onClick={() => { setTab(name); setSaved(false) }}>{name}</Button>)}
      </div>
      <section className="rounded-xl border border-white/10 bg-[#101111] p-5 sm:p-6">
        <h2 className="mb-4 text-xl font-semibold">{tab}</h2>
        {tab === 'Profile' && <p className="mb-4 text-sm text-white/60">Profile settings are saved in this browser on this device. Uploaded photos are stored in Supabase Storage. These settings do not update your public portfolio.</p>}
        <form className="space-y-4" onSubmit={submit}>
          {tab === 'Profile' && <>
            {[['name', 'Full name'], ['jobTitle', 'Job title'], ['location', 'Location'], ['photo', 'Profile photo URL']].map(([key, label]) => <label key={key} className="grid gap-1.5 text-sm text-white/70"><span>{label}</span><Input value={draft[key] || ''} onChange={(event) => update(key, event.target.value)} /></label>)}
            <ProjectImageUploader purpose="profile" onUploaded={(url) => update('photo', url)} />
            <label className="grid gap-1.5 text-sm text-white/70"><span>Bio</span><textarea rows={4} value={draft.bio || ''} onChange={(event) => update('bio', event.target.value)} className="rounded-lg border border-white/10 p-3" /></label>
          </>}
          {tab === 'Account' && <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-5">
              <ProfileAvatar key={profile.photo || 'default'} photo={profile.photo} />
              <div className="min-w-0 flex-1"><p className="break-words font-semibold">{profile.name || 'Dashboard profile'}</p><p className="text-sm text-white/60">{profile.jobTitle || 'Admin workspace'}</p></div>
              <Button type="button" variant="secondary" onClick={() => setTab('Profile')}>Edit profile</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-white/60" aria-hidden="true" />
              <div className="min-w-0 flex-1"><p className="text-sm text-white/60">Signed-in email</p><p className="mt-1 break-all font-medium">{email || 'Preview mode'}</p></div>
              {email && <Button type="button" variant="secondary" onClick={copyEmail}><Copy size={15} aria-hidden="true" /> Copy email</Button>}
            </div>
            {copyStatus && <p role="status" className="text-sm text-white/60">{copyStatus}</p>}
            <p className="text-sm text-white/60">Account details are managed through your sign-in provider. Profile edits are saved on this device.</p>
          </div>}
          {tab === 'Appearance' && <>
            <ThemeDropdown value={draftTheme} onChange={(value) => { setThemeChoice({ base: theme, value }); setSaved(false) }} />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draftSidebar} onChange={(event) => { setSidebarChoice({ base: sidebarCollapsed, value: event.target.checked }); setSaved(false) }} /> Start with sidebar collapsed</label>
          </>}
          {tab === 'Portfolio stats' && <>
            <p className="text-sm text-white/70">Edit the three statistics shown on your public portfolio. Leave project and technology counts blank to calculate them from your projects.</p>
            {isDemo && <p className="text-sm text-white/60">Preview mode uses example values. Sign in to edit and save live stats.</p>}
            {!isDemo && !statsLoaded && statsStatus && <Button type="button" variant="secondary" onClick={() => { setStatsStatus(''); setStatsLoadAttempt((attempt) => attempt + 1) }}>Retry loading</Button>}
            {[[ 'yearsLearning', 'Years Learning', 'e.g. 4+' ], [ 'projectsBuilt', 'Projects Built', 'Automatic' ], [ 'technologies', 'Technologies', 'Automatic' ]].map(([key, label, placeholder]) => <label key={key} className="grid gap-1.5 text-sm text-white/70">{label}<Input value={statsDraft[key] || ''} placeholder={placeholder} onChange={(event) => { setStatsDraft((current) => ({ ...current, [key]: event.target.value })); setStatsStatus('') }} /></label>)}
            {statsStatus && <p role="status" className="text-sm">{statsStatus}</p>}
          </>}
          {tab !== 'Account' && <div className="flex items-center gap-3"><Button type="submit" disabled={tab === 'Portfolio stats' && (statsSaving || !statsLoaded || isDemo)}>Save changes</Button><Button type="button" variant="secondary" onClick={() => { if (tab === 'Portfolio stats') { setStatsDraft(stats); setStatsStatus('') } else { setDraft({ ...profile }); setThemeChoice(null); setSidebarChoice(null); setSaved(false) } }}>Cancel</Button>{saved && tab !== 'Portfolio stats' && <span role="status" className="text-sm">Saved on this device.</span>}</div>}
        </form>
      </section>
    </div>
  )
}
