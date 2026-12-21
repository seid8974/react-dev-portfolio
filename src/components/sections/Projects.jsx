import {
  Target,
  Globe,
  Zap,
  Briefcase,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import React, { useState, useRef, useEffect, useMemo } from "react";
import { projects as fallbackProjects } from "../../datas/projects";
import usePortfolioContent from "../../hooks/usePortfolioContent";
import FadeIn from "../animations/FadeIn";
import ProjectCard from "../ui/ProjectCard";
import { getScrollBehavior } from '../../utils/motion'

const Projects = () => {
  const projects = usePortfolioContent('projects', fallbackProjects);
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = useMemo(() => ['All', ...new Set(projects.flatMap((project) => project.categories?.length ? project.categories : project.category ? [project.category] : []))], [projects]);
  const selectedCategory = categories.includes(activeCategory) ? activeCategory : 'All';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCardCount, setVisibleCardCount] = useState(1);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const updateVisibleCardCount = () => {
      const slide = container.querySelector("[data-project-slide]");
      if (!slide) return;
      setVisibleCardCount(Math.max(1, Math.floor((container.clientWidth + 24) / (slide.offsetWidth + 24))));
    };

    updateVisibleCardCount();
    const observer = new ResizeObserver(updateVisibleCardCount);
    observer.observe(container);
    return () => observer.disconnect();
  }, [activeCategory]);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => (project.categories?.length ? project.categories : [project.category]).includes(selectedCategory));

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: getScrollBehavior() });
    }
  };

  const scrollToIndex = (index) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const slide = container.querySelector("[data-project-slide]");
      const maxIndex = Math.max(0, filteredProjects.length - visibleCardCount);
      const safeIndex = Math.min(Math.max(index, 0), maxIndex);
      setCurrentIndex(safeIndex);
      container.scrollTo({
        left: slide ? (slide.offsetWidth + 24) * safeIndex : 0,
        behavior: getScrollBehavior(),
      });
    }
  };

  const nextSlide = () => {
    const maxIndex = Math.max(0, filteredProjects.length - visibleCardCount);
    const newIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
    scrollToIndex(newIndex);
  };

  const prevSlide = () => {
    const maxIndex = Math.max(0, filteredProjects.length - visibleCardCount);
    const newIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
    scrollToIndex(newIndex);
  };

  const categoryIcons = {
    All: Target,
    "Web Apps": Globe,
    "Full Stack": Zap,
  };
  const maxSlideIndex = Math.max(0, filteredProjects.length - visibleCardCount);

  useEffect(() => {
    const container = scrollContainerRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!container || interactionPaused || maxSlideIndex === 0 || motion.matches) return;
    let frame;
    let previous;
    let position = container.scrollLeft;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; previous = undefined; });
    observer.observe(container);
    const tick = (time) => {
      if (visible && !document.hidden && previous !== undefined) {
        position += Math.min(time - previous, 50) * 0.012;
        const halfTrack = container.scrollWidth / 2;
        if (halfTrack > 0 && position >= halfTrack) position -= halfTrack;
        container.scrollLeft = position;
      }
      previous = time;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const stopForMotion = () => { if (motion.matches) cancelAnimationFrame(frame); };
    motion.addEventListener('change', stopForMotion);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); motion.removeEventListener('change', stopForMotion); };
  }, [interactionPaused, maxSlideIndex]);

  return (
    <section id="projects" className="relative py-20 bg-black overflow-hidden ">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/20 blur-3xl opacity-20 rounded-full" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/20 blur-3xl opacity-20 rounded-full" />
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-primary/10 blur-3xl opacity-20 rounded-full" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-8">
              <Briefcase className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">My Work</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Showcasing my best work and achievements
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                aria-pressed={selectedCategory === category}
                className={`group relative px-6 py-3 rounded-full font-medium transition-all duration-300 ${selectedCategory === category ? "text-white" : "text-white/60 hover:text-white"}`}
              >
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${selectedCategory === category ? "bg-primary/10 opacity-100" : "bg-white/5 border-white/10 group-hover:bg-white/10"}`}
                />

                <div className="relative flex items-center gap-2">
                  {React.createElement(categoryIcons[category] || Briefcase, {
                    className: "w-4 h-4",
                  })}
                  <span className="text-sm">{category}</span>
                </div>

                {selectedCategory === category && (
                  <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-50 -z-10" />
                )}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="relative" onMouseEnter={(event) => {
            setInteractionPaused(true);
            const hoveredCard = event.target.closest('[data-project-slide]');
            const container = scrollContainerRef.current;
            if (hoveredCard && container) {
              const cardLeft = hoveredCard.offsetLeft;
              const cardRight = cardLeft + hoveredCard.offsetWidth;
              const viewLeft = container.scrollLeft;
              const viewRight = viewLeft + container.clientWidth;
              if (cardLeft < viewLeft || cardRight > viewRight) {
                container.scrollTo({ left: Math.max(0, cardLeft - 12), behavior: getScrollBehavior() });
              }
            }
          }} onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) setInteractionPaused(false); }} onFocusCapture={() => setInteractionPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false); }} onTouchStart={() => setInteractionPaused(true)} onTouchEnd={() => setInteractionPaused(false)} onTouchCancel={() => setInteractionPaused(false)}>
            <div
              className="overflow-x-auto overscroll-x-contain hide-scrollbar scroll-auto"
              ref={scrollContainerRef}
              tabIndex={0}
              aria-label="Project cards. Use the left and right arrow keys to browse."
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  nextSlide();
                } else if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  prevSlide();
                }
              }}
              onScroll={(event) => {
                const slide = event.currentTarget.querySelector("[data-project-slide]");
                if (slide) setCurrentIndex(Math.min(maxSlideIndex, Math.round(event.currentTarget.scrollLeft / (slide.offsetWidth + 24))));
              }}
            >
              <div className="flex gap-6 pb-4">
                <div className="flex shrink-0 gap-6">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    data-project-slide
                    className="flex w-[calc(100vw-2rem)] md:w-[calc((min(100vw-3rem,80rem)-3rem)/2)] lg:w-[calc((min(100vw-4rem,80rem)-3rem)/3)] shrink-0"
                  >
                    <ProjectCard project={project} />
                  </div>
                ))}
                </div>
                {maxSlideIndex > 0 && <div aria-hidden="true" inert className="flex shrink-0 gap-6">
                  {filteredProjects.map((project) => <div key={project.id} className="flex w-[calc(100vw-2rem)] md:w-[calc((min(100vw-3rem,80rem)-3rem)/2)] lg:w-[calc((min(100vw-4rem,80rem)-3rem)/3)] shrink-0"><ProjectCard project={project} /></div>)}
                </div>}
              </div>
            </div>

            {filteredProjects.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="flex absolute left-0 top-1/2 -translate-x-2 lg:-translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed z-10"
                  aria-label="Previous Projects"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>

                <button
                  onClick={nextSlide}
                  className="flex absolute right-0 top-1/2 translate-x-2 lg:translate-x-4 items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Next Projects"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}

            {maxSlideIndex > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
                {Array.from({ length: maxSlideIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToIndex(index)}
                    className={`transition-all duration-300 rounded-full ${index === currentIndex ? "bg-primary w-6 h-2" : "bg-white/60 w-2 h-2 hover:bg-white/80"}`}
                    aria-label={`Go to project group ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Projects;
