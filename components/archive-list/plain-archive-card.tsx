"use client"

import DeleteConfirmDialog from "@/components/delete-comfirm-dialog"
import ArchiveCardContentInner from "./archive-card-content-inner"
import type { ArchiveCardEditingProps } from "./types"

export default function PlainArchiveCard({
  item,
  ...editing
}: ArchiveCardEditingProps) {
  return (
    <li className="group/card relative h-[310px] min-h-[320px] w-full min-w-0">
      <ArchiveCardContentInner item={item} {...editing} />
      <DeleteConfirmDialog targetUrl={item.url} />
    </li>
  )
}
