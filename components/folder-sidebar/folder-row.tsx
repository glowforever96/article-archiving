"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, FolderOpen, FolderTree } from "lucide-react"
import { useDroppable } from "@dnd-kit/core"
import { cn } from "@/lib/utils"
import { useFolderSidebarTree } from "./folder-sidebar-context"
import { countArchivesInFolder } from "./archive-counts"
import { getChildren } from "./folder-tree-utils"
import type { FolderRowProps } from "./types"

export default function FolderRow({ folderId, name, depth }: FolderRowProps) {
  const { folders, archives, selectedFolderId, onSelectFolder } =
    useFolderSidebarTree()
  const archiveCount = countArchivesInFolder(archives, folderId)
  const [expanded, setExpanded] = useState(true)

  const droppableId = `folder-${folderId}`
  const { setNodeRef, isOver } = useDroppable({ id: droppableId })

  const childrenFolders = getChildren(folders, folderId)
  const hasChildren = childrenFolders.length > 0
  const isSelected = selectedFolderId === folderId

  return (
    <div className="flex flex-col">
      <div
        ref={setNodeRef}
        role="button"
        tabIndex={0}
        onClick={() => onSelectFolder(folderId)}
        onKeyDown={(e) => e.key === "Enter" && onSelectFolder(folderId)}
        className={cn(
          "flex min-h-9 cursor-pointer items-center gap-1 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted",
          isSelected && "bg-muted font-medium",
          isOver && "ring-2 ring-primary"
        )}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        <button
          type="button"
          className="flex size-5 shrink-0 items-center justify-center rounded p-0 hover:bg-muted-foreground/20"
          onClick={(e) => {
            e.stopPropagation()
            setExpanded((x) => !x)
          }}
          aria-label={expanded ? "접기" : "펼치기"}
        >
          {hasChildren ? (
            expanded ? (
              <ChevronDown className="size-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="size-4 text-muted-foreground" />
            )
          ) : (
            <span className="w-4" />
          )}
        </button>
        <FolderOpen className="size-4 shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate">{name}</span>
        <span
          className="shrink-0 tabular-nums text-xs text-muted-foreground"
          title={`이 폴더에 직접 넣은 아티클 ${archiveCount}개`}
        >
          ({archiveCount})
        </span>
        {hasChildren && (
          <span
            title={`하위 폴더 ${childrenFolders.length}개`}
            className="shrink-0"
          >
            <FolderTree
              className="size-3.5 text-muted-foreground"
              aria-hidden
            />
          </span>
        )}
      </div>
      {expanded &&
        childrenFolders.map((child) => (
          <FolderRow
            key={child.id}
            folderId={child.id}
            name={child.name}
            depth={depth + 1}
          />
        ))}
    </div>
  )
}
