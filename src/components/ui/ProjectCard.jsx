import { ArrowRight, ExternalLink, Play } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { getProjectPreview } from '../../utils/projectPreview'

const ProjectCard = ({ project }) => {
  const { title, description, technologies, githubUrl } =
    project;
  const { image, live: demoUrl, video } = getProjectPreview(project)

  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300">
      {image && <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-xs font-medium text-white bg-black/40 backdrop-blur-sm border border-white/20 rounded-full">
            {project.category}
          </span>
        </div>
      </div>}

      <div className="p-6 space-y-4">
        {!image && <span className="inline-flex rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-white">{project.category}</span>}
        <div>
          <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#ABFF80] transition-colors duration-300">
            {title}
          </h3>
          <p className="text-white/75 text-sm leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(technologies || []).map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors duration-200"
            >
              {tech}
            </span>
          ))}
        </div>

        {(demoUrl || video || githubUrl) && <div className="flex flex-wrap gap-2 text-sm">
          {demoUrl && <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-white hover:border-primary"><ExternalLink size={15} aria-hidden="true" /> Live demo</a>}
          {video && <Link to={`/projects/${project.slug}#demo-video`} className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-white hover:border-primary"><Play size={15} aria-hidden="true" /> Watch demo</Link>}
          {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-white hover:border-primary"><FaGithub size={15} aria-hidden="true" /> Source code</a>}
        </div>}
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-primary transition hover:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        >
          Read case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
