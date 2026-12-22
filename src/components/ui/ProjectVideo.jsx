import { ExternalLink, Maximize, Minimize, Pause, PictureInPicture2, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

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
        <VideoFilePlayer src={source.file} title={title} />
      ) : (
        <a href={source.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">Watch demo <ExternalLink size={16} aria-hidden="true" /></a>
      )}
    </section>
  )
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, '0')
  return `${minutes}:${remainingSeconds}`
}

function VideoFilePlayer({ src, title }) {
  const playerRef = useRef(null)
  const videoRef = useRef(null)
  const playbackSpeedId = useId()
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [muted, setMuted] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [fullscreen, setFullscreen] = useState(false)
  const [supportsPictureInPicture, setSupportsPictureInPicture] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      setSupportsPictureInPicture(document.pictureInPictureEnabled && typeof video.requestPictureInPicture === 'function')
    }

    const updateFullscreen = () => setFullscreen(document.fullscreenElement === playerRef.current)
    document.addEventListener('fullscreenchange', updateFullscreen)
    return () => document.removeEventListener('fullscreenchange', updateFullscreen)
  }, [])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => setError('Playback could not be started.'))
    } else {
      video.pause()
    }
  }

  const seekBy = (seconds) => {
    if (videoRef.current) videoRef.current.currentTime = Math.max(0, Math.min(duration, currentTime + seconds))
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  const togglePictureInPicture = async () => {
    const video = videoRef.current
    if (!video) return
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture()
      } else {
        await video.requestPictureInPicture()
      }
    } catch {
      setError('Picture-in-picture could not be started.')
    }
  }

  const toggleFullscreen = async () => {
    const player = playerRef.current
    if (!player) return
    try {
      if (document.fullscreenElement === player) {
        await document.exitFullscreen()
      } else {
        await player.requestFullscreen()
      }
    } catch {
      setError('Fullscreen could not be started.')
    }
  }

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <div ref={playerRef} className="relative aspect-video overflow-hidden rounded-xl bg-black text-white">
      <video
        ref={videoRef}
        src={src}
        preload="metadata"
        playsInline
        onClick={togglePlayback}
        onPlay={() => { setPlaying(true); setError('') }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted || event.currentTarget.volume === 0)}
        onError={() => setError('This video could not be loaded.')}
        className="absolute inset-0 h-full w-full object-contain"
        aria-label={`${title} demo video`}
      />

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-3 pb-3 pt-10 sm:px-5 sm:pb-4">
        <input
          type="range"
          min="0"
          max={duration || 1}
          step="0.1"
          value={Math.min(currentTime, duration || 0)}
          onChange={(event) => {
            const time = Number(event.target.value)
            if (videoRef.current) videoRef.current.currentTime = time
            setCurrentTime(time)
          }}
          aria-label="Seek video"
          className="mb-2 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-primary"
          style={{ background: `linear-gradient(to right, var(--color-primary) ${progress}%, rgb(255 255 255 / 45%) ${progress}%)` }}
        />
        <div className="flex items-center gap-2 text-xs sm:gap-3 sm:text-sm">
          <button type="button" onClick={togglePlayback} className="rounded p-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-primary" aria-label={playing ? 'Pause video' : 'Play video'}>
            {playing ? <Pause size={18} fill="currentColor" aria-hidden="true" /> : <Play size={18} fill="currentColor" aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => seekBy(-10)} className="rounded p-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-primary" aria-label="Go back 10 seconds" title="Back 10 seconds">
            <SkipBack size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => seekBy(10)} className="rounded p-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-primary" aria-label="Go forward 10 seconds" title="Forward 10 seconds">
            <SkipForward size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={toggleMute} className="rounded p-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-primary" aria-label={muted ? 'Unmute video' : 'Mute video'}>
            {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </button>
          <span className="min-w-[4.5rem] tabular-nums" aria-label="Video time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
          <span className="flex-1" />
          <label className="sr-only" htmlFor={playbackSpeedId}>Playback speed</label>
          <select
            id={playbackSpeedId}
            value={playbackRate}
            onChange={(event) => {
              const rate = Number(event.target.value)
              setPlaybackRate(rate)
              if (videoRef.current) videoRef.current.playbackRate = rate
            }}
            className="rounded bg-black/50 px-1.5 py-1 text-xs focus-visible:outline-2 focus-visible:outline-primary"
          >
            {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => <option key={rate} value={rate}>{rate}x</option>)}
          </select>
          {supportsPictureInPicture && <button type="button" onClick={togglePictureInPicture} className="rounded p-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-primary" aria-label="Open picture-in-picture">
            <PictureInPicture2 size={18} aria-hidden="true" />
          </button>}
          <button type="button" onClick={toggleFullscreen} className="rounded p-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-primary" aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}>
            {fullscreen ? <Minimize size={18} aria-hidden="true" /> : <Maximize size={18} aria-hidden="true" />}
          </button>
        </div>
        {error && <p role="status" className="mt-2 text-xs text-red-300">{error}</p>}
      </div>
    </div>
  )
}
