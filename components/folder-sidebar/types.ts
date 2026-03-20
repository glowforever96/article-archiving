import type { ArticleMeta, Folder } from "@/types"

export type SelectedFolderId = string | null

export const UNASSIGNED_FOLDER_SELECTION = "__sidebar_unassigned__" as const
export const UNASSIGNED_DROP_ZONE_ID = "archive-unassigned-drop" as const

export const ALL_ARTICLES_DROP_ZONE_ID = "folder-all" as const

export function isParentFolderForNewChild(
  selected: SelectedFolderId
): selected is string {
  return selected != null && selected !== UNASSIGNED_FOLDER_SELECTION
}

export type FolderSidebarProps = {
  folders: Folder[]
  archives: ArticleMeta[]
  selectedFolderId: SelectedFolderId
  onSelectFolder: (id: SelectedFolderId) => void
  addFolder: (name: string, parentId: string | null) => string | null
  removeFolder: (id: string) => void
}

export type FolderRowProps = {
  folderId: string
  name: string
  depth: number
}
