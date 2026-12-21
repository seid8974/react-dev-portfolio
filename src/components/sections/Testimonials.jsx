import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { testimonials as fallbackTestimonials } from '../../datas/testimonials'
import usePortfolioContent from '../../hooks/usePortfolioContent'
import FadeIn from '../animations/FadeIn'

const AUTOPLAY_INTERVAL = 5000

const Testimonials = () => {
  const testimonials = usePortfolioContent('testimonials', fallbackTestimonials)
  const [slide, setSlide] = useState({ index: 0, previous: null, direction: 1, step: 0 })
  const touchStart = useRef(null)
  const [touching, setTouching] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const selectedIndex = testimonials.length ? slide.index % testimonials.length : 0

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = () => {
      setReducedMotion(preference.matches)
    }
    preference.addEventListener('change', handleChange)
    return () => preference.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (hovered || focused || touching || reducedMotion || testimonials.length < 2) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide((current) => ({ index: (current.index + 1) % testimonials.length, previous: current.index % testimonials.length, direction: 1, step: current.step + 1 }))
    }, AUTOPLAY_INTERVAL)
    return () => window.clearInterval(timer)
  }, [hovered, focused, touching, reducedMotion, testimonials.length])

  const scrollToIndex = (index) => {
    setSlide((current) => {
      const previous = current.index % testimonials.length
      if (previous === index) return current
      return { index, previous, direction: index > previous ? 1 : -1, step: current.step + 1 }
    })
  }

  const changeSlide = (direction) => {
    const nextIndex = (selectedIndex + direction + testimonials.length) % testimonials.length
    setSlide((current) => ({ index: nextIndex, previous: current.index % testimonials.length, direction, step: current.step + 1 }))
  }

  const handleTouchEnd = (event) => {
    const start = touchStart.current
    const end = event.changedTouches[0]
    touchStart.current = null
    setTouching(false)
    if (!start || !end || testimonials.length < 2) return
    const dx = end.clientX - start.x
    const dy = end.clientY - start.y
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) changeSlide(dx < 0 ? 1 : -1)
  }

  if (!testimonials.length) return null

  return (
    <section id="testimonials" className="relative overflow-hidden bg-black py-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <Quote className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="text-sm font-medium uppercase tracking-wider text-primary">Testimonials</span>
            </div>
            <h2 className="mx-auto mb-4 max-w-2xl text-4xl font-normal text-white lg:text-5xl">
              Trusted by forward-thinking teams
            </h2>
            <p className="mx-auto max-w-xl text-lg text-white/60">
              Feedback from people I’ve worked with on web projects.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="relative" role="region" aria-roledescription="carousel" aria-label="Testimonials"
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }}
            onPointerLeave={(event) => { if (event.pointerType === 'mouse') setHovered(false) }}
            onFocus={() => setFocused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
            <div className="overflow-hidden" style={{ touchAction: 'pan-y' }}
              onTouchStart={(event) => { const touch = event.touches[0]; if (touch) { touchStart.current = { x: touch.clientX, y: touch.clientY }; setTouching(true) } }}
              onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStart.current = null; setTouching(false) }}
              aria-live={hovered || focused || reducedMotion ? 'polite' : 'off'}>
              <div className="grid">
                {testimonials.map((testimonial, index) => {
                  const active = index === selectedIndex
                  const outgoing = !active && !reducedMotion && slide.previous === index
                  const animation = slide.step && !reducedMotion && (active || outgoing)
                    ? `${active ? 'testimonial-enter' : 'testimonial-exit'} 900ms ease-in-out both` : undefined
                  return <article key={`${testimonial.id}-${slide.step}`} className={`col-start-1 row-start-1 w-full px-4 ${active ? 'z-10' : outgoing ? 'pointer-events-none' : 'hidden'}`} style={{ animation, '--slide-direction': slide.direction }} aria-hidden={!active} aria-roledescription="slide" aria-label={`${index + 1} of ${testimonials.length}`}>
                    <div className="mx-auto flex max-w-4xl flex-col items-stretch gap-6 md:flex-row">
                      <div className="relative h-72 w-full shrink-0 overflow-hidden rounded-2xl bg-white/5 md:w-1/3">
                        {testimonial.image ? (
                          <img src={testimonial.image} alt={testimonial.name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-5xl font-semibold text-primary" aria-label={`${testimonial.name} portrait unavailable`}>
                            {testimonial.name.split(' ').map((part) => part[0]).join('')}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between py-4">
                        <div className="mb-6">
                          <Quote className="mb-4 h-7 w-7 text-primary opacity-60" aria-hidden="true" />
                          <p className="text-lg leading-relaxed text-white md:text-xl">“{testimonial.quote}”</p>
                        </div>
                        <div>
                          <p className="mb-1 font-medium text-white">{testimonial.name}</p>
                          <p className="text-sm text-white/60">{testimonial.role}, {testimonial.company}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                })}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => scrollToIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${index === selectedIndex ? 'w-6 bg-primary' : 'w-2 bg-white/30 hover:bg-white/50'}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={index === selectedIndex ? 'true' : undefined}
                />
              ))}
            </div>


            <button
              type="button"
              onClick={() => changeSlide(-1)}
              className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-x-2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition hover:bg-white/20 lg:-translate-x-4 lg:h-12 lg:w-12"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>
            <button
              type="button"
              onClick={() => changeSlide(1)}
              className="absolute right-0 top-1/2 z-10 flex h-10 w-10 translate-x-2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition hover:bg-white/20 lg:translate-x-4 lg:h-12 lg:w-12"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export default Testimonials
