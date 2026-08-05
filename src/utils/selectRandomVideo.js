import videoCatalog from '../data/videoCatalog.js'

export function selectRandomVideo(category, previousVideo = null) {
  const fallbackVideos = Array.isArray(videoCatalog.default)
    ? videoCatalog.default
    : []
  const categoryVideos = Array.isArray(videoCatalog[category])
    ? videoCatalog[category]
    : fallbackVideos
  const validVideos = categoryVideos.filter(
    (videoPath) => typeof videoPath === 'string' && videoPath.length > 0,
  )

  if (validVideos.length === 0) return null

  const availableVideos =
    validVideos.length > 1
      ? validVideos.filter((videoPath) => videoPath !== previousVideo)
      : validVideos
  const selectionPool = availableVideos.length > 0 ? availableVideos : validVideos
  const randomIndex = Math.floor(Math.random() * selectionPool.length)

  return selectionPool[randomIndex]
}
