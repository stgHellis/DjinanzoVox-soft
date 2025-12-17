"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Trash2, Eye } from "lucide-react"
import type { RecordingEntry } from "@/lib/recording-storage"
import { formatDistanceToNow } from "date-fns"

interface RecordingCardProps {
  recording: RecordingEntry
  onDelete: (id: string) => void
  onView: (recording: RecordingEntry) => void
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function RecordingCard({ recording, onDelete, onView }: RecordingCardProps) {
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
  }

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {recording.sourceLanguage.toUpperCase()} → {recording.targetLanguage.toUpperCase()}
              </Badge>
              <span className="text-xs text-muted-foreground">{formatDuration(recording.duration)}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {formatDistanceToNow(recording.timestamp, { addSuffix: true })}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={() => onView(recording)} title="View details">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleDownload} title="Download">
              <Download className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(recording.id)}
              title="Delete"
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Transcription</p>
            <p className="line-clamp-2 text-sm">{recording.transcript || "No transcription"}</p>
          </div>
          {recording.translation && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">Translation</p>
              <p className="line-clamp-2 text-sm">{recording.translation}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
