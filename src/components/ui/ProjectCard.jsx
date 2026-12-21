import { ArrowRight, Code2, ExternalLink, Play } from "lucide-react";
import { useEffect, useId, useRef, useState } from 'react'
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { getProjectPreview } from '../../utils/projectPreview'

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false)
  const [technologiesExpanded, setTechnologiesExpanded] = useState(false)
  const [descriptionOverflows, setDescriptionOverflows] = useState(false)
  const [failedImage, setFailedImage] = useState('')
  const descriptionRef = useRef(null)
  const descriptionId = useId()
  const { title, description, technologies, githubUrl } =
    project;

  useEffect(() => {
    const element = descriptionRef.current
    if (!element || expanded) return
    const observer = new ResizeObserver(() => {
      setDescriptionOverflows(element.scrollHeight > element.clientHeight + 1)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [description, expanded])
  const { image, video } = getProjectPreview(project)
  const showImage = Boolean(image && image !== failedImage)
  const demoUrl = project.demoUrl
  const iconLinkClass = "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
  const links = (demoUrl || video || githubUrl) && <div className="flex items-center gap-2">
    {demoUrl && <a href={demoUrl} target="_blank" rel="noopener noreferrer" className={iconLinkClass} aria-label={`Live demo for ${title}`} title="Live demo"><ExternalLink size={17} aria-hidden="true" /></a>}
    {video && <Link to={`/projects/${project.slug}#demo-video`} className={iconLinkClass} aria-label={`Watch demo for ${title}`} title="Watch demo"><Play size={17} aria-hidden="true" /></Link>}
    {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={iconLinkClass} aria-label={`Source code for ${title}`} title="Source code"><FaGithub size={17} aria-hidden="true" /></a>}
  </div>

  return (
    <div className="group relative flex h-full w-full flex-col bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300">
      <div className="relative h-48 sm:h-52 shrink-0 overflow-hidden">
        {showImage ? <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={() => setFailedImage(image)}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        /> : <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950" aria-hidden="true">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-primary shadow-lg">
            <Code2 size={32} />
          </div>
        </div>}

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-40 group-hover:opacity-45 transition-opacity duration-300" />

        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-xs font-medium text-white bg-black/40 backdrop-blur-sm border border-white/20 rounded-full">
            {project.categories?.join(' · ') || project.category}
          </span>
        </div>
        <div className="absolute bottom-4 right-4">{links}</div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className={expanded ? '' : 'min-h-[5.5rem]'}>
          <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#ABFF80] transition-colors duration-300">
            {title}
          </h3>
          <p id={descriptionId} ref={descriptionRef} className={`text-white/75 text-sm leading-relaxed ${expanded ? '' : 'line-clamp-2'}`}>
            {description}
          </p>
          {descriptionOverflows && <button type="button" aria-label={`${expanded ? 'Show less' : 'Show full description'} for ${title}`} title={expanded ? 'Show less' : 'Show full description'} aria-expanded={expanded} aria-controls={descriptionId} onClick={() => setExpanded(!expanded)} className="mt-1 inline-flex min-h-7 items-center rounded px-1 text-sm font-medium text-primary hover:text-white focus-visible:outline-2 focus-visible:outline-primary">
            {expanded ? 'Less' : '... More'}
          </button>}
        </div>

        <div className="min-h-16 shrink-0" role="region" aria-label={`Technologies for ${title}`}>
          <div className="flex flex-wrap content-start gap-2">
          {(technologies || []).slice(0, technologiesExpanded ? undefined : 6).map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors duration-200"
            >
              {tech}
            </span>
          ))}
          </div>
          {(technologies?.length || 0) > 6 && <button type="button" aria-expanded={technologiesExpanded} aria-label={`${technologiesExpanded ? 'Show fewer' : 'Show more'} technologies for ${title}`} onClick={() => setTechnologiesExpanded(!technologiesExpanded)} className="mt-1 inline-flex min-h-7 items-center rounded px-1 text-sm font-medium text-primary hover:text-white focus-visible:outline-2 focus-visible:outline-primary">
            {technologiesExpanded ? 'Less' : '... More'}
          </button>}
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="mt-auto inline-flex items-center gap-2 self-start pt-1 text-sm font-medium text-primary transition hover:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        >
          Read case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
