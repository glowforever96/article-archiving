"use client"

import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (name: string) => void
}

export default function FolderNameDialog({
  open,
  onOpenChange,
  onConfirm,
}: Props) {
  const [name, setName] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    queueMicrotask(() => inputRef.current?.focus())
  }, [open])

  const submit = () => {
    const trimmed = name.trim()
    if (!trimmed) {
      toast.error("폴더 이름을 입력해 주세요.")
      return
    }
    onConfirm(trimmed)
    onOpenChange(false)
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent size="default" className="sm:max-w-md">
        <AlertDialogHeader className="text-left">
          <AlertDialogTitle>새 폴더</AlertDialogTitle>
          <AlertDialogDescription className="sr-only">
            폴더 이름을 입력하세요.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <Input
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="폴더 이름"
          className="h-9"
          maxLength={80}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault()
              submit()
            }
          }}
          aria-label="폴더 이름"
        />
        <AlertDialogFooter className="sm:justify-end">
          <AlertDialogCancel type="button">취소</AlertDialogCancel>
          <Button type="button" onClick={submit}>
            만들기
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
