export interface ArticleMeta {
  title: string
  description: string
  url: string
  image: string
  savedAt: string
  folderId?: string | null
}

export interface Folder {
  id: string
  name: string
  parentId: string | null
}
