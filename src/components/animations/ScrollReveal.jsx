import { useScrollReveal } from '../../hooks/useScrollReveal'

const ScrollReveal = ({ children, delay = 0, duration = 700, animation = 'fadeUp' }) => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const animationClasses = {
    fadeUp: 'opacity-0 translate-y-8',
    FadeIn: 'opacity-0',
    slideLeft: 'opacity-0 -translate-x-12',
    slideRight: 'opacity-0 translate-x-12',
    scaleIn: 'opacity-0 scale-90'
  };

  const visibleClasses = 'opacity-100 translate-y-0 translate-x-0 scale-100 ';

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${isVisible ? visibleClasses : animationClasses[animation] || animationClasses.fadeUp}`}
      style={{
        animationDuration: `${duration}ms`,
        animationDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal
