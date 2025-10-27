"use client"

import { useEffect } from "react"

interface KeyboardShortcuts {
  onSpace?: () => void
  onReset?: () => void
  onExport?: () => void
  onPresenterNotes?: () => void
  onActivityLog?: () => void
  onFullscreen?: () => void
}

export function useKeyboardShortcuts(shortcuts: KeyboardShortcuts) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault()
        shortcuts.onSpace?.()
      } else if (e.key.toLowerCase() === "r") {
        shortcuts.onReset?.()
      } else if (e.key.toLowerCase() === "e") {
        shortcuts.onExport?.()
      } else if (e.key.toLowerCase() === "n") {
        shortcuts.onPresenterNotes?.()
      } else if (e.key.toLowerCase() === "l") {
        shortcuts.onActivityLog?.()
      } else if (e.key.toLowerCase() === "f") {
        shortcuts.onFullscreen?.()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [shortcuts])
}
