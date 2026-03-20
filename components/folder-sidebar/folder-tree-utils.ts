import type { Folder } from "@/types"

/**
 * parentId가 일치하는 직계 자식 폴더만 반환 (트리 구성용 순수 함수)
 */
export function getChildren(folders: Folder[], parentId: string | null): Folder[] {
  return folders.filter((f) => (f.parentId ?? null) === parentId)
}
