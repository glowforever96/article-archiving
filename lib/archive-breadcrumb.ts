import type { Folder } from "@/types"
import {
  type SelectedFolderId,
  UNASSIGNED_FOLDER_SELECTION,
} from "@/components/folder-sidebar/types"

/**
 * 선택된 폴더 id 에서 루트까지 거슬러 올라가 이름 배열 (루트 → … → 현재)
 */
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

/**
 * 아카이브 목록 상단용 breadcrumb 문구.
 * - 전체: `전체 > 저장된 아티클`
 * - 미지정: `미지정 > 저장된 아티클`
 * - 폴더: `폴더 > (상위…) > 현재폴더 > 저장된 아티클` — 첫 칸은 섹션 의미의 "폴더"
 */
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
