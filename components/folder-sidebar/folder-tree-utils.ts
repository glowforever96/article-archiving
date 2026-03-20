import type { Folder } from "@/types"

export function getChildren(folders: Folder[], parentId: string | null): Folder[] {
  return folders.filter((f) => (f.parentId ?? null) === parentId)
}
