import { ExternalLink } from 'lucide-react'

function getVideoSource(value) {
  try {
    const url = new URL(value)
    if (!['https:', 'http:'].includes(url.protocol)) return null
    const host = url.hostname.toLowerCase().replace(/^www\./, '')
    let id = ''
    if (host === 'youtu.be') id = url.pathname.split('/')[1]
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      id = url.searchParams.get('v') || (/^\/(?:embed|shorts)\/([^/]+)/.exec(url.pathname)?.[1] ?? '')
    }
    if (/^[\w-]{11}$/.test(id)) return { embed: `https://www.youtube-nocookie.com/embed/${id}` }
    if (/\.(mp4|webm|ogg)$/i.test(url.pathname)) return { file: url.href }
    return { link: url.href }
  } catch {
    return null
  }
}

export default function ProjectVideo({ url, title }) {
  const source = getVideoSource(url)
  if (!source) return null

  return (
    <section id="demo-video" className="mb-8 scroll-mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
      <h2 className="mb-4 text-xl font-semibold">Demo video</h2>
      {source.embed ? (
        <iframe src={source.embed} title={`${title} demo video`} className="aspect-video w-full rounded-xl" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen loading="lazy" />
      ) : source.file ? (
        <video src={source.file} controls preload="none" className="aspect-video w-full rounded-xl" aria-label={`${title} demo video`} />
      ) : (
        <a href={source.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">Watch demo <ExternalLink size={16} aria-hidden="true" /></a>
      )}
    </section>
  )
}
