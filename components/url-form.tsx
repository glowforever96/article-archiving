"use client"

import { useEffect } from "react"
import { useActionState } from "react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { getArticleMeta } from "@/actions/getArticleMeta"
import ErrorRenderer, { type ErrorState } from "./error-renderer"
import { useArticleArchives } from "@/hooks/useLocalStorage"
import { Spinner } from "./ui/spinner"

export default function UrlForm() {
  const [state, formAction, isPending] = useActionState(getArticleMeta, null)
  const { addArchive } = useArticleArchives()

  useEffect(() => {
    if (!state) return
    if (state.status === "success") {
      addArchive({
        title: state.title,
        description: state.description,
        url: state.url,
        image: state.image,
        savedAt: state.savedAt ?? "",
      })
      return
    }
    if (state.status === "error_policy" && state.url) {
      addArchive({
        title: "",
        description: "",
        url: state.url,
        image: "",
        savedAt: state.savedAt ?? "",
      })
    }
  }, [state, addArchive])

  return (
    <div className="flex flex-col gap-1">
      <form className="flex gap-2" action={formAction}>
        <Input
          name="url"
          placeholder="보관하고 싶은 아티클의 URL을 붙여 넣어주세요."
          disabled={isPending}
        />
        <Button type="submit" disabled={isPending}>
          등록
        </Button>
      </form>
      {isPending && (
        <p className="mt-2 flex items-center gap-1 text-sm font-semibold text-muted-foreground">
          <Spinner />
          페이지 메타데이터 수집중...
        </p>
      )}
      {state && state?.status !== "success" && (
        <ErrorRenderer errorState={state as ErrorState} />
      )}
    </div>
  )
}
