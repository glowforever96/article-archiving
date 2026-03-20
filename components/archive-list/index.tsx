"use client"

import { useState } from "react"
import { useArticleArchives } from "@/hooks/useLocalStorage"
import { getArchiveListBreadcrumbSegments } from "@/lib/archive-breadcrumb"
import ArchiveLocationBreadcrumb from "./archive-location-breadcrumb"
import DraggableArchiveCard from "./draggable-archive-card"
import PlainArchiveCard from "./plain-archive-card"
import { filterArchivesByFolder } from "./filter-archives"
import type { ArchiveListProps } from "./types"

export default function ArchiveList({
  folders,
  selectedFolderId,
  hasFolders,
}: ArchiveListProps) {
  const { archives, updateArchiveTitle } = useArticleArchives()
  const [editingUrl, setEditingUrl] = useState<string | null>(null)
  const [draftTitle, setDraftTitle] = useState("")

  const getDisplayTitle = (title: string) => title || "제목 없음"
  const filtered = filterArchivesByFolder(archives, selectedFolderId)
  const breadcrumbSegments = getArchiveListBreadcrumbSegments(
    selectedFolderId,
    folders
  )

  const cardEditing = {
    editingUrl,
    setEditingUrl,
    draftTitle,
    setDraftTitle,
    updateArchiveTitle,
    getDisplayTitle,
  }

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col">
        <ArchiveLocationBreadcrumb segments={breadcrumbSegments} count={0} />
        <p className="mt-12 text-center font-semibold text-muted-foreground">
          저장된 아티클이 없습니다!
          <br /> 저장하고 싶은 페이지를 등록해보세요.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <ArchiveLocationBreadcrumb
        segments={breadcrumbSegments}
        count={filtered.length}
      />
      <ul className="grid grid-cols-2 gap-4" role="list">
        {filtered.map((item, index) =>
          hasFolders ? (
            <DraggableArchiveCard
              key={`${item.url}-${item.savedAt}-${index}`}
              item={item}
              hasFolders={hasFolders}
              {...cardEditing}
            />
          ) : (
            <PlainArchiveCard
              key={`${item.url}-${item.savedAt}-${index}`}
              item={item}
              {...cardEditing}
            />
          )
        )}
      </ul>
    </div>
  )
}
