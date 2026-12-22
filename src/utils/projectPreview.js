export function getProjectPreview(project) {
  return {
    image: project.image || '',
    video: project.demoVideoUrl || '',
    live: project.demoUrl || '',
  }
}
