"use client"

import { useState, useEffect, useCallback } from "react"
import { RecordingStorage, type RecordingEntry } from "@/lib/recording-storage"

export function useRecordingHistory() {
  const [recordings, setRecordings] = useState<RecordingEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const loadRecordings = useCallback(() => {
    setIsLoading(true)
    const data = RecordingStorage.getAllRecordings()
    setRecordings(data)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    loadRecordings()
  }, [loadRecordings])

  const saveRecording = useCallback(
    (entry: Omit<RecordingEntry, "id" | "timestamp">) => {
      const newEntry = RecordingStorage.saveRecording(entry)
      loadRecordings()
      return newEntry
    },
    [loadRecordings],
  )

  const deleteRecording = useCallback(
    (id: string) => {
      RecordingStorage.deleteRecording(id)
      loadRecordings()
    },
    [loadRecordings],
  )

  const searchRecordings = useCallback((query: string) => {
    if (!query.trim()) {
      return RecordingStorage.getAllRecordings()
    }
    return RecordingStorage.searchRecordings(query)
  }, [])

  const clearAll = useCallback(() => {
    RecordingStorage.clearAllRecordings()
    loadRecordings()
  }, [loadRecordings])

  return {
    recordings,
    isLoading,
    saveRecording,
    deleteRecording,
    searchRecordings,
    clearAll,
    refresh: loadRecordings,
  }
}
