export interface ArticleMeta {
  title: string
  description: string
  url: string
  image: string
  savedAt: string
  /** 폴더에 넣은 경우 해당 폴더 id. 없으면 미분류 */
  folderId?: string | null
}

/** 폴더 (자식 폴더는 parentId로 트리 구성) */
export interface Folder {
  id: string
  name: string
  parentId: string | null
}
