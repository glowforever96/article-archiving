"use client"

import { LayoutGrid } from "lucide-react"
import { useDroppable } from "@dnd-kit/core"
import { cn } from "@/lib/utils"
import { useFolderSidebarTree } from "./folder-sidebar-context"
import { ALL_ARTICLES_DROP_ZONE_ID } from "./types"

export default function AllArticlesSidebarRow() {
  const { archives, selectedFolderId, onSelectFolder } = useFolderSidebarTree()
  const { setNodeRef, isOver } = useDroppable({ id: ALL_ARTICLES_DROP_ZONE_ID })
  const isSelected = selectedFolderId === null

  return (
    <div
      ref={setNodeRef}
      role="button"
      tabIndex={0}
      onClick={() => onSelectFolder(null)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelectFolder(null)
        }
      }}
      className={cn(
        "mb-1 flex min-h-9 cursor-pointer items-center gap-1 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted",
        isSelected && "bg-muted font-medium",
        isOver && "ring-2 ring-primary"
      )}
      style={{ paddingLeft: 8 }}
    >
      <span className="size-5 shrink-0" aria-hidden />
      <LayoutGrid className="size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate">전체</span>
      <span
        className="shrink-0 text-xs text-muted-foreground tabular-nums"
        title={`전체 아티클 ${archives.length}개`}
      >
        ({archives.length})
      </span>
    </div>
  )
}
