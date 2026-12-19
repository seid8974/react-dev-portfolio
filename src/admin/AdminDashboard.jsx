import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight, Bell, BriefcaseBusiness, CalendarDays, ChevronsUpDown, ExternalLink, Eye, FolderKanban, LayoutDashboard, LoaderCircle, LogIn, LogOut, MessageSquareQuote, Moon, PanelLeft, Pencil, Plus, Search, Settings2, Sparkles, Sun, Trash2, Wrench, X } from 'lucide-react'
import { projects } from '../datas/projects'
import { skills } from '../datas/skills'
import { services } from '../datas/services'
import { testimonials } from '../datas/testimonials'
import Button from './components/ui/Button'
import Input from './components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/Card'
import ContentEditor from './components/ContentEditor'
import DashboardSettings from './components/DashboardSettings'
import { useAdminAuth } from './auth/useAdminAuth'
import { deletePortfolioItem, initializePortfolioSection, loadPortfolioContent, savePortfolioItem } from '../utils/portfolioContent'

const sections = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Sparkles },
  { id: 'services', label: 'Services', icon: Wrench },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
]

const initialContent = { projects, skills, services, testimonials }
const getTitle = (section, item) => section === 'projects' ? item.title : section === 'skills' ? item.name : section === 'services' ? item.title : item.name
const getDescription = (section, item) => section === 'projects' ? item.description : section === 'skills' ? `${item.level} · ${item.experience}` : section === 'services' ? item.description : item.quote

function SidebarAvatar({ photo, name, workspace = false }) {
  const [failed, setFailed] = useState(false)
  const initials = (name || 'Seid Mohammed').trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  return <div className={`flex size-9 shrink-0 items-center justify-center overflow-hidden bg-primary/15 text-sm font-semibold text-primary ${workspace ? 'rounded-xl' : 'rounded-full'}`} aria-hidden="true">
    {photo && !failed ? <img src={photo} alt="" className="size-full object-cover" onError={() => setFailed(true)} /> : workspace ? <BriefcaseBusiness size={18} /> : initials}
  </div>
}

const StatCard = ({ label, value, icon: Icon, note }) => (
  <Card>
    <CardContent className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm text-white/55">{label}</p>
        <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-primary"><Icon size={17} aria-hidden="true" /></div>
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-white/45">{note}</p>
    </CardContent>
  </Card>
)

const AdminDashboard = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, signOut } = useAdminAuth()
  const isDemo = location.pathname === '/admin/demo'
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('admin-dashboard-theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })
  const [section, setCurrentSection] = useState('overview')
  const [settingsDirty, setSettingsDirty] = useState(false)
  const [pendingSection, setPendingSection] = useState(null)
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')
  const [content, setContent] = useState(initialContent)
  const [contentLoading, setContentLoading] = useState(() => !isDemo && Boolean(user?.id))
  const [editing, setEditing] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [saving, setSaving] = useState(false)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const mobileToggleRef = useRef(null)
  const sidebarRef = useRef(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try { return window.localStorage.getItem('admin-sidebar-collapsed') === 'true' } catch { return false }
  })
  const [profile, setProfile] = useState(() => {
    const defaults = { name: 'Seid Mohammed', jobTitle: 'Full-Stack Developer', location: '', photo: '', bio: '' }
    try { return { ...defaults, ...JSON.parse(window.localStorage.getItem('admin-profile') || '{}') } } catch { return defaults }
  })
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState([])
  const setSection = (next) => {
    if (section === 'settings' && settingsDirty && next !== 'settings') {
      setPendingSection(next)
      return
    }
    setCurrentSection(next)
  }
  const addNotification = (message) => setNotifications((current) => [
    { id: crypto.randomUUID(), message, time: new Date().toISOString() }, ...current,
  ].slice(0, 10))
  const today = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date())
  const selectedSection = sections.find((item) => item.id === section)
  const breadcrumbLabel = section === 'settings' ? 'Settings' : selectedSection?.label
  const entries = useMemo(() => (content[section] || []).filter((item) => {
    const title = getTitle(section, item) || ''
    const description = getDescription(section, item) || ''
    return `${title} ${description}`.toLowerCase().includes(search.toLowerCase())
  }), [content, section, search])

  useEffect(() => {
    if (!mobileSidebarOpen) return undefined
    const toggle = mobileToggleRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    sidebarRef.current?.querySelector('button[aria-current="page"]')?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileSidebarOpen(false)
      if (event.key === 'Tab' && sidebarRef.current) {
        const controls = [...sidebarRef.current.querySelectorAll('button:not([disabled]), a[href]')]
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = (event) => { if (event.matches) setMobileSidebarOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
      toggle?.focus()
    }
  }, [mobileSidebarOpen])

  useEffect(() => {
    if (isDemo || !user?.id) return undefined
    let active = true
    const load = async () => {
      try {
        const loaded = {}
        for (const type of ['projects', 'skills', 'services', 'testimonials']) {
          await initializePortfolioSection(type, initialContent[type])
          loaded[type] = await loadPortfolioContent(type, initialContent[type])
        }
        if (active) setContent(loaded)
      } catch (error) {
        if (active) setNotice(`Could not load portfolio content: ${error.message}`)
      } finally {
        if (active) setContentLoading(false)
      }
    }
    void load()
    return () => { active = false }
  }, [isDemo, user?.id])

  const requestBackend = () => setNotice(isDemo
    ? 'This is a read-only preview. Sign in to use admin tools.'
    : 'Use the Projects, Skills, Services, or Testimonials sections to edit content saved in Supabase.')

  const saveSettings = (draft) => {
    const { theme: nextTheme, sidebarCollapsed: nextSidebar, ...nextProfile } = draft
    setProfile(nextProfile)
    setTheme(nextTheme)
    setSidebarCollapsed(nextSidebar)
    try {
      window.localStorage.setItem('admin-profile', JSON.stringify(nextProfile))
      window.localStorage.setItem('admin-dashboard-theme', nextTheme)
      window.localStorage.setItem('admin-sidebar-collapsed', String(nextSidebar))
    } catch {
      setNotice('Browser storage is unavailable. Settings will last for this visit.')
    }
  }

  const startNewItem = (type = section) => {
    const defaults = {
      projects: { id: crypto.randomUUID(), title: '', slug: '', category: '', categories: [], description: '', image: '', technologies: [], demoVideoUrl: '', demoUrl: '', githubUrl: '', caseStudy: { problem: '', contribution: '', technicalChoices: '', outcome: '' } },
      skills: { id: crypto.randomUUID(), name: '', category: 'Tools & Others', icon: 'Code2', level: 'Intermediate', experience: '' },
      services: { id: crypto.randomUUID(), icon: 'Code2', title: '', description: '' },
      testimonials: { id: crypto.randomUUID(), name: '', role: '', company: '', image: '', quote: '' },
    }
    setEditing({ type, item: defaults[type], isNew: true })
  }

  const saveItem = async (type, item) => {
    setSaving(true)
    try {
      await initializePortfolioSection(type, initialContent[type])
      const currentItems = content[type]
      const currentIndex = currentItems.findIndex((current) => String(current.id) === String(item.id))
      const sortOrder = currentIndex >= 0
        ? currentItems[currentIndex]._sortOrder ?? currentIndex
        : Math.max(-1, ...currentItems.map((candidate, index) => candidate._sortOrder ?? index)) + 1
      await savePortfolioItem(type, item, sortOrder)
      setContent((current) => ({
        ...current,
        [type]: currentIndex >= 0
          ? current[type].map((candidate) => String(candidate.id) === String(item.id) ? item : candidate)
          : [...current[type], item],
      }))
      setNotice(`${selectedSection.label.slice(0, -1)} saved to Supabase.`)
      addNotification(`${selectedSection.label.slice(0, -1)} saved.`)
      setEditing(null)
    } finally {
      setSaving(false)
    }
  }

  const removeItem = async (type, item) => {
    setPendingDelete({ type, item })
  }

  const confirmDelete = async () => {
    if (!pendingDelete) return
    const { type, item } = pendingDelete
    setDeleting(true)
    try {
      await deletePortfolioItem(type, item.id)
      setContent((current) => ({ ...current, [type]: current[type].filter((candidate) => String(candidate.id) !== String(item.id)) }))
      setNotice('Item deleted from Supabase.')
      addNotification(`${getTitle(type, item)} deleted.`)
      setPendingDelete(null)
    } catch (error) {
      setNotice(`Could not delete item: ${error.message}`)
    } finally {
      setDeleting(false)
    }
  }

  const handleSignOut = async () => {
    setLoggingOut(true)
    try {
      const { error } = await signOut()
      if (error) {
        setNotice(`Could not log out: ${error.message}`)
        setLogoutOpen(false)
        return
      }
      navigate('/admin/login', { replace: true })
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <div className={`admin-dashboard min-h-screen bg-[#090a09] text-white md:flex ${theme === 'light' ? 'admin-dashboard-light' : ''}`}>
      {mobileSidebarOpen && <button type="button" aria-label="Close sidebar" className="fixed inset-0 z-30 bg-black/60 md:hidden" onClick={() => { setMobileSidebarOpen(false); setAccountMenuOpen(false) }} />}
      <aside ref={sidebarRef} id="admin-sidebar" className={`${mobileSidebarOpen ? 'fixed inset-y-0 left-0 z-40 flex w-[min(18rem,85vw)]' : 'hidden'} shrink-0 flex-col border-white/10 bg-[#0d0e0e] md:sticky md:top-0 md:flex md:h-screen md:border-r ${sidebarCollapsed ? 'md:w-[72px]' : 'md:w-60'}`}>
        <div className="flex h-[72px] items-center gap-3 border-b border-white/10 px-5">
          <SidebarAvatar key={profile.photo || 'workspace-default'} photo={profile.photo} name={profile.name} workspace />
          <div className={`min-w-0 ${sidebarCollapsed ? 'md:hidden' : ''}`}><p className="truncate text-sm font-semibold">Seid Portfolio</p><p className="text-xs text-white/45">Admin workspace</p></div>
          <button type="button" aria-label="Close sidebar" onClick={() => { setMobileSidebarOpen(false); setAccountMenuOpen(false) }} className="ml-auto rounded-lg p-2 text-white/70 hover:bg-white/10 md:hidden"><X size={18} aria-hidden="true" /></button>
        </div>
        <nav aria-label="Admin sections" className="flex flex-1 flex-col gap-1.5 overflow-y-auto p-3">
          <p className={`hidden px-3 pb-2 pt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35 ${sidebarCollapsed ? '' : 'md:block'}`}>Workspace</p>
          {sections.map(({ id, label, icon: Icon }) => {
            const count = content[id]?.length
            return (
            <button key={id} onClick={() => { setSection(id); setSearch(''); setNotice(''); setMobileSidebarOpen(false); setAccountMenuOpen(false) }} aria-current={section === id ? 'page' : undefined} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${section === id ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
              <Icon size={17} aria-hidden="true" /><span className={sidebarCollapsed ? 'md:sr-only' : ''}>{label}</span>
              {count !== undefined && !sidebarCollapsed && <span className={`ml-auto rounded-md px-1.5 py-0.5 text-xs ${section === id ? 'bg-primary/15 text-primary' : 'bg-white/5 text-white/45'}`}>{count}</span>}
            </button>
            )
          })}
        </nav>
        <div className="relative border-t border-white/10 p-3">
          {accountMenuOpen && (
            <div className="account-menu absolute bottom-full left-3 right-3 z-30 mb-1 overflow-hidden rounded-xl border border-white/10 bg-[#171717] p-1 text-white shadow-2xl md:bottom-3 md:left-[calc(100%-0.25rem)] md:right-auto md:mb-0 md:w-56">
              <div className="flex items-center gap-3 border-b border-white/10 px-3 py-3">
                <SidebarAvatar key={profile.photo || 'default'} photo={profile.photo} name={profile.name} />
                <div className="min-w-0"><p className="truncate text-sm font-medium">{profile.name}</p><p className="truncate text-xs text-white/50">{isDemo ? 'Preview mode' : user?.email}</p></div>
              </div>
              <button type="button" onClick={() => { setAccountMenuOpen(false); setMobileSidebarOpen(false); setSection('settings'); setNotice('') }} className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm text-white/80 hover:bg-white/10"><Settings2 size={16} aria-hidden="true" /> Settings</button>
              <a href="/" target="_blank" rel="noreferrer" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-white/80 hover:bg-white/10"><ExternalLink size={16} aria-hidden="true" /> Open public portfolio</a>
              {isDemo ? (
                <Link to="/admin/login" onClick={() => setAccountMenuOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-white/80 hover:bg-white/10"><LogIn size={16} aria-hidden="true" /> Admin sign in</Link>
              ) : (
                <button type="button" onClick={() => { setAccountMenuOpen(false); setLogoutOpen(true) }} className="flex w-full items-center gap-2 border-t border-white/10 px-3 py-2.5 text-left text-sm text-white/80 hover:bg-white/10"><LogOut size={16} aria-hidden="true" /> Log out</button>
              )}
            </div>
          )}
          <button type="button" aria-haspopup="menu" aria-expanded={accountMenuOpen} onClick={() => setAccountMenuOpen((open) => !open)} className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <SidebarAvatar key={profile.photo || 'default'} photo={profile.photo} name={profile.name} />
            <div className={`min-w-0 flex-1 ${sidebarCollapsed ? 'md:sr-only' : ''}`}><p className="truncate text-sm font-medium">{profile.name}</p><p className="truncate text-xs text-white/40">{isDemo ? 'Preview mode' : 'Admin account'}</p></div>
            <ChevronsUpDown size={15} className={`text-white/50 ${sidebarCollapsed ? 'md:hidden' : ''}`} aria-hidden="true" />
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex min-h-[72px] flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#090a09]/95 px-5 py-3 backdrop-blur sm:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm">
            <button ref={mobileToggleRef} type="button" aria-label="Open sidebar" aria-expanded={mobileSidebarOpen} aria-controls="admin-sidebar" onClick={() => setMobileSidebarOpen(true)} className="inline-flex rounded-lg border border-white/10 p-2 text-white/70 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary md:hidden"><PanelLeft size={18} aria-hidden="true" /></button>
            <button type="button" aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!sidebarCollapsed} onClick={() => { setSidebarCollapsed((value) => !value); setAccountMenuOpen(false) }} className="hidden rounded-lg border border-white/10 p-2 text-white/70 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-primary md:inline-flex"><PanelLeft size={18} aria-hidden="true" /></button>
            <button type="button" onClick={() => { setSection('overview'); setNotice('') }} className="text-white/60 hover:underline">Dashboard</button>
            <span aria-hidden="true" className="text-white/40">/</span><span aria-current="page" className="font-medium text-white">{breadcrumbLabel}</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            {isDemo && <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2.5 py-1 text-xs font-medium text-amber-200">Demo preview</span>}
            <span className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 sm:inline-flex"><CalendarDays size={14} aria-hidden="true" />{today}</span>
            <div className="relative">
              <Button variant="secondary" type="button" aria-label="Notifications" aria-expanded={notificationsOpen} title="Notifications" onClick={() => setNotificationsOpen((open) => !open)}><Bell size={16} aria-hidden="true" /></Button>
              {notificationsOpen && <div className="account-menu absolute right-0 top-full z-30 mt-2 w-64 rounded-xl border border-white/10 bg-[#171717] p-3 text-white shadow-xl">
                <div className="flex items-center justify-between gap-2"><h2 className="text-sm font-semibold">Notifications</h2><button type="button" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)}><X size={16} aria-hidden="true" /></button></div>
                {notifications.length ? <><ul className="mt-3 max-h-72 space-y-2 overflow-y-auto">{notifications.map(({ id, message, time }) => <li key={id} className="border-t border-white/10 pt-2 text-sm text-white/70"><p>{message}</p><time dateTime={time} className="mt-1 block text-xs text-white/50">{new Date(time).toLocaleString()}</time></li>)}</ul><button type="button" className="mt-3 text-sm text-primary hover:underline" onClick={() => setNotifications([])}>Clear notifications</button></> : <p className="mt-2 text-sm text-white/60">No notifications yet.</p>}
              </div>}
            </div>
            <Button
              variant="secondary"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={() => {
                const nextTheme = theme === 'dark' ? 'light' : 'dark'
                setTheme(nextTheme)
                try {
                  window.localStorage.setItem('admin-dashboard-theme', nextTheme)
                } catch {
                  // The toggle still works for this visit if browser storage is unavailable.
                }
              }}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </Button>
            <a href="/" target="_blank" rel="noreferrer" aria-label="Open public portfolio" className="rounded-lg border border-white/10 p-2 text-white/60 hover:bg-white/5 hover:text-white"><ExternalLink size={16} aria-hidden="true" /></a>
          </div>
        </header>

        <div className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary"><Sparkles size={14} aria-hidden="true" /> Portfolio manager</p>
              <h1 className="text-3xl font-semibold tracking-tight">{section === 'overview' ? 'Good to see you, Seid' : section === 'settings' ? 'Settings' : `Manage ${selectedSection?.label.toLowerCase()}`}</h1>
              <p className="mt-2 text-sm text-white/50">{section === 'settings' ? 'Manage your profile and dashboard preferences.' : 'Review your portfolio content and keep it up to date.'}</p>
            </div>
            {selectedSection && section !== 'overview' && <Button onClick={isDemo ? requestBackend : () => startNewItem()}><Plus size={16} aria-hidden="true" /> Add {selectedSection.label.slice(0, -1)}</Button>}
          </div>

          {notice && <p role="status" className="rounded-lg border border-amber-300/20 bg-amber-300/10 p-3 text-sm text-amber-100">{notice}</p>}
          {contentLoading && <p role="status" className="flex items-center gap-2 text-sm text-white/60"><LoaderCircle size={16} className="animate-spin motion-reduce:animate-none" aria-hidden="true" /> Loading portfolio content…</p>}

          {section === 'settings' ? <DashboardSettings profile={profile} email={user?.email} theme={theme} sidebarCollapsed={sidebarCollapsed} onSave={saveSettings} onDirtyChange={setSettingsDirty} isDemo={isDemo} /> : section === 'overview' ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Projects" value={content.projects.length} icon={FolderKanban} note="Portfolio projects" />
                <StatCard label="Skills" value={content.skills.length} icon={Sparkles} note="Listed capabilities" />
                <StatCard label="Services" value={content.services.length} icon={Wrench} note="Services offered" />
                <StatCard label="Testimonials" value={content.testimonials.length} icon={MessageSquareQuote} note="Client feedback entries" />
              </div>
              <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
                <Card>
                  <CardHeader className="flex-row items-center justify-between space-y-0">
                    <div><CardTitle>Recent projects</CardTitle><CardDescription className="mt-1">Your current featured work</CardDescription></div>
                    <Button variant="secondary" onClick={() => setSection('projects')}>View all</Button>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {content.projects.slice(0, 3).map((project) => <button key={project.id} onClick={() => setSection('projects')} className="flex w-full items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3 text-left hover:bg-white/[0.05]">
                      <img src={project.image} alt="" loading="lazy" className="size-12 rounded-md object-cover" />
                      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{project.title}</span><span className="mt-1 block text-xs text-white/45">{project.category} · {project.technologies.slice(0, 3).join(', ')}</span></span>
                      <ArrowUpRight size={16} className="text-white/35" aria-hidden="true" />
                    </button>)}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle>Quick actions</CardTitle><CardDescription>Common portfolio updates</CardDescription></CardHeader>
                  <CardContent className="grid gap-2">
                    {[['Add a project', 'projects', FolderKanban], ['Update your skills', 'skills', Sparkles], ['Edit services', 'services', Wrench]].map(([label, target, Icon]) => <button key={target} onClick={() => { setSection(target); if (target === 'projects') { if (isDemo) requestBackend(); else startNewItem('projects') } }} className="flex items-center gap-3 rounded-lg border border-white/10 p-3 text-left text-sm hover:border-primary/30 hover:bg-primary/5"><Icon size={17} className="text-primary" aria-hidden="true" />{label}<ArrowDownRight size={15} className="ml-auto text-white/35" aria-hidden="true" /></button>)}
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            <Card>
              <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div><CardTitle>{selectedSection?.label}</CardTitle><CardDescription className="mt-1">{entries.length} items · {isDemo ? 'Local preview data' : 'Saved in Supabase'}</CardDescription></div>
                <div className="relative w-full sm:w-72"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" aria-hidden="true" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${selectedSection?.label.toLowerCase()}...`} className="pl-9" /></div>
              </CardHeader>
              <CardContent className="space-y-2">
                {entries.map((item) => <div key={item.id} className="flex items-center gap-3 rounded-lg border border-white/5 p-3">
                  {section === 'projects' && item.image && <img src={item.image} alt="" loading="lazy" className="size-12 rounded-md object-cover" />}
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{getTitle(section, item)}</p><p className="mt-1 line-clamp-2 text-xs text-white/45">{getDescription(section, item)}</p></div>
                  {!isDemo && <Button variant="secondary" className="shrink-0" onClick={() => setEditing({ type: section, item, isNew: false })}><Pencil size={14} aria-hidden="true" /> Edit</Button>}
                  {isDemo ? <Button variant="secondary" className="shrink-0" onClick={requestBackend}><Eye size={14} aria-hidden="true" /> Preview</Button> : <Button variant="ghost" aria-label={`Delete ${getTitle(section, item)}`} className="shrink-0 text-red-400" onClick={() => removeItem(section, item)}><Trash2 size={15} aria-hidden="true" /></Button>}
                </div>)}
                {entries.length === 0 && <p className="py-10 text-center text-sm text-white/45">No matching items.</p>}
              </CardContent>
            </Card>
          )}
          <p className="text-xs text-white/45">{isDemo ? 'This is a read-only dashboard preview using local portfolio data.' : 'Portfolio content is saved in Supabase and read by the public site. Uploaded images are stored in Supabase Storage.'}</p>
        </div>
      </main>
      {pendingSection && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingSection(null) }}>
        <section role="alertdialog" aria-modal="true" aria-labelledby="unsaved-title" aria-describedby="unsaved-description" className="account-menu w-full max-w-sm rounded-2xl border border-white/10 bg-[#171717] p-5 text-white shadow-2xl">
          <h2 id="unsaved-title" className="font-semibold">Unsaved changes</h2>
          <p id="unsaved-description" className="mt-2 text-sm text-white/70">Your Settings changes haven’t been saved. Discard them and leave this page?</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button type="button" variant="secondary" autoFocus onClick={() => setPendingSection(null)}>Stay here</Button>
            <Button type="button" onClick={() => { setCurrentSection(pendingSection); setPendingSection(null); setSettingsDirty(false) }}>Discard changes</Button>
          </div>
        </section>
      </div>}
      {editing && !isDemo && <ContentEditor type={editing.type} entry={editing.item} isNew={editing.isNew} onCancel={() => setEditing(null)} onSave={(item) => saveItem(editing.type, item)} saving={saving} />}
      {logoutOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !loggingOut) setLogoutOpen(false) }}>
          <section role="dialog" aria-modal="true" aria-labelledby="logout-title" aria-describedby="logout-description" className="account-menu w-full max-w-sm rounded-2xl border border-white/10 bg-[#292b2c] p-5 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h2 id="logout-title" className="text-lg font-semibold">Log out?</h2>
              <button type="button" aria-label="Close" disabled={loggingOut} onClick={() => setLogoutOpen(false)} className="rounded-md p-1 text-white/60 hover:bg-white/10"><X size={16} aria-hidden="true" /></button>
            </div>
            <p className="mt-1 break-all text-sm text-white/60">Signed in as {user?.email}</p>
            <p id="logout-description" className="mt-5 text-sm">You’ll need to sign in again to access the admin dashboard.</p>
            <div className="mt-6 flex justify-end gap-2">
              <Button type="button" variant="ghost" autoFocus disabled={loggingOut} onClick={() => setLogoutOpen(false)}>Cancel</Button>
              <Button type="button" className="delete-confirm-button bg-red-600 text-white hover:bg-red-700" disabled={loggingOut} onClick={handleSignOut}>{loggingOut ? 'Logging out…' : 'Log out'}</Button>
            </div>
          </section>
        </div>
      )}
      {pendingDelete && !isDemo && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !deleting) setPendingDelete(null) }}>
          <section role="alertdialog" aria-modal="true" aria-labelledby="delete-dialog-title" aria-describedby="delete-dialog-description" className="w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#171717] text-white shadow-2xl">
            <div className="p-4">
              <h2 id="delete-dialog-title" className="text-base font-semibold">Delete Item?</h2>
              <p id="delete-dialog-description" className="mt-2 text-sm leading-5 text-white/65">Delete “{getTitle(pendingDelete.type, pendingDelete.item)}” from your portfolio? This cannot be undone.</p>
            </div>
            <div className="flex justify-end gap-2 border-t border-white/10 bg-white/[0.02] p-3">
              <Button type="button" variant="secondary" onClick={() => setPendingDelete(null)} disabled={deleting}>Cancel</Button>
              <Button type="button" onClick={confirmDelete} disabled={deleting} className="delete-confirm-button bg-red-600 text-white hover:bg-red-700">{deleting ? 'Deleting…' : 'Delete'}</Button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
