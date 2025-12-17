"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useSettings } from "@/hooks/use-settings"
import { useTheme } from "@/hooks/use-theme"
import { SUPPORTED_LANGUAGES } from "@/lib/translator"
import { useToast } from "@/hooks/use-toast"
import { RecordingStorage } from "@/lib/recording-storage"
import { Moon, Sun, Monitor, Trash2, RotateCcw } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useState } from "react"

export default function SettingsPage() {
  const { settings, updateSettings, resetSettings } = useSettings()
  const { theme, setTheme } = useTheme()
  const { toast } = useToast()
  const [showResetDialog, setShowResetDialog] = useState(false)
  const [showClearDataDialog, setShowClearDataDialog] = useState(false)

  const handleResetSettings = () => {
    resetSettings()
    setShowResetDialog(false)
    toast({
      title: "Settings Reset",
      description: "All settings have been restored to defaults",
    })
  }

  const handleClearData = () => {
    RecordingStorage.clearAllRecordings()
    setShowClearDataDialog(false)
    toast({
      title: "Data Cleared",
      description: "All recordings have been deleted",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-balance text-3xl font-bold tracking-tight">Settings</h1>
          <p className="mt-2 text-muted-foreground">Customize your recording and transcription preferences</p>
        </div>

        <div className="space-y-6">
          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the visual appearance of the application</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Theme</Label>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant={theme === "light" ? "default" : "outline"}
                    onClick={() => setTheme("light")}
                    className="justify-start"
                  >
                    <Sun className="mr-2 h-4 w-4" />
                    Light
                  </Button>
                  <Button
                    variant={theme === "dark" ? "default" : "outline"}
                    onClick={() => setTheme("dark")}
                    className="justify-start"
                  >
                    <Moon className="mr-2 h-4 w-4" />
                    Dark
                  </Button>
                  <Button
                    variant={theme === "system" ? "default" : "outline"}
                    onClick={() => setTheme("system")}
                    className="justify-start"
                  >
                    <Monitor className="mr-2 h-4 w-4" />
                    System
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Language Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Default Languages</CardTitle>
              <CardDescription>Set your preferred default languages for transcription and translation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="source-language">Source Language</Label>
                <Select
                  value={settings.defaultSourceLanguage}
                  onValueChange={(value) => updateSettings({ defaultSourceLanguage: value })}
                >
                  <SelectTrigger id="source-language">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SUPPORTED_LANGUAGES.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="target-language">Target Translation Language</Label>
                <Select
                  value={settings.defaultTargetLanguage}
                  onValueChange={(value) => updateSettings({ defaultTargetLanguage: value })}
                >
                  <SelectTrigger id="target-language">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SUPPORTED_LANGUAGES.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Recording Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Recording</CardTitle>
              <CardDescription>Configure audio recording preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-save">Auto-save Recordings</Label>
                  <p className="text-sm text-muted-foreground">Automatically save completed recordings to history</p>
                </div>
                <Switch
                  id="auto-save"
                  checked={settings.autoSaveRecordings}
                  onCheckedChange={(checked) => updateSettings({ autoSaveRecordings: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="continuous">Continuous Recording</Label>
                  <p className="text-sm text-muted-foreground">Keep recording continuously without manual restart</p>
                </div>
                <Switch
                  id="continuous"
                  checked={settings.continuousRecording}
                  onCheckedChange={(checked) => updateSettings({ continuousRecording: checked })}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="audio-quality">Audio Quality</Label>
                <Select
                  value={settings.audioQuality}
                  onValueChange={(value: "low" | "medium" | "high") => updateSettings({ audioQuality: value })}
                >
                  <SelectTrigger id="audio-quality">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low (saves storage)</SelectItem>
                    <SelectItem value="medium">Medium (balanced)</SelectItem>
                    <SelectItem value="high">High (best quality)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Transcription Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Transcription</CardTitle>
              <CardDescription>Configure transcription and translation behavior</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="show-interim">Show Interim Results</Label>
                  <p className="text-sm text-muted-foreground">Display partial transcription results while speaking</p>
                </div>
                <Switch
                  id="show-interim"
                  checked={settings.showInterimResults}
                  onCheckedChange={(checked) => updateSettings({ showInterimResults: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="auto-translate">Auto-translate</Label>
                  <p className="text-sm text-muted-foreground">Automatically translate transcriptions in real-time</p>
                </div>
                <Switch
                  id="auto-translate"
                  checked={settings.autoTranslate}
                  onCheckedChange={(checked) => updateSettings({ autoTranslate: checked })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card>
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
              <CardDescription>Manage your stored recordings and settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Clear All Recordings</Label>
                  <p className="text-sm text-muted-foreground">Permanently delete all saved recordings</p>
                </div>
                <Button variant="outline" onClick={() => setShowClearDataDialog(true)} className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear Data
                </Button>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Reset Settings</Label>
                  <p className="text-sm text-muted-foreground">Restore all settings to default values</p>
                </div>
                <Button variant="outline" onClick={() => setShowResetDialog(true)}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* About */}
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
              <CardDescription>Application information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Version</span>
                <span className="font-medium">1.0.0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Application</span>
                <span className="font-medium">DjinanzoVox Soft</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Description</span>
                <span className="font-medium">Voice Transcription & Translation</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reset Settings Confirmation Dialog */}
        <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset All Settings?</AlertDialogTitle>
              <AlertDialogDescription>
                This will restore all settings to their default values. Your recordings will not be affected.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleResetSettings}>Reset Settings</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Clear Data Confirmation Dialog */}
        <AlertDialog open={showClearDataDialog} onOpenChange={setShowClearDataDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Clear All Data?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete all your saved recordings. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleClearData} className="bg-destructive text-destructive-foreground">
                Delete All
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  )
}
