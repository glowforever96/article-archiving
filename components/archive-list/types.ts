import type { ArticleMeta, Folder } from "@/types"
import type { SelectedFolderId } from "@/components/folder-sidebar"

export type ArchiveCardEditingProps = {
  item: ArticleMeta
  editingUrl: string | null
  setEditingUrl: (u: string | null) => void
  draftTitle: string
  setDraftTitle: (t: string) => void
  updateArchiveTitle: (p: { url: string; title: string }) => void
  getDisplayTitle: (t: string) => string
}

export type ArchiveListProps = {
  folders: Folder[]
  selectedFolderId: SelectedFolderId
  hasFolders: boolean
}
