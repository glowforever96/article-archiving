"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { ArticleMeta, Folder } from "@/types"
import type { SelectedFolderId } from "./types"

export type FolderSidebarTreeContextValue = {
  folders: Folder[]
  archives: ArticleMeta[]
  selectedFolderId: SelectedFolderId
  onSelectFolder: (id: SelectedFolderId) => void
}

const FolderSidebarTreeContext =
  createContext<FolderSidebarTreeContextValue | null>(null)

export function FolderSidebarTreeProvider({
  value,
  children,
}: {
  value: FolderSidebarTreeContextValue
  children: ReactNode
}) {
  return (
    <FolderSidebarTreeContext.Provider value={value}>
      {children}
    </FolderSidebarTreeContext.Provider>
  )
}

export function useFolderSidebarTree() {
  const ctx = useContext(FolderSidebarTreeContext)
  if (!ctx) {
    throw new Error(
      "useFolderSidebarTree는 FolderSidebarTreeProvider 안에서만 사용하세요."
    )
  }
  return ctx
}
