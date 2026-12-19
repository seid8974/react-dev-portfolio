// Older projects can have several preview fields. Keep displaying those until
// an admin explicitly chooses a preview type.
export function getProjectPreview(project) {
  const type = project.previewType
  return {
    image: !type || type === 'image' ? project.image : '',
    video: !type || type === 'video' ? project.demoVideoUrl : '',
    live: !type || type === 'live' ? project.demoUrl : '',
  }
}

export function getInitialPreviewType(project) {
  return project.previewType || (project.image ? 'image' : project.demoVideoUrl ? 'video' : project.demoUrl ? 'live' : 'none')
}
