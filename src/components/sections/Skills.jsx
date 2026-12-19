import { skills as fallbackSkills } from '../../datas/skills'
import usePortfolioContent from '../../hooks/usePortfolioContent'
import {
    Code2, FileCode, FileType, Zap, Globe, Palette, Server, Database,
    Lock, GitBranch, Smartphone, LayoutGrid, Rocket, Sparkles,
} from 'lucide-react'
import FadeIn from '../animations/FadeIn'

const skillIcons = {
    Code2, FileCode, FileType, Zap, Globe, Palette, Server, Database,
    Lock, GitBranch, Smartphone, Figma: LayoutGrid, Rocket,
}

const Skills = () => {
    const skills = usePortfolioContent('skills', fallbackSkills);

    const frontendSkills = new Set(['React.js', 'JavaScript', 'TypeScript', 'Next.js', 'HTML/CSS', 'Tailwind CSS']);
    const backendSkills = new Set(['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'JWT / Auth']);
    const skillCategories = skills.reduce((groups, skill) => {
        const category = skill.category || (frontendSkills.has(skill.name)
            ? 'Frontend Development'
            : backendSkills.has(skill.name) ? 'Backend & APIs' : 'Tools & Others');
        groups[category] = [...(groups[category] || []), skill];
        return groups;
    }, {});

    const getProficiencyLevel = (level) => {
        const levels = {
            'Expert': 95,
            'Advanced': 80,
            'Intermediate': 65,
        };
        return levels[level] || 50;
    };

    const getLevelColor = (level) => {
        const colors = {
            'Expert': 'text-[#BDFF69] bg-[#BDFF69]/20 border-[#BDFF69]/30',
            'Advanced': 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30',
            'Intermediate': 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
        };
        return colors[level] || 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    };

    return (
        <section id='skills' className='relative py-20 bg-black overflow-hidden '>
            <div className="absolute inset-0 overflow-hidden">
                <div className='absolute top-1/4 left-0 w-96 h-96 bg-primary/10 blur-3xl opacity-50 rounded-full' />
                <div className='absolute bottom-1/4 right-0 w-96 h-96 bg-primary/10 blur-3xl opacity-50 rounded-full' />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn delay={100}>
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-8">
                            <Sparkles className='w-4 h-4 text-primary' />
                            <span className="text-sm text-primary font-medium">My Expertise</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
                            Skills & Technologies
                        </h2>
                        <p className="text-lg text-white/60 max-w-2xl mx-auto">
                            A Comprehensive overview of my technical skills & proficiency level
                        </p>
                    </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {Object.entries(skillCategories).map(([category, categorySkills], categoryIndex) => (
                        <FadeIn key={category} delay={categoryIndex * 100}>
                            <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group">
                                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                                    <div className="w-1 h-8 bg-gradient-to-b from-primary/30 to-primary/10 rounded-full"></div>
                                    <h3 className="text-xl font-medium text-white">{category}</h3>
                                </div>

                                <div className="space-y-5">
                                    {categorySkills.map((skill) => {
                                        const IconComponent = skillIcons[skill.icon] || Code2;
                                        const proficiency = getProficiencyLevel(skill.level);

                                        return (
                                            <div key={skill.id} className="space-y-2">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="p-2 bg-white/5 rounded-lg">
                                                            <IconComponent className='w-4 h-4 text-primary' />
                                                        </div>
                                                        <div className="">
                                                            <div className="text-sm font-medium text-white">
                                                                {skill.name}
                                                            </div>
                                                            <div className="text-xs text-white/60">
                                                                {skill.experience}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <span className={`text-xs px-2 py-2 rounded-full border ${getLevelColor(skill.level)}`}>
                                                        {skill.level}
                                                    </span>

                                                </div>
                                                <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                    <div
                                                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary/10 to-primary/80 rounded-full transition-all duration-1000 ease-out"
                                                        style={{ width: `${proficiency}%` }}
                                                    ></div>
                                                </div>

                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none"></div>

                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
