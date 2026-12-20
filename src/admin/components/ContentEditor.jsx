import { useState } from 'react'
import Button from './ui/Button'
import Input from './ui/Input'
import ProjectImageUploader from './ProjectImageUploader'
import ProjectVideoUploader from './ProjectVideoUploader'
import CategoryCombobox from './CategoryCombobox'
import { getInitialPreviewType } from '../../utils/projectPreview'

const fieldsByType = {
  projects: [
    ['title', 'Title'], ['slug', 'URL slug'], ['categories', 'Category', 'categories'], ['description', 'Description', 'textarea'],
    ['technologies', 'Technologies (comma separated)'], ['githubUrl', 'Source code URL (optional)', 'url'],
    ['caseStudy.problem', 'Case study: problem', 'textarea'], ['caseStudy.contribution', 'Case study: what you built', 'textarea'],
    ['caseStudy.technicalChoices', 'Case study: tools and approach', 'textarea'], ['caseStudy.outcome', 'Case study: result', 'textarea'],
  ],
  skills: [['name', 'Name'], ['category', 'Category'], ['icon', 'Icon name'], ['level', 'Level'], ['experience', 'Experience']],
  services: [['title', 'Title'], ['icon', 'Icon name'], ['description', 'Description', 'textarea']],
  testimonials: [['name', 'Name'], ['role', 'Role'], ['company', 'Company'], ['image', 'Image URL (optional)'], ['quote', 'Quote', 'textarea']],
}

const readPath = (object, path) => path.split('.').reduce((value, key) => value?.[key], object) ?? ''

export default function ContentEditor({ type, entry, isNew = false, onSave, onCancel, saving }) {
  const [values, setValues] = useState(() => ({ ...entry, caseStudy: entry.caseStudy || {} }))
  const [error, setError] = useState('')
  const [previewType, setPreviewType] = useState(() => getInitialPreviewType(entry))
  const [previewChanged, setPreviewChanged] = useState(isNew)

  const setField = (path, value) => {
    if (path.includes('.')) {
      const [parent, child] = path.split('.')
      setValues((current) => ({ ...current, [parent]: { ...current[parent], [child]: value } }))
    } else {
      setValues((current) => ({ ...current, [path]: value }))
    }
  }

  const submit = async (event) => {
    event.preventDefault()
    const item = { ...values }
    if (type === 'projects') {
      if (previewChanged) item.previewType = previewType
      item.slug = (item.slug || item.title).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      item.categories = Array.isArray(item.categories) ? item.categories : item.category ? [item.category] : []
      item.category = item.categories[0] || ''
      item.technologies = Array.isArray(item.technologies)
        ? item.technologies
        : item.technologies.split(',').map((value) => value.trim()).filter(Boolean)
    }
    try {
      await onSave(item)
    } catch (saveError) {
      setError(saveError.message || 'Could not save this item.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="content-editor-title" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101111] p-5 shadow-2xl sm:p-7">
        <h2 id="content-editor-title" className="mb-5 text-xl font-semibold">{isNew ? 'Add' : 'Edit'} {type.slice(0, -1)}</h2>
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={submit}>
          {fieldsByType[type].map(([key, label, kind]) => (
            <div key={key} className={kind === 'textarea' ? 'sm:col-span-2' : ''}>
              <label className="grid gap-1.5 text-sm text-white/70">
                <span>{label}</span>
                {kind === 'categories' ? (
                  <CategoryCombobox value={values.category || values.categories?.[0] || ''} onChange={(category) => { setField('category', category); setField('categories', category ? [category] : []) }} />
                ) : kind === 'textarea' ? (
                  <textarea value={readPath(values, key)} onChange={(event) => setField(key, event.target.value)} rows={3} className="w-full rounded-lg border border-white/10 bg-[#17191b] px-3 py-2 text-sm text-white outline-none placeholder:text-white/40 focus-visible:ring-2 focus-visible:ring-primary" />
                ) : (
                  <Input type={kind === 'url' ? 'url' : 'text'} placeholder={key === 'demoVideoUrl' ? 'YouTube or video file URL' : undefined} value={key === 'technologies' && Array.isArray(values.technologies) ? values.technologies.join(', ') : readPath(values, key)} onChange={(event) => setField(key, event.target.value)} required={['title', 'name', 'description', 'quote'].includes(key)} />
                )}
              </label>
            </div>
          ))}
          {type === 'testimonials' && <div className="sm:col-span-2">
            <ProjectImageUploader purpose="testimonial" onUploaded={(url) => setField('image', url)} />
          </div>}
          {type === 'projects' && <fieldset className="grid gap-4 rounded-xl border border-white/10 p-4 sm:col-span-2">
            <legend className="px-1 text-sm font-medium">Project preview</legend>
            <p className="text-sm text-white/60">Choose one preview. You can also leave it empty.</p>
            <label className="grid gap-1.5 text-sm text-white/70">Preview type
              <select value={previewType} onChange={(event) => { setPreviewType(event.target.value); setPreviewChanged(true) }} className="h-10 rounded-lg border border-white/10 bg-[#17191b] px-3 text-white focus-visible:ring-2 focus-visible:ring-primary">
                <option value="none">No preview</option><option value="image">Image</option><option value="video">Video</option><option value="live">Live link</option>
              </select>
            </label>
            {previewType !== 'none' && <label className="grid gap-1.5 text-sm text-white/70">
              {previewType === 'image' ? 'Image URL' : previewType === 'video' ? 'Demo video URL' : 'Live demo URL'}
              <Input type={previewType === 'image' ? 'text' : 'url'} value={values[previewType === 'image' ? 'image' : previewType === 'video' ? 'demoVideoUrl' : 'demoUrl'] || ''} onChange={(event) => { setField(previewType === 'image' ? 'image' : previewType === 'video' ? 'demoVideoUrl' : 'demoUrl', event.target.value); setPreviewChanged(true) }} />
            </label>}
            {previewType === 'image' && <ProjectImageUploader onUploaded={(url) => { setField('image', url); setPreviewChanged(true) }} />}
            {previewType === 'video' && <>
              <ProjectVideoUploader onUploaded={(url) => { setField('demoVideoUrl', url); setPreviewChanged(true) }} />
              <p className="text-xs text-white/60">You can also paste a YouTube link or a direct video URL.</p>
            </>}
          </fieldset>}
          {error && <p role="alert" className="sm:col-span-2 text-sm text-red-400">{error}</p>}
          <div className="flex justify-end gap-2 border-t border-white/10 pt-4 sm:col-span-2">
            <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</Button>
          </div>
        </form>
      </section>
    </div>
  )
}
