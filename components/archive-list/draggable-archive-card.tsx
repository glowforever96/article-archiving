"use client"

import { useDraggable } from "@dnd-kit/core"
import { GripVertical } from "lucide-react"
import DeleteConfirmDialog from "@/components/delete-comfirm-dialog"
import ArchiveCardContentInner from "./archive-card-content-inner"
import type { ArchiveCardEditingProps } from "./types"

type Props = ArchiveCardEditingProps & {
  hasFolders: boolean
}

export default function DraggableArchiveCard({
  item,
  hasFolders,
  ...editing
}: Props) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `archive-${item.url}`,
    data: { url: item.url, archive: item },
  })

  // 카드 li 높이는 썸네일(150px) + 헤더/설명 영역에 맞춤
  return (
    <li
      ref={setNodeRef}
      className={`group/card relative h-[320px] min-h-[340px] w-full min-w-0 ${isDragging ? "opacity-50" : ""}`}
    >
      {hasFolders && (
        <div
          className="absolute top-2 left-1 z-10 cursor-grab rounded p-1 opacity-0 transition-opacity group-hover/card:opacity-100 active:cursor-grabbing"
          {...listeners}
          {...attributes}
          aria-label="드래그하여 폴더로 이동"
        >
          <GripVertical className="size-6 text-muted-foreground" />
        </div>
      )}
      <ArchiveCardContentInner item={item} {...editing} />
      <DeleteConfirmDialog targetUrl={item.url} />
    </li>
  )
}
