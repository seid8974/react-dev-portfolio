import { projects } from '../datas/projects'
import { defaultPortfolioStats, portfolioStatsFallback } from '../datas/portfolioStats'
import usePortfolioContent from './usePortfolioContent'

export default function usePortfolioStats() {
  const currentProjects = usePortfolioContent('projects', projects)
  const settings = usePortfolioContent('stats', portfolioStatsFallback)[0] || defaultPortfolioStats
  const technologies = new Set(currentProjects.flatMap((project) => project.technologies || []).map((name) => name.trim().toLowerCase()).filter(Boolean))
  return [
    ...(settings.yearsLearning ? [{ value: settings.yearsLearning, label: 'Years Learning' }] : []),
    { value: settings.projectsBuilt || currentProjects.length, label: 'Projects Built' },
    { value: settings.technologies || technologies.size, label: 'Technologies' },
  ]
}
