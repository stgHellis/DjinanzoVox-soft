"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Download, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

interface TranscriptionPanelProps {
  transcript: string
  interimTranscript: string
  isListening: boolean
  onClear: () => void
}

export function TranscriptionPanel({ transcript, interimTranscript, isListening, onClear }: TranscriptionPanelProps) {
  const { toast } = useToast()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(transcript)
      toast({
        title: "Copied to clipboard",
        description: "Transcription has been copied to your clipboard",
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Could not copy transcription to clipboard",
        variant: "destructive",
      })
    }
  }

  const handleDownload = () => {
    const blob = new Blob([transcript], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `transcription-${new Date().toISOString()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Downloaded",
      description: "Transcription has been downloaded",
    })
  }

  const fullText = transcript + (interimTranscript ? ` ${interimTranscript}` : "")

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle>Live Transcription</CardTitle>
            {isListening && (
              <Badge variant="default" className="animate-pulse">
                Listening
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={handleCopy} disabled={!transcript} title="Copy transcription">
              <Copy className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDownload}
              disabled={!transcript}
              title="Download transcription"
            >
              <Download className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClear} disabled={!transcript} title="Clear transcription">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="min-h-[200px] max-h-[400px] overflow-y-auto rounded-lg bg-muted/50 p-4">
          {fullText ? (
            <p className="whitespace-pre-wrap text-sm leading-relaxed">
              {transcript}
              {interimTranscript && <span className="italic text-muted-foreground"> {interimTranscript}</span>}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {isListening
                ? "Listening... Start speaking to see transcription"
                : "Your transcription will appear here..."}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
