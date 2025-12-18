export interface RecordingEntry {
  id: string
  timestamp: Date
  duration: number
  transcript: string
  translation: string
  sourceLanguage: string
  targetLanguage: string
  audioUrl?: string
  tags?: string[]
  sessionId?: string // Added sessionId field to link recordings to sessions
}

const STORAGE_KEY = "djinanzo-vox-recordings"

export class RecordingStorage {
  static saveRecording(entry: Omit<RecordingEntry, "id" | "timestamp">): RecordingEntry {
    const recordings = this.getAllRecordings()
    const newEntry: RecordingEntry = {
      ...entry,
      id: `rec-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
    }

    recordings.unshift(newEntry)
    this.saveToStorage(recordings)
    return newEntry
  }

  static getAllRecordings(): RecordingEntry[] {
    if (typeof window === "undefined") return []

    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) return []

      const recordings = JSON.parse(data)
      return recordings.map((r: any) => ({
        ...r,
        timestamp: new Date(r.timestamp),
      }))
    } catch (error) {
      console.error("[v0] Failed to load recordings:", error)
      return []
    }
  }

  static getRecordingById(id: string): RecordingEntry | null {
    const recordings = this.getAllRecordings()
    return recordings.find((r) => r.id === id) || null
  }

  static updateRecording(id: string, updates: Partial<RecordingEntry>): void {
    const recordings = this.getAllRecordings()
    const index = recordings.findIndex((r) => r.id === id)
    if (index !== -1) {
      recordings[index] = { ...recordings[index], ...updates }
      this.saveToStorage(recordings)
    }
  }

  static deleteRecording(id: string): void {
    const recordings = this.getAllRecordings()
    const filtered = recordings.filter((r) => r.id !== id)
    this.saveToStorage(filtered)
  }

  static searchRecordings(query: string): RecordingEntry[] {
    const recordings = this.getAllRecordings()
    const lowerQuery = query.toLowerCase()

    return recordings.filter(
      (r) =>
        r.transcript.toLowerCase().includes(lowerQuery) ||
        r.translation.toLowerCase().includes(lowerQuery) ||
        r.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery)),
    )
  }

  static filterByLanguage(sourceLanguage?: string, targetLanguage?: string): RecordingEntry[] {
    const recordings = this.getAllRecordings()
    return recordings.filter((r) => {
      const matchesSource = !sourceLanguage || r.sourceLanguage === sourceLanguage
      const matchesTarget = !targetLanguage || r.targetLanguage === targetLanguage
      return matchesSource && matchesTarget
    })
  }

  static clearAllRecordings(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  private static saveToStorage(recordings: RecordingEntry[]): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recordings))
    }
  }
}
