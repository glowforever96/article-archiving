import type { ArticleMeta } from "@/types"
import type { SelectedFolderId } from "@/components/folder-sidebar"
import { UNASSIGNED_FOLDER_SELECTION } from "@/components/folder-sidebar/types"

export function filterArchivesByFolder(
  archives: ArticleMeta[],
  folderId: SelectedFolderId
): ArticleMeta[] {
  if (folderId === null) return archives
  if (folderId === UNASSIGNED_FOLDER_SELECTION) {
    return archives.filter((a) => a.folderId == null || a.folderId === "")
  }
  return archives.filter((a) => a.folderId === folderId)
}
