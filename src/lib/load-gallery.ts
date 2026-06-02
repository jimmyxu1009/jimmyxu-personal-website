import * as fs from 'node:fs'
import * as path from 'node:path'
import yaml from 'js-yaml'

export interface GalleryImage {
  src: string
  alt: string
  description?: string
}

export interface GalleryAlbum {
  id: string
  title: string
  description?: string
  cover?: string
  images: GalleryImage[]
}

const galleryPath = path.resolve('src/data/gallery.yaml')

export function loadGallery(): GalleryAlbum[] {
  try {
    const content = fs.readFileSync(galleryPath, 'utf8')
    const data = yaml.load(content)
    if (Array.isArray(data)) {
      return (data as GalleryAlbum[]).filter(a => a.images?.length > 0)
    }
    return []
  } catch {
    return []
  }
}
