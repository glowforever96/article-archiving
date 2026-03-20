"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

type Props = {
  /** 폴더 만들기 클릭 → 이름 입력 다이얼로그를 열기 */
  onRequestCreateFolder: () => void
}

export default function FolderSidebarEmpty({ onRequestCreateFolder }: Props) {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r bg-muted/30 p-2">
      <p className="mb-2 px-2 text-sm font-medium text-muted-foreground">
        폴더
      </p>
      <p className="mb-3 px-2 text-xs text-muted-foreground">
        폴더를 만들면 아티클을 폴더별로 정리하고 드래그로 이동할 수 있습니다.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="w-full justify-center gap-1"
        onClick={onRequestCreateFolder}
      >
        <Plus className="size-4" />
        폴더 만들기
      </Button>
    </aside>
  )
}
