import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useRef, useState } from 'react'
import { testimonials as fallbackTestimonials } from '../../datas/testimonials'
import usePortfolioContent from '../../hooks/usePortfolioContent'
import FadeIn from '../animations/FadeIn'
import { getScrollBehavior } from '../../utils/motion'

const Testimonials = () => {
  const testimonials = usePortfolioContent('testimonials', fallbackTestimonials)
  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollContainerRef = useRef(null)

  const scrollToIndex = (index) => {
    setCurrentIndex(index)
    scrollContainerRef.current?.scrollTo({
      left: scrollContainerRef.current.offsetWidth * index,
      behavior: getScrollBehavior(),
    })
  }

  const changeSlide = (direction) => {
    const nextIndex = (currentIndex + direction + testimonials.length) % testimonials.length
    scrollToIndex(nextIndex)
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
          <div className="relative">
            <div ref={scrollContainerRef} className="overflow-x-hidden scroll-smooth" style={{ scrollSnapType: 'x mandatory' }}>
              <div className="flex">
                {testimonials.map((testimonial) => (
                  <article key={testimonial.id} className="w-full shrink-0 px-4" style={{ scrollSnapAlign: 'start' }}>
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
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => scrollToIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-6 bg-primary' : 'w-2 bg-white/30 hover:bg-white/50'}`}
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={index === currentIndex ? 'true' : undefined}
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
