"use client"

import Image from "next/image"
import { GripVertical } from "lucide-react"
import type { ArticleMeta } from "@/types"

type Props = { item: ArticleMeta }

export default function ArchiveDragOverlay({ item }: Props) {
  const title = item.title?.trim() || "제목 없음"

  return (
    <div
      className="pointer-events-none w-[min(100vw-2rem,280px)] cursor-grabbing overflow-hidden rounded-xl bg-card text-card-foreground shadow-2xl ring-2 ring-primary/50"
      style={{ touchAction: "none" }}
    >
      <div className="flex items-start gap-2 border-b border-border/80 bg-muted/40 px-3 py-2 text-sm font-medium">
        <GripVertical
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          aria-hidden
        />
        <span className="line-clamp-2 leading-snug">{title}</span>
      </div>
      {/* 카드 썸네일과 동일 2:1 비율 (320×160) */}
      <div
        className="relative w-full bg-muted"
        style={{ aspectRatio: "320 / 160" }}
      >
        {item.image ? (
          <Image
            src={item.image}
            alt=""
            fill
            className="object-cover"
            sizes="280px"
            unoptimized
          />
        ) : null}
      </div>
    </div>
  )
}
