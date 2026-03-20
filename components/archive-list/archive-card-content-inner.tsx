"use client"

import Image from "next/image"
import Link from "next/link"
import { Pencil, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ArchiveCardEditingProps } from "./types"

export default function ArchiveCardContentInner({
  item,
  editingUrl,
  setEditingUrl,
  draftTitle,
  setDraftTitle,
  updateArchiveTitle,
  getDisplayTitle,
}: ArchiveCardEditingProps) {
  return (
    <Link
      href={item.url}
      target="_blank"
      onClick={(e) => {
        if (editingUrl === item.url) e.preventDefault()
      }}
      className="block h-full w-full min-w-0 rounded-xl ring-foreground/10 transition-shadow outline-none hover:ring-1 focus-visible:ring-1"
    >
      <Card className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden transition-shadow hover:ring-1 hover:ring-foreground/20">
        <div className="h-[150px] w-full shrink-0 overflow-hidden">
          {item.image ? (
            <Image
              src={item.image}
              alt="아티클 썸네일 이미지"
              className="h-full w-full object-cover"
              width={320}
              height={160}
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground"
              aria-hidden
            />
          )}
        </div>
        <CardHeader>
          <CardTitle className="flex items-start gap-1">
            {editingUrl === item.url ? (
              <>
                <Input
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  autoFocus
                  onClick={(e) => e.preventDefault()}
                  onFocus={(e) => e.currentTarget.select()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      updateArchiveTitle({ url: item.url, title: draftTitle })
                      setEditingUrl(null)
                    }
                    if (e.key === "Escape") {
                      e.preventDefault()
                      setEditingUrl(null)
                    }
                  }}
                  className="h-8 w-[70%]"
                />
                <div className="flex items-center">
                  <Button
                    type="button"
                    size="icon"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      updateArchiveTitle({ url: item.url, title: draftTitle })
                      setEditingUrl(null)
                    }}
                    aria-label="제목 저장"
                  >
                    <Check className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setEditingUrl(null)
                    }}
                    aria-label="편집 취소"
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h3 className="line-clamp-2 min-w-0 flex-1 leading-snug">
                  {getDisplayTitle(item.title)}
                </h3>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setEditingUrl(item.url)
                    setDraftTitle(getDisplayTitle(item.title))
                  }}
                  aria-label="제목 수정"
                >
                  <Pencil className="size-4" />
                </Button>
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="min-w-0 overflow-hidden text-muted-foreground">
          <p className="line-clamp-3 wrap-anywhere">
            {item.description || item.url}
          </p>
        </CardContent>
        <span className="mt-auto ml-auto pr-4 text-xs text-muted-foreground">
          {item.savedAt} 저장
        </span>
      </Card>
    </Link>
  )
}
