export interface Session {
  id: string
  name: string
  description?: string
  color: string
  createdAt: Date
  updatedAt: Date
  recordingCount: number
}

const STORAGE_KEY = "djinanzo-vox-sessions"

const DEFAULT_COLORS = [
  "#0B74FF", // blue
  "#10B981", // green
  "#F59E0B", // amber
  "#EF4444", // red
  "#8B5CF6", // purple
  "#EC4899", // pink
  "#06B6D4", // cyan
  "#F97316", // orange
]

export class SessionStorage {
  static createSession(data: Omit<Session, "id" | "createdAt" | "updatedAt" | "recordingCount">): Session {
    const sessions = this.getAllSessions()
    const newSession: Session = {
      ...data,
      id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      recordingCount: 0,
    }

    sessions.unshift(newSession)
    this.saveToStorage(sessions)
    return newSession
  }

  static getAllSessions(): Session[] {
    if (typeof window === "undefined") return []

    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) return []

      const sessions = JSON.parse(data)
      return sessions.map((s: any) => ({
        ...s,
        createdAt: new Date(s.createdAt),
        updatedAt: new Date(s.updatedAt),
      }))
    } catch (error) {
      console.error("Failed to load sessions:", error)
      return []
    }
  }

  static getSessionById(id: string): Session | null {
    const sessions = this.getAllSessions()
    return sessions.find((s) => s.id === id) || null
  }

  static updateSession(id: string, updates: Partial<Omit<Session, "id" | "createdAt">>): void {
    const sessions = this.getAllSessions()
    const index = sessions.findIndex((s) => s.id === id)
    if (index !== -1) {
      sessions[index] = {
        ...sessions[index],
        ...updates,
        updatedAt: new Date(),
      }
      this.saveToStorage(sessions)
    }
  }

  static deleteSession(id: string): void {
    const sessions = this.getAllSessions()
    const filtered = sessions.filter((s) => s.id !== id)
    this.saveToStorage(filtered)
  }

  static incrementRecordingCount(id: string): void {
    const sessions = this.getAllSessions()
    const index = sessions.findIndex((s) => s.id === id)
    if (index !== -1) {
      sessions[index].recordingCount += 1
      sessions[index].updatedAt = new Date()
      this.saveToStorage(sessions)
    }
  }

  static decrementRecordingCount(id: string): void {
    const sessions = this.getAllSessions()
    const index = sessions.findIndex((s) => s.id === id)
    if (index !== -1 && sessions[index].recordingCount > 0) {
      sessions[index].recordingCount -= 1
      sessions[index].updatedAt = new Date()
      this.saveToStorage(sessions)
    }
  }

  static getRandomColor(): string {
    return DEFAULT_COLORS[Math.floor(Math.random() * DEFAULT_COLORS.length)]
  }

  static clearAllSessions(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  private static saveToStorage(sessions: Session[]): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
    }
  }
}
