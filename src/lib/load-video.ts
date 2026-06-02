import * as fs from 'node:fs'
import * as path from 'node:path'
import yaml from 'js-yaml'

export interface VideoItem {
  bvid: string
  title?: string
  description?: string
}

export interface VideoCollection {
  id: string
  title: string
  description?: string
  videos: VideoItem[]
}

const dataPath = path.resolve('src/data/video.yaml')

export function loadVideos(): VideoCollection[] {
  try {
    const content = fs.readFileSync(dataPath, 'utf8')
    const data = yaml.load(content)
    if (Array.isArray(data)) {
      return (data as VideoCollection[]).filter(c => c.videos?.length > 0)
    }
    return []
  } catch {
    return []
  }
}
