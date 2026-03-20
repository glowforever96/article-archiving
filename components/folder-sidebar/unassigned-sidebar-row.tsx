"use client"

import { Inbox } from "lucide-react"
import { useDroppable } from "@dnd-kit/core"
import { cn } from "@/lib/utils"
import { useFolderSidebarTree } from "./folder-sidebar-context"
import { countUnassignedArchives } from "./archive-counts"
import { UNASSIGNED_DROP_ZONE_ID, UNASSIGNED_FOLDER_SELECTION } from "./types"

export default function UnassignedSidebarRow() {
  const { archives, selectedFolderId, onSelectFolder } = useFolderSidebarTree()
  const unassignedCount = countUnassignedArchives(archives)
  const { setNodeRef, isOver } = useDroppable({ id: UNASSIGNED_DROP_ZONE_ID })
  const isSelected = selectedFolderId === UNASSIGNED_FOLDER_SELECTION

  return (
    <div
      ref={setNodeRef}
      role="button"
      tabIndex={0}
      onClick={() => onSelectFolder(UNASSIGNED_FOLDER_SELECTION)}
      onKeyDown={(e) =>
        e.key === "Enter" && onSelectFolder(UNASSIGNED_FOLDER_SELECTION)
      }
      className={cn(
        "flex min-h-9 cursor-pointer items-center gap-1 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted",
        isSelected && "bg-muted font-medium",
        isOver && "ring-2 ring-primary"
      )}
      style={{ paddingLeft: 8 }}
    >
      <span className="size-5 shrink-0" aria-hidden />
      <Inbox className="size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate">미지정</span>
      <span
        className="shrink-0 tabular-nums text-xs text-muted-foreground"
        title={`폴더에 넣지 않은 아티클 ${unassignedCount}개`}
      >
        ({unassignedCount})
      </span>
    </div>
  )
}
