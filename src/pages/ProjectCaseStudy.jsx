import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { FaGithub } from 'react-icons/fa'
import { projects as fallbackProjects } from '../datas/projects'
import usePortfolioContent from '../hooks/usePortfolioContent'
import NotFound from './NotFound'
import ProjectVideo from '../components/ui/ProjectVideo'
import { getProjectPreview } from '../utils/projectPreview'

const sections = [
  { key: 'problem', title: 'The problem' },
  { key: 'contribution', title: 'What I built' },
  { key: 'technicalChoices', title: 'Tools and approach' },
  { key: 'outcome', title: 'Result' },
]

const ProjectCaseStudy = () => {
  const { slug } = useParams()
  const { hash } = useLocation()
  const { items: projects, status } = usePortfolioContent('projects', fallbackProjects, true)
  const project = projects.find((item) => item.slug === slug)

  useEffect(() => {
    if (hash === '#demo-video' && project) document.getElementById('demo-video')?.scrollIntoView()
  }, [hash, project])

  if (!project && status === 'loading') return <main className="flex min-h-screen items-center justify-center bg-black text-white/70" role="status">Loading case study…</main>
  if (!project && status === 'error') return <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-4 text-white" role="alert">
    <p>Could not load this case study. Please try again.</p>
    <button type="button" onClick={() => window.location.reload()} className="rounded-lg border border-white/20 px-4 py-2">Try again</button>
    <Link to="/#projects" className="text-primary">Back to projects</Link>
  </main>
  if (!project) return <NotFound />
  const preview = getProjectPreview(project)
  const hasVisualPreview = preview.image || preview.video

  return (
    <main className="min-h-screen bg-black px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to projects
        </Link>

        <header className={`mb-12 grid gap-8 ${hasVisualPreview ? 'lg:grid-cols-[0.9fr_1.1fr] lg:items-center' : ''}`}>
          <div>
            <p className="mb-4 inline-flex rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-sm text-primary">
              {project.category}
            </p>
            <h1 className="mb-5 text-4xl font-semibold sm:text-5xl">{project.title}</h1>
            <p className="text-lg leading-relaxed text-white/75">{project.description}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              {preview.live && (
                <a
                  href={preview.live}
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

          {preview.video ? <ProjectVideo url={preview.video} title={project.title} /> : preview.image && <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-2 shadow-2xl shadow-primary/5">
              <img
                src={preview.image}
                alt={`${project.title} application screenshot`}
                className="aspect-video w-full rounded-xl object-contain"
                fetchPriority="high"
              />
              <figcaption className="px-3 pb-2 pt-3 text-sm text-white/60">
                {project.title} — project preview
              </figcaption>
            </figure>}
        </header>

        {!!project.technologies?.length && <section className="mb-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-semibold">Tools used</h2>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-lg border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm text-primary">
                {technology}
              </li>
            ))}
          </ul>
        </section>}

        <div className="grid gap-5 md:grid-cols-2">
          {sections.filter(({ key }) => project.caseStudy?.[key]).map(({ key, title }) => (
            <section key={key} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <h2 className="mb-3 text-xl font-semibold text-primary">{title}</h2>
              <p className="leading-relaxed text-white/75">{project.caseStudy[key]}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

export default ProjectCaseStudy
