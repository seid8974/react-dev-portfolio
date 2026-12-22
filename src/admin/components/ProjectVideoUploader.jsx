import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import { supabase } from '../auth/supabase'
import { LEGACY_IMAGE_BUCKET, MEDIA_BUCKET } from '../mediaStorage'
import Button from './ui/Button'

const VIDEO_TYPES = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/ogg': 'ogg' }
const MAX_VIDEO_SIZE = 20 * 1024 * 1024

export default function ProjectVideoUploader({ onUploaded }) {
  const inputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')

  const upload = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!VIDEO_TYPES[file.type]) {
      setMessage('Choose an MP4, WebM, or Ogg video.')
      return
    }
    if (file.size > MAX_VIDEO_SIZE) {
      setMessage('Choose a video smaller than 20 MB.')
      return
    }
    if (!supabase) {
      setMessage('Supabase is not configured.')
      return
    }
    setUploading(true)
    setMessage('')
    try {
      const path = `projects/videos/${crypto.randomUUID()}.${VIDEO_TYPES[file.type]}`
      let bucket = MEDIA_BUCKET
      let result = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type })
      if (result.error?.message?.toLowerCase().includes('bucket not found') && bucket !== LEGACY_IMAGE_BUCKET) {
        bucket = LEGACY_IMAGE_BUCKET
        result = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type })
      }
      const { data, error } = result
      if (error) throw error
      const { data: video } = supabase.storage.from(bucket).getPublicUrl(data.path)
      onUploaded(video.publicUrl)
      setMessage('Video uploaded. Save changes to publish it.')
    } catch (error) {
      setMessage(`Upload failed: ${error.message || 'Could not upload video.'}`)
    } finally {
      setUploading(false)
    }
  }

  return <div className="space-y-2">
    <input ref={inputRef} type="file" accept="video/mp4,video/webm,video/ogg" className="sr-only" onChange={upload} aria-label="Choose a project video" />
    <Button type="button" variant="secondary" disabled={uploading} onClick={() => inputRef.current?.click()}>
      <Upload size={16} aria-hidden="true" /> {uploading ? 'Uploading…' : 'Choose video'}
    </Button>
    <p className="text-xs text-white/60">MP4, WebM, or Ogg · up to 20 MB</p>
    {message && <p role="status" className="text-sm text-white/70">{message}</p>}
  </div>
}
