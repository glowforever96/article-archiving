"use client"

import { FolderPlus } from "lucide-react"
import { isParentFolderForNewChild, type SelectedFolderId } from "./types"

type Props = {
  selectedFolderId: SelectedFolderId
  onRequestAddFolder: () => void
}

export default function FolderSidebarHeader({
  selectedFolderId,
  onRequestAddFolder,
}: Props) {
  return (
    <div className="mb-2 flex items-center justify-between gap-1 px-2">
      <span className="text-sm font-medium text-muted-foreground">폴더</span>
      <button
        type="button"
        className="flex size-8 shrink-0 items-center justify-center rounded opacity-70 transition-opacity hover:bg-muted hover:opacity-100"
        onClick={onRequestAddFolder}
        aria-label="폴더 추가"
        title={
          isParentFolderForNewChild(selectedFolderId)
            ? "선택한 폴더 하위에 새 폴더"
            : "최상위에 새 폴더"
        }
      >
        <FolderPlus className="size-5 text-muted-foreground" />
      </button>
    </div>
  )
}
