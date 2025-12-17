export interface AppSettings {
  theme: "light" | "dark" | "system"
  defaultSourceLanguage: string
  defaultTargetLanguage: string
  autoSaveRecordings: boolean
  showInterimResults: boolean
  audioQuality: "low" | "medium" | "high"
  autoTranslate: boolean
  continuousRecording: boolean
}

const SETTINGS_KEY = "djinanzo-vox-settings"

const DEFAULT_SETTINGS: AppSettings = {
  theme: "system",
  defaultSourceLanguage: "en",
  defaultTargetLanguage: "es",
  autoSaveRecordings: true,
  showInterimResults: true,
  audioQuality: "high",
  autoTranslate: true,
  continuousRecording: true,
}

export class SettingsStorage {
  static getSettings(): AppSettings {
    if (typeof window === "undefined") return DEFAULT_SETTINGS

    try {
      const data = localStorage.getItem(SETTINGS_KEY)
      if (!data) return DEFAULT_SETTINGS

      const settings = JSON.parse(data)
      return { ...DEFAULT_SETTINGS, ...settings }
    } catch (error) {
      console.error("[v0] Failed to load settings:", error)
      return DEFAULT_SETTINGS
    }
  }

  static saveSettings(settings: Partial<AppSettings>): void {
    if (typeof window === "undefined") return

    try {
      const currentSettings = this.getSettings()
      const updatedSettings = { ...currentSettings, ...settings }
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(updatedSettings))
    } catch (error) {
      console.error("[v0] Failed to save settings:", error)
    }
  }

  static resetSettings(): void {
    if (typeof window === "undefined") return
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS))
  }
}
