import { Code2, Download, Sparkles } from 'lucide-react';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs, SiMongodb } from 'react-icons/si';
import { PERSONAL_INFO, ABOUT_STATS } from '../../utils/constants';
import FadeIn from '../animations/FadeIn';
import RadialGradientBackground from '../backgrounds/RadialGradientBackground';

const About = () => {

  const skills = [
    { name: 'React.js', icon: SiReact, color: '#61DAFB' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    { name: 'TypeScript', icon: SiTypescript, color: '#317BC6' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#068604' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A24B' },
  ];

  return (
    <section id='about' className='relative py-20 bg-black overflow-hidden'>
      <RadialGradientBackground variant="about" />

      <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* main grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20'>

          {/* Left */}
          <div className='flex flex-col gap-12'>
            <div className="flex flex-col gap-8">

              <FadeIn delay={60}>
                <div className='inline-flex items-center gap-2.5 px-5 py-2.5 mb-8 bg-primary/10 border border-primary/30 rounded-full w-fit'>
                  <Code2 className='w-4 h-4 text-primary' />
                  <span className='text-sm  text-primary font-medium'>
                    Full-Stack Developer
                  </span>
                  <Sparkles className='w-4 h-4 text-primary' />
                </div>
              </FadeIn>


              <FadeIn delay={100}>
                <h2 className='text-4xl lg:text-5xl font-normal text-white leading-tight'>
                  Crafting Digital Experiences That Matter
                </h2>
              </FadeIn>

              <FadeIn delay={200}>
                <div className="flex flex-col gap-4">
                  {PERSONAL_INFO.bio.map((paragraph, index) => (
                    <p key={index} className='text-base text-white/70 leading-relaxed'>
                      {paragraph}
                    </p>
                  ))}
                </div>

              </FadeIn>

              <FadeIn delay={300}>
                <div className="grid grid-cols-3 gap-6">
                  {ABOUT_STATS.map((stat, index) => (
                    <div key={index} className='relative'>
                      <div className="absolute -left-4 top-0 h-full w-1 rounded-full bg-gradient-to-b from-primary via-primary/50 to-primary/20" />
                      <div className="mb-2 font-mono text-3xl font-normal text-white">{stat.value}</div>
                      <p className="text-sm leading-snug text-white/60">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>

            </div>


            <FadeIn delay={400}>
              <button
                onClick={() => window.open(PERSONAL_INFO.resumeUrl, '_blank')}
                className='inline-flex items-center gap-3 bg-white hover:bg-white/90 text-black rounded-full px-8 py-6 text-base font-medium transition-all duration-300 w-fit group'
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300" />
                Download Resume
              </button>
            </FadeIn>

          </div>



          {/* Right */}
          <FadeIn delay={200}>
            <div className='grid grid-cols-2 gap-4'>
              <div className='col-span-2 relative group'>
                <div className='absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300'>
                </div>

                <div className='relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full'>
                  <div className='flex items-start gap-4'>
                    <div className='p-3 bg-primary/10 rounded-xl'>
                      <Code2 className='w-6 h-6 text-primary' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='text-lg font-semibold text-white mb-2'>Expertise</h3>
                      <p className='text-sm text-white/70 leading-relaxed'>
                        Specialized in Building scalable web applications with modern technologies and best practices
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              <div className="relative group">
                <div className='absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300'></div>
                <div className='relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full'>
                  <div className='p-3 bg-primary/10 rounded-xl w-fit mb-4'>
                    <Sparkles className='w-5 h-5 text-primary' />
                  </div>
                  <h3 className='text-base font-semibold text-white mb-2'>Clean Code</h3>
                  <p className='text-sm text-white/70 leading-relaxed'>
                    Writing maintainable, well-documented code that scales.
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className='absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300'></div>
                <div className='relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full'>
                  <div className='p-3 bg-primary/10 rounded-xl w-fit mb-4'>
                    <Download className='w-5 h-5 text-primary' />
                  </div>
                  <h3 className='text-base font-semibold text-white mb-2'>Performance</h3>
                  <p className='text-sm text-white/70 leading-relaxed'>
                    Optimizing For Speed and Efficiency in every Project.
                  </p>
                </div>
              </div>

              <div className="col-span-2 rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="mb-1 font-semibold text-primary">Clear</p>
                    <p className="text-xs text-white/60">Communication</p>
                  </div>
                  <div>
                    <p className="mb-1 font-semibold text-primary">Thoughtful</p>
                    <p className="text-xs text-white/60">Problem solving</p>
                  </div>
                  <div>
                    <p className="mb-1 font-semibold text-primary">Reliable</p>
                    <p className="text-xs text-white/60">Collaboration</p>
                  </div>
                </div>
              </div>

            </div>
          </FadeIn>

        </div>


        <FadeIn delay={500}>
          <div className='flex flex-col items-center gap-8'>
            <div className='text-center'>
              <h2 className='text-2xl font-normal text-white mb-2'>
                Tech Stack & Expertise
              </h2>
              <p className="text-sm text-white/60">
                Technologies I work with to build amazing production
              </p>
            </div>

            <div className="tech-marquee w-full max-w-4xl overflow-hidden" role="region" aria-label="Technology stack">
              <div className="tech-marquee-track flex w-max">
                {[false, true].map((isDuplicate) => (
                  <div
                    key={isDuplicate ? 'duplicate' : 'technologies'}
                    className="tech-marquee-group flex shrink-0"
                    role={isDuplicate ? undefined : 'list'}
                    aria-hidden={isDuplicate ? 'true' : undefined}
                  >
                    {skills.map((skill) => (
                      <div
                        key={`${isDuplicate ? 'duplicate-' : ''}${skill.name}`}
                        className='group relative flex h-28 w-[136px] shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-primary/50 hover:bg-white/10'
                        role={isDuplicate ? undefined : 'listitem'}
                      >
                        <skill.icon className='text-3xl text-primary' aria-hidden='true' />
                        <div className="text-center text-sm font-medium text-white/80">{skill.name}</div>
                        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-primary/0 transition-all duration-300 group-hover:from-primary/10 group-hover:to-primary/10" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>


      </div>

    </section>
  )
}

export default About
