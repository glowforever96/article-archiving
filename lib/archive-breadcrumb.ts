import type { Folder } from "@/types"
import {
  type SelectedFolderId,
  UNASSIGNED_FOLDER_SELECTION,
} from "@/components/folder-sidebar/types"

function folderPathFromRoot(folders: Folder[], folderId: string): string[] {
  const byId = new Map(folders.map((f) => [f.id, f]))
  const names: string[] = []
  let current: Folder | undefined = byId.get(folderId)
  let guard = 0
  while (current && guard++ < 200) {
    names.unshift(current.name)
    current =
      current.parentId != null ? byId.get(current.parentId) : undefined
  }
  return names
}

export function getArchiveListBreadcrumbSegments(
  selectedFolderId: SelectedFolderId,
  folders: Folder[]
): string[] {
  if (selectedFolderId === null) {
    return ["전체", "저장된 아티클"]
  }
  if (selectedFolderId === UNASSIGNED_FOLDER_SELECTION) {
    return ["미지정", "저장된 아티클"]
  }
  const path = folderPathFromRoot(folders, selectedFolderId)
  if (path.length === 0) {
    return ["폴더", "저장된 아티클"]
  }
  return ["폴더", ...path, "저장된 아티클"]
}
