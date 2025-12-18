"use client"

import { useState, useEffect } from "react"
import { type Session, SessionStorage } from "@/lib/session-storage"

export function useSessions() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSessions()
  }, [])

  const loadSessions = () => {
    setLoading(true)
    const allSessions = SessionStorage.getAllSessions()
    setSessions(allSessions)
    setLoading(false)
  }

  const createSession = (data: Omit<Session, "id" | "createdAt" | "updatedAt" | "recordingCount">) => {
    const newSession = SessionStorage.createSession(data)
    setSessions((prev) => [newSession, ...prev])
    return newSession
  }

  const updateSession = (id: string, updates: Partial<Omit<Session, "id" | "createdAt">>) => {
    SessionStorage.updateSession(id, updates)
    setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates, updatedAt: new Date() } : s)))
  }

  const deleteSession = (id: string) => {
    SessionStorage.deleteSession(id)
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }

  const clearAll = () => {
    SessionStorage.clearAllSessions()
    setSessions([])
  }

  return {
    sessions,
    loading,
    createSession,
    updateSession,
    deleteSession,
    clearAll,
    refresh: loadSessions,
  }
}
