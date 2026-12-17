import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { FaGithub } from 'react-icons/fa'
import { projects } from '../datas/projects'
import NotFound from './NotFound'

const sections = [
  { key: 'problem', title: 'The problem' },
  { key: 'contribution', title: 'My contribution' },
  { key: 'technicalChoices', title: 'Technical choices' },
  { key: 'outcome', title: 'What it delivers' },
]

const ProjectCaseStudy = () => {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) return <NotFound />

  return (
    <main className="min-h-screen bg-black px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to projects
        </Link>

        <header className="mb-10 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-sm text-primary">
              {project.category}
            </p>
            <h1 className="mb-5 text-4xl font-semibold sm:text-5xl">{project.title}</h1>
            <p className="text-lg leading-relaxed text-white/65">{project.description}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-black transition hover:bg-primary/90"
                >
                  Live demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-white transition hover:bg-white/10"
                >
                  Source code <FaGithub className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="max-h-[420px] w-full rounded-2xl border border-white/10 object-cover"
          />
        </header>

        <section className="mb-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-semibold">Technologies</h2>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-lg border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm text-primary">
                {technology}
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          {sections.map(({ key, title }) => (
            <section key={key} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <h2 className="mb-3 text-xl font-semibold text-primary">{title}</h2>
              <p className="leading-relaxed text-white/70">{project.caseStudy[key]}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

export default ProjectCaseStudy
