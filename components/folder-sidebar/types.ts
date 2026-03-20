import type { ArticleMeta, Folder } from "@/types"

export type SelectedFolderId = string | null

export const UNASSIGNED_FOLDER_SELECTION = "__sidebar_unassigned__" as const
export const UNASSIGNED_DROP_ZONE_ID = "archive-unassigned-drop" as const

/** 「전체」 사이드바 행 droppable — 여기에 드롭하면 folderId null(미분류)로 이동 */
export const ALL_ARTICLES_DROP_ZONE_ID = "folder-all" as const

export function isParentFolderForNewChild(
  selected: SelectedFolderId
): selected is string {
  return selected != null && selected !== UNASSIGNED_FOLDER_SELECTION
}

export type FolderSidebarProps = {
  folders: Folder[]
  /** 폴더 옆 개수 표시용 */
  archives: ArticleMeta[]
  selectedFolderId: SelectedFolderId
  onSelectFolder: (id: SelectedFolderId) => void
  /** useArticleArchives 의 addFolder 와 시그니처 일치 */
  addFolder: (name: string, parentId: string | null) => string | null
  removeFolder: (id: string) => void
}

export type FolderRowProps = {
  folderId: string
  name: string
  depth: number
}
