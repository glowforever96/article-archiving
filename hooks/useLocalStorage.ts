"use client"

import { useCallback, useEffect, useState } from "react"
import { ArticleMeta, Folder } from "@/types"
import { toast } from "sonner"

const STORAGE_KEY = "article-archives"
const FOLDERS_KEY = "article-archives-folders"

export const ARCHIVES_UPDATED_EVENT = "article-archives-updated"
export const FOLDERS_UPDATED_EVENT = "article-archives-folders-updated"

function loadArchives(): ArticleMeta[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function loadFolders(): Folder[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(FOLDERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function useArticleArchives() {
  const [archives, setArchives] = useState<ArticleMeta[]>([])
  const [folders, setFolders] = useState<Folder[]>([])

  useEffect(() => {
    queueMicrotask(() => {
      setArchives(loadArchives())
      setFolders(loadFolders())
    })
    const onArchives = () => setArchives(loadArchives())
    const onFolders = () => setFolders(loadFolders())
    window.addEventListener(ARCHIVES_UPDATED_EVENT, onArchives)
    window.addEventListener(FOLDERS_UPDATED_EVENT, onFolders)
    return () => {
      window.removeEventListener(ARCHIVES_UPDATED_EVENT, onArchives)
      window.removeEventListener(FOLDERS_UPDATED_EVENT, onFolders)
    }
  }, [])

  const addArchive = useCallback((item: ArticleMeta) => {
    const list = loadArchives()
    const alreadyExists = list.some((existing) => existing.url === item.url)
    if (alreadyExists) {
      toast.error("이미 등록된 아티클입니다!")
      return
    }
    list.push(item)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
      window.dispatchEvent(new CustomEvent(ARCHIVES_UPDATED_EVENT))
      toast.success("아티클이 추가되었습니다.")
    } catch (e) {
      console.error("로컬스토리지 저장 실패:", e)
    }
  }, [])

  const removeArchive = useCallback((url: string) => {
    const list = loadArchives().filter((item) => item.url !== url)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
      window.dispatchEvent(new CustomEvent(ARCHIVES_UPDATED_EVENT))
      toast.success("아티클이 삭제되었습니다.")
    } catch (e) {
      console.error("로컬스토리지 저장 실패:", e)
    }
  }, [])

  const updateArchiveTitle = useCallback(
    ({ url, title }: { url: string; title: string }) => {
      const list = loadArchives()
      const index = list.findIndex((item) => item.url === url)
      if (index === -1) return

      const next = [...list]
      next[index] = { ...next[index], title }

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        window.dispatchEvent(new CustomEvent(ARCHIVES_UPDATED_EVENT))
        toast.success("제목이 수정되었습니다.")
      } catch (e) {
        console.error("로컬스토리지 저장 실패:", e)
      }
    },
    []
  )

  const moveArchiveToFolder = useCallback((url: string, folderId: string | null) => {
    const list = loadArchives()
    const index = list.findIndex((item) => item.url === url)
    if (index === -1) return
    const next = [...list]
    next[index] = { ...next[index], folderId: folderId ?? undefined }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      window.dispatchEvent(new CustomEvent(ARCHIVES_UPDATED_EVENT))
      toast.success("폴더로 이동했습니다.")
    } catch (e) {
      console.error("로컬스토리지 저장 실패:", e)
    }
  }, [])

  const addFolder = useCallback((name: string, parentId: string | null) => {
    const list = loadFolders()
    const id = `folder-${Date.now()}-${Math.random().toString(36).slice(2)}`
    list.push({ id, name, parentId })
    try {
      localStorage.setItem(FOLDERS_KEY, JSON.stringify(list))
      window.dispatchEvent(new CustomEvent(FOLDERS_UPDATED_EVENT))
      toast.success("폴더가 추가되었습니다.")
      return id
    } catch (e) {
      console.error("로컬스토리지 저장 실패:", e)
      return null
    }
  }, [])

  const updateFolder = useCallback(
    (id: string, updates: { name?: string; parentId?: string | null }) => {
      const list = loadFolders()
      const index = list.findIndex((f) => f.id === id)
      if (index === -1) return
      const next = [...list]
      next[index] = { ...next[index], ...updates }
      try {
        localStorage.setItem(FOLDERS_KEY, JSON.stringify(next))
        window.dispatchEvent(new CustomEvent(FOLDERS_UPDATED_EVENT))
        toast.success("폴더가 수정되었습니다.")
      } catch (e) {
        console.error("로컬스토리지 저장 실패:", e)
      }
    },
    []
  )

  const removeFolder = useCallback((id: string) => {
    const list = loadFolders().filter((f) => f.id !== id)
    try {
      localStorage.setItem(FOLDERS_KEY, JSON.stringify(list))
      window.dispatchEvent(new CustomEvent(FOLDERS_UPDATED_EVENT))
      toast.success("폴더가 삭제되었습니다.")
    } catch (e) {
      console.error("로컬스토리지 저장 실패:", e)
    }
  }, [])

  return {
    archives,
    folders,
    addArchive,
    removeArchive,
    updateArchiveTitle,
    moveArchiveToFolder,
    addFolder,
    updateFolder,
    removeFolder,
  }
}
