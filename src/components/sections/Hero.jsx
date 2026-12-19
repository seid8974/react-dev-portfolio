import { Star, ChevronDown } from 'lucide-react'
import { SiReact, SiNextdotjs, SiNodedotjs, SiTailwindcss, SiMongodb } from 'react-icons/si'
import FadeIn from '../animations/FadeIn'
import RadialGradientBackground from '../backgrounds/RadialGradientBackground'
import { PERSONAL_INFO, STATS } from '../../utils/constants'
import { scrollToSection } from '../../hooks/useScrollSpy'

const Hero = () => {
    return (
        <section id='home' className='relative min-h-screen flex items-center overflow-hidden bg-black'>
            <RadialGradientBackground variant="hero" />
            <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>

                    {/* Left */}
                    <div className='text-left'>

                        <FadeIn delay={0}>
                            <div className='inline-flex items-center gap-2.5 px-[18px] py-[11px] mb-8 bg-gradient-to-r from-primary/10 via-primary/15 to-primary/20 border border-primary/20 rounded-full'>
                                <Star className='w-4 h-4 text-white fill-white' />
                                <span className='text-xs md:text-sm text-white tracking-[1.2px]'>
                                    {PERSONAL_INFO.title} | Based in {PERSONAL_INFO.location}
                                </span>
                            </div>
                        </FadeIn>

                        <FadeIn delay={100}>
                            <h1 className='text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-6 leading-tight'>
                                {PERSONAL_INFO.heroTitle}
                            </h1>
                        </FadeIn>

                        <FadeIn delay={200}>
                            <p className='text-lg text-white/70 max-w-[550px] mb-8'>
                                {PERSONAL_INFO.heroSubtitle}
                            </p>
                        </FadeIn>

                        <FadeIn delay={300}>
                            <button
                                className='inline-flex items-center gap-0 mb-12 group'
                                onClick={() => scrollToSection('contact')}
                            >
                                <div className='relative z-10 bg-white text-[#212121] rounded-[17px] px-[26px] py-[13px] text-base font-medium border border-white'>
                                    Get in Touch
                                </div>
                            </button>
                        </FadeIn>

                        <FadeIn delay={400}>
                            <div className='grid grid-cols-2 md:grid-cols-4 gap-10 max-w-full'>
                                {STATS.map((stat, index) => (
                                    <div className='text-left border-r border-white/50 pr-10 last:border-r-0' key={index}>
                                        <div className='text-2xl font-normal text-primary mb-[8px] font-mono'>
                                            {stat.value}
                                        </div>
                                        <p className='text-sm text-white leading-tight'>
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>

                    </div>

                    {/* Right */}
                    <FadeIn delay={200}>
                        <div className='relative'>
                            <div className='relative overflow-hidden rounded-2xl aspect-[4/5] max-w-[500px] ml-auto group'>
                                <div className='absolute inset-0 rounded-2xl overflow-hidden '>
                                    <div className='absolute inset-[-2px] bg-gradient-to-r from-primary/20 via-primary/100 to-primary animate-spin-slow rounded-2xl '></div>
                                </div>

                                <div className='relative rounded-2xl overflow-hidden m-[1px] h-[calc(100%-2px)]'>
                                <img src="/images/optimized/hero.jpg" alt="Developer at work" className='w-full h-full object-cover' width="1800" height="1200" loading="eager" fetchPriority="high" decoding="async" />
                                </div>

                                <div className='absolute bottom-6 left-6 z-20'>
                                    <FadeIn delay={500}>
                                        <div className='flex items-center gap-4 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-6 py-2'>
                                            <div className='w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300'>
                                                <SiReact className='w-full h-full text-primary' aria-hidden='true' />
                                            </div>
                                            <div className='w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300'>
                                                <SiNextdotjs className='w-full h-full text-primary' aria-hidden='true' />
                                            </div>
                                            <div className='w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300'>
                                                <SiNodedotjs className='w-full h-full text-primary' aria-hidden='true' />
                                            </div>
                                            <div className='w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300'>
                                                <SiTailwindcss className='w-full h-full text-primary' aria-hidden='true' />
                                            </div>
                                            <div className='w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300'>
                                                <SiMongodb className='w-full h-full text-primary' aria-hidden='true' />
                                            </div>
                                        </div>
                                    </FadeIn>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                </div>
            </div>

            {/* scroll indicator */}
            <button
                type="button"
                onClick={() => scrollToSection('about')}
                className='absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce'
                aria-label='Scroll to About section'
            >
                <ChevronDown className='w-8 h-8 text-primary' />
            </button>
        </section>
    )
}

export default Hero
