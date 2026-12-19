import { useMemo, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

const DEFAULT_CATEGORIES = ['Frontend', 'Backend', 'Full Stack', 'Web Apps', 'Mobile Apps', 'UI/UX']

export default function CategoryCombobox({ value = '', onChange }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const options = useMemo(() => [...new Set([...DEFAULT_CATEGORIES, ...(value ? [value] : [])])], [value])
  const filtered = options.filter((option) => option.toLowerCase().includes(search.toLowerCase()))

  const choose = (category) => {
    onChange(category)
    setSearch('')
    setOpen(false)
  }

  const addCustomCategory = () => {
    const category = search.trim()
    if (category) choose(category)
  }

  return (
    <div className="relative">
      <button type="button" role="combobox" aria-label="Category" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((current) => !current)} className="category-select-trigger category-select-trigger-button flex h-10 w-full items-center justify-between rounded-lg border border-white/10 bg-black/40 px-3 text-left text-sm text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <span>{value || 'Select a category…'}</span><ChevronDown size={15} aria-hidden="true" />
      </button>
      {open && (
        <div className="category-select-popover absolute left-0 right-0 top-full z-20 mt-1 rounded-lg border border-white/10 bg-[#101111] p-2 shadow-xl">
          <input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search categories…" aria-label="Search categories" aria-autocomplete="list" className="category-select-search mb-2 h-9 w-full rounded-md border border-white/10 bg-black/40 px-3 text-sm text-white outline-none placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-primary" onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); if (filtered.length) choose(filtered[0]); else addCustomCategory() } if (event.key === 'Escape') setOpen(false) }} />
          <div role="listbox" aria-label="Categories" className="max-h-40 overflow-y-auto">
            {filtered.map((category) => (
              <button key={category} type="button" role="option" aria-selected={value === category} onClick={() => choose(category)} className="category-select-option flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm text-white/80 hover:bg-white/10">
                <span className="flex size-4 items-center justify-center rounded border border-white/25">{value === category && <Check size={12} aria-hidden="true" />}</span>{category}
              </button>
            ))}
            {search.trim() && !options.some((category) => category.toLowerCase() === search.trim().toLowerCase()) && (
              <button type="button" role="option" onClick={addCustomCategory} className="w-full rounded-md px-2 py-2 text-left text-sm text-primary hover:bg-white/10">Use “{search.trim()}”</button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
