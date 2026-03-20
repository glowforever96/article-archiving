"use client"

import { useState, type ComponentType } from "react"
import {
  closestCorners,
  type CollisionDetection,
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import ArchiveDragOverlay from "@/components/archive-list/archive-drag-overlay"
import ArchiveList from "@/components/archive-list"
import UrlForm from "@/components/url-form"
import FolderSidebarBase, {
  type SelectedFolderId,
} from "@/components/folder-sidebar"
import {
  ALL_ARTICLES_DROP_ZONE_ID,
  type FolderSidebarProps,
  UNASSIGNED_DROP_ZONE_ID,
} from "@/components/folder-sidebar/types"
import { useArticleArchives } from "@/hooks/useLocalStorage"
import type { ArticleMeta } from "@/types"
import { Separator } from "@/components/ui/separator"
import ToggleTheme from "@/components/toggle-theme"

const FolderSidebar = FolderSidebarBase as ComponentType<FolderSidebarProps>

function droppableIdToFolderId(droppableId: string): string | null {
  if (droppableId === ALL_ARTICLES_DROP_ZONE_ID) return null
  if (droppableId.startsWith("folder-")) return droppableId.slice(7)
  return null
}

const folderDropCollisionDetection: CollisionDetection = (args) => {
  const inside = pointerWithin(args)
  if (inside.length > 0) return inside
  return closestCorners(args)
}

export default function Page() {
  const { archives, folders, addFolder, removeFolder, moveArchiveToFolder } =
    useArticleArchives()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  )

  const [selectedFolderId, setSelectedFolderId] =
    useState<SelectedFolderId>(null)

  const [activeDragArchive, setActiveDragArchive] =
    useState<ArticleMeta | null>(null)

  const handleDragStart = ({ active }: DragStartEvent) => {
    const cur = active.data.current as
      | { url?: string; archive?: ArticleMeta }
      | undefined
    let archive = cur?.archive
    if (!archive && cur?.url) {
      archive = archives.find((a) => a.url === cur.url)
    }
    if (archive) setActiveDragArchive(archive)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragArchive(null)
    const { active, over } = event
    if (!over) return
    const url = active.data.current?.url as string | undefined
    if (!url) return
    const droppableId = String(over.id)

    if (droppableId === UNASSIGNED_DROP_ZONE_ID) {
      moveArchiveToFolder(url, null)
      return
    }
    if (!droppableId.startsWith("folder-")) return
    const folderId = droppableIdToFolderId(droppableId)
    moveArchiveToFolder(url, folderId)
  }

  const hasFolders = folders.length > 0

  return (
    <DndContext
      collisionDetection={folderDropCollisionDetection}
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveDragArchive(null)}
    >
      <div className="flex min-h-0 flex-1">
        <FolderSidebar
          folders={folders}
          archives={archives}
          selectedFolderId={selectedFolderId}
          onSelectFolder={setSelectedFolderId}
          addFolder={addFolder}
          removeFolder={removeFolder}
        />
        <main className="min-w-0 flex-1 overflow-auto p-4">
          <ToggleTheme />
          <div className="flex flex-col gap-4">
            <section>
              <UrlForm />
            </section>
            <Separator />
            <section>
              <ArchiveList
                folders={folders}
                selectedFolderId={selectedFolderId}
                hasFolders={hasFolders}
              />
            </section>
          </div>
        </main>
      </div>
      <DragOverlay
        className="z-9999"
        dropAnimation={{ duration: 200, easing: "ease-out" }}
      >
        {activeDragArchive ? (
          <ArchiveDragOverlay item={activeDragArchive} />
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
