"use client"

import { useState } from "react"
import FolderRow from "./folder-row"
import { FolderSidebarTreeProvider } from "./folder-sidebar-context"
import FolderSidebarEmpty from "./folder-sidebar-empty"
import FolderSidebarHeader from "./folder-sidebar-header"
import FolderNameDialog from "./folder-name-dialog"
import { getChildren } from "./folder-tree-utils"
import type { FolderSidebarProps } from "./types"
import { isParentFolderForNewChild } from "./types"
import AllArticlesSidebarRow from "./all-articles-sidebar-row"
import UnassignedSidebarRow from "./unassigned-sidebar-row"

export type { FolderSidebarProps, SelectedFolderId } from "./types"

export default function FolderSidebar(props: FolderSidebarProps) {
  const {
    folders,
    archives,
    selectedFolderId,
    onSelectFolder,
    addFolder,
    removeFolder: _removeFolder,
  } = props
  void _removeFolder
  const rootFolders = getChildren(folders, null)

  const [nameDialogOpen, setNameDialogOpen] = useState(false)
  const [nameDialogKey, setNameDialogKey] = useState(0)

  const openFolderNameDialog = () => {
    setNameDialogKey((k) => k + 1)
    setNameDialogOpen(true)
  }

  if (folders.length === 0) {
    return (
      <>
        <FolderSidebarEmpty onRequestCreateFolder={openFolderNameDialog} />
        <FolderNameDialog
          key={nameDialogKey}
          open={nameDialogOpen}
          onOpenChange={setNameDialogOpen}
          onConfirm={(name) => addFolder(name, null)}
        />
      </>
    )
  }

  const treeValue = { folders, archives, selectedFolderId, onSelectFolder }

  return (
    <>
      <aside className="flex max-h-full min-h-0 w-56 shrink-0 flex-col border-r bg-muted/30 p-2">
        <FolderSidebarHeader
          selectedFolderId={selectedFolderId}
          onRequestAddFolder={openFolderNameDialog}
        />
        <FolderSidebarTreeProvider value={treeValue}>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <AllArticlesSidebarRow />
            <div className="flex flex-col">
              {rootFolders.map((f) => (
                <FolderRow key={f.id} folderId={f.id} name={f.name} depth={0} />
              ))}
            </div>

            <div className="mt-3 border-t border-border/80 pt-3">
              <UnassignedSidebarRow />
            </div>
          </div>
        </FolderSidebarTreeProvider>
      </aside>
      <FolderNameDialog
        key={nameDialogKey}
        open={nameDialogOpen}
        onOpenChange={setNameDialogOpen}
        onConfirm={(name) =>
          addFolder(
            name,
            isParentFolderForNewChild(selectedFolderId)
              ? selectedFolderId
              : null
          )
        }
      />
    </>
  )
}
