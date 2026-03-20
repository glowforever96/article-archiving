import { Trash2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog"
import { useArticleArchives } from "@/hooks/useLocalStorage"

export default function DeleteConfirmDialog({
  targetUrl,
}: {
  targetUrl: string
}) {
  const { removeArchive } = useArticleArchives()
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button
          className="absolute top-2 right-2 z-10 flex size-9 cursor-pointer items-center justify-center rounded-lg bg-background/90 text-muted-foreground opacity-0 shadow-sm transition-opacity group-hover/card:opacity-100 hover:bg-muted hover:text-foreground focus:opacity-100 focus-visible:outline-none"
          aria-label="아티클 삭제"
        >
          <Trash2 className="size-4" />
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>아티클 삭제</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription>
          아티클을 목록에서 삭제할까요?
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction onClick={() => removeArchive(targetUrl)}>
            삭제
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
