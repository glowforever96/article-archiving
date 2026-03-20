import type { ArticleMeta } from "@/types"

export function countArchivesInFolder(
  archives: ArticleMeta[],
  folderId: string
): number {
  return archives.filter((a) => a.folderId === folderId).length
}

export function countUnassignedArchives(archives: ArticleMeta[]): number {
  return archives.filter((a) => a.folderId == null || a.folderId === "").length
}
