"use client"

import { useState, useEffect, useCallback } from "react"
import { SettingsStorage, type AppSettings } from "@/lib/settings-storage"

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(SettingsStorage.getSettings())

  useEffect(() => {
    const loadedSettings = SettingsStorage.getSettings()
    setSettings(loadedSettings)
  }, [])

  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setSettings((prev) => {
      const newSettings = { ...prev, ...updates }
      SettingsStorage.saveSettings(updates)
      return newSettings
    })
  }, [])

  const resetSettings = useCallback(() => {
    SettingsStorage.resetSettings()
    const defaultSettings = SettingsStorage.getSettings()
    setSettings(defaultSettings)
  }, [])

  return {
    settings,
    updateSettings,
    resetSettings,
  }
}
