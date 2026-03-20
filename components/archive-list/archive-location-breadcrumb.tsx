"use client"

import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Props = {
  segments: string[]
  count: number
}

export default function ArchiveLocationBreadcrumb({ segments, count }: Props) {
  const last = segments.length - 1
  return (
    <nav
      className="mb-1 flex flex-wrap items-center text-sm"
      aria-label="현재 폴더 위치"
    >
      {segments.map((seg, i) => (
        <span key={`${i}-${seg}`} className="inline-flex items-center">
          {i > 0 && (
            <ChevronRight
              className="mx-1 size-3.5 shrink-0 text-muted-foreground/60"
              aria-hidden
            />
          )}
          <span
            className={cn(
              i === last
                ? "font-medium text-foreground"
                : "text-muted-foreground"
            )}
          >
            {i === last ? `${seg} (${count})` : seg}
          </span>
        </span>
      ))}
    </nav>
  )
}
