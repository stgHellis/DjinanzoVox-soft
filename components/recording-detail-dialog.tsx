"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, Download } from "lucide-react"
import type { RecordingEntry } from "@/lib/recording-storage"
import { useToast } from "@/hooks/use-toast"
import { Separator } from "@/components/ui/separator"

interface RecordingDetailDialogProps {
  recording: RecordingEntry | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function RecordingDetailDialog({ recording, open, onOpenChange }: RecordingDetailDialogProps) {
  const { toast } = useToast()

  if (!recording) return null

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied",
        description: `${label} copied to clipboard`,
      })
    } catch {
      toast({
        title: "Failed to copy",
        variant: "destructive",
      })
    }
  }

  const handleDownload = () => {
    const content = `Recording from ${recording.timestamp.toLocaleString()}

Source Language: ${recording.sourceLanguage.toUpperCase()}
Target Language: ${recording.targetLanguage.toUpperCase()}
Duration: ${formatDuration(recording.duration)}

TRANSCRIPTION:
${recording.transcript}

TRANSLATION:
${recording.translation}
`

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `recording-${recording.id}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Downloaded",
      description: "Recording details saved to file",
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Recording Details</DialogTitle>
          <DialogDescription>{recording.timestamp.toLocaleString()}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {recording.sourceLanguage.toUpperCase()} → {recording.targetLanguage.toUpperCase()}
              </Badge>
              <span className="text-sm text-muted-foreground">Duration: {formatDuration(recording.duration)}</span>
            </div>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </div>

          <Separator />

          <div className="space-y-3">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold">Original Transcription</h3>
                <Button variant="ghost" size="sm" onClick={() => handleCopy(recording.transcript, "Transcription")}>
                  <Copy className="mr-2 h-3 w-3" />
                  Copy
                </Button>
              </div>
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="whitespace-pre-wrap text-sm leading-relaxed">
                  {recording.transcript || "No transcription available"}
                </p>
              </div>
            </div>

            {recording.translation && (
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-semibold">Translation</h3>
                  <Button variant="ghost" size="sm" onClick={() => handleCopy(recording.translation, "Translation")}>
                    <Copy className="mr-2 h-3 w-3" />
                    Copy
                  </Button>
                </div>
                <div className="rounded-lg bg-accent/10 p-4">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{recording.translation}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
