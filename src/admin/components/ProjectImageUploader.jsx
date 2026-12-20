import { useRef, useState } from 'react'
import { Check, Copy, ImagePlus, Upload } from 'lucide-react'
import { supabase } from '../auth/supabase'
import { LEGACY_IMAGE_BUCKET, MEDIA_BUCKET } from '../mediaStorage'
import Button from './ui/Button'
import Input from './ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card'

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export default function ProjectImageUploader({ onUploaded, purpose = 'project' }) {
  const inputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const uploadImage = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setMessage('')
    setCopied(false)
    if (!ALLOWED_TYPES.includes(file.type)) {
      setMessage('Choose a JPEG, PNG, WebP, or GIF image.')
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      setMessage('Image must be 5 MB or smaller.')
      return
    }
    if (!supabase) {
      setMessage('Supabase is not configured. Add its URL and publishable key to .env.local.')
      return
    }

    setUploading(true)
    const extension = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'image'
    const folder = purpose === 'profile' ? 'profiles' : purpose === 'testimonial' ? 'testimonials' : 'projects/images'
    const filePath = `${folder}/${crypto.randomUUID()}.${extension}`
    const options = {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false,
    }
    let bucket = MEDIA_BUCKET
    let result = await supabase.storage.from(bucket).upload(filePath, file, options)
    // Keep existing image uploads working until the shared bucket is available.
    if (result.error?.message?.toLowerCase().includes('bucket not found') && bucket !== LEGACY_IMAGE_BUCKET) {
      bucket = LEGACY_IMAGE_BUCKET
      result = await supabase.storage.from(bucket).upload(filePath, file, options)
    }
    const { data, error } = result
    setUploading(false)

    if (error) {
      setMessage(error.message.includes('Bucket not found')
        ? 'Media storage is not available yet.'
        : `Upload failed: ${error.message}`)
      return
    }

    const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(data.path)
    setImageUrl(publicData.publicUrl)
    const draft = purpose === 'profile' ? 'your profile draft' : purpose === 'testimonial' ? 'this testimonial' : 'this project'
    setMessage(onUploaded ? `Image uploaded and added to ${draft}. Save changes to keep it.` : 'Image uploaded. Copy its URL to use it in a project.')
    onUploaded?.(publicData.publicUrl)
  }

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(imageUrl)
      setCopied(true)
    } catch {
      setMessage('Could not copy automatically. Select and copy the image URL below.')
    }
  }

  return (
    <Card>
      <CardHeader className="flex-row items-start gap-3">
        <div className="rounded-lg border border-primary/20 bg-primary/10 p-2 text-primary"><ImagePlus size={18} aria-hidden="true" /></div>
        <div><CardTitle>{purpose === 'profile' ? 'Profile photo upload' : purpose === 'testimonial' ? 'Testimonial photo upload' : 'Project image upload'}</CardTitle><CardDescription className="mt-1">JPEG, PNG, WebP, or GIF · up to 5 MB</CardDescription></div>
      </CardHeader>
      <CardContent className="space-y-3">
        <input ref={inputRef} className="sr-only" type="file" accept={ALLOWED_TYPES.join(',')} onChange={uploadImage} aria-label={`Choose a ${purpose} image`} />
        <Button type="button" variant="secondary" onClick={() => inputRef.current?.click()} disabled={uploading}>
          <Upload size={16} aria-hidden="true" /> {uploading ? 'Uploading…' : 'Choose image'}
        </Button>
        {message && <p role="status" className="text-sm text-white/70">{message}</p>}
        {imageUrl && (
          <div className="flex flex-col gap-3 rounded-lg border border-white/10 p-3 sm:flex-row sm:items-center">
            <img src={imageUrl} alt={`Uploaded ${purpose} preview`} className="size-16 rounded-md border border-white/10 object-cover" />
            <Input readOnly value={imageUrl} aria-label="Uploaded image URL" className="min-w-0 flex-1" />
            <Button type="button" variant="secondary" onClick={copyUrl}><>{copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}{copied ? 'Copied' : 'Copy URL'}</></Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
