"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, Square, Pause, Play, Download } from "lucide-react"
import { useAudioRecorder } from "@/hooks/use-audio-recorder"
import { useSpeechRecognition } from "@/hooks/use-speech-recognition"
import { useTranslation } from "@/hooks/use-translation"
import { WaveformVisualizer } from "@/components/waveform-visualizer"
import { DualPaneView } from "@/components/dual-pane-view"
import { LanguageSelector } from "@/components/language-selector"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import type { LanguageCode } from "@/lib/translator"
import { useRecordingHistory } from "@/hooks/use-recording-history"
import { useSettings } from "@/hooks/use-settings"

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
}

export function RecordingInterface() {
  const { recordingState, startRecording, stopRecording, pauseRecording, resumeRecording, audioBlob, duration, error } =
    useAudioRecorder()

  const {
    isListening,
    transcript,
    interimTranscript,
    error: recognitionError,
    startListening,
    stopListening,
    clearTranscript,
    isSupported,
  } = useSpeechRecognition()

  const { translatedText, isTranslating, translate, clearTranslation } = useTranslation()

  const { saveRecording } = useRecordingHistory()
  const { settings } = useSettings()

  const [sourceLanguage, setSourceLanguage] = useState<LanguageCode>(settings.defaultSourceLanguage as LanguageCode)
  const [targetLanguage, setTargetLanguage] = useState<LanguageCode>(settings.defaultTargetLanguage as LanguageCode)

  useEffect(() => {
    setSourceLanguage(settings.defaultSourceLanguage as LanguageCode)
    setTargetLanguage(settings.defaultTargetLanguage as LanguageCode)
  }, [settings.defaultSourceLanguage, settings.defaultTargetLanguage])

  useEffect(() => {
    if (recordingState === "recording" && !isListening) {
      startListening(sourceLanguage)
    } else if (recordingState !== "recording" && isListening) {
      stopListening()
    }
  }, [recordingState, isListening, startListening, stopListening, sourceLanguage])

  useEffect(() => {
    if (transcript && settings.autoTranslate) {
      const debounceTimer = setTimeout(() => {
        translate(transcript, sourceLanguage, targetLanguage)
      }, 1000)

      return () => clearTimeout(debounceTimer)
    } else if (!settings.autoTranslate) {
      clearTranslation()
    }
  }, [transcript, sourceLanguage, targetLanguage, translate, clearTranslation, settings.autoTranslate])

  const handleDownload = () => {
    if (!audioBlob) return

    const url = URL.createObjectURL(audioBlob)
    const a = document.createElement("a")
    a.href = url
    a.download = `recording-${new Date().toISOString()}.webm`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleClearAll = () => {
    clearTranscript()
    clearTranslation()
  }

  const handleStopRecording = () => {
    stopRecording()

    if (transcript && settings.autoSaveRecordings) {
      saveRecording({
        duration,
        transcript,
        translation: translatedText,
        sourceLanguage,
        targetLanguage,
      })
    }
  }

  const isRecording = recordingState === "recording"
  const isPaused = recordingState === "paused"
  const isIdle = recordingState === "idle"
  const isStopped = recordingState === "stopped"

  const displayInterimText = settings.showInterimResults ? interimTranscript : ""

  return (
    <div className="space-y-6">
      {/* Error Alerts */}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {recognitionError && (
        <Alert variant="destructive">
          <AlertDescription>{recognitionError}</AlertDescription>
        </Alert>
      )}
      {!isSupported && (
        <Alert>
          <AlertDescription>
            Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari for transcription
            features.
          </AlertDescription>
        </Alert>
      )}

      {/* Language Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Language Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <LanguageSelector
              value={sourceLanguage}
              onChange={setSourceLanguage}
              label="Source"
              disabled={isRecording}
            />
            <LanguageSelector
              value={targetLanguage}
              onChange={setTargetLanguage}
              label="Target"
              disabled={isRecording}
            />
          </div>
        </CardContent>
      </Card>

      {/* Recording Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Recording Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6">
            {/* Waveform Visualizer */}
            <div className="h-32 w-full overflow-hidden rounded-lg border border-border bg-muted/30">
              <WaveformVisualizer isActive={isRecording} />
            </div>

            {/* Large Record Button */}
            <button
              onClick={isIdle || isStopped ? startRecording : handleStopRecording}
              disabled={isPaused}
              className={cn(
                "group relative flex h-32 w-32 items-center justify-center rounded-full shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:hover:scale-100",
                isRecording ? "bg-destructive" : "bg-primary",
              )}
              aria-label={isRecording ? "Stop recording" : "Start recording"}
            >
              {isRecording ? (
                <Square className="h-12 w-12 text-destructive-foreground" />
              ) : (
                <Mic className="h-16 w-16 text-primary-foreground" />
              )}
              <div
                className={cn(
                  "absolute -inset-2 rounded-full border-4 opacity-0 transition-opacity group-hover:opacity-20",
                  isRecording ? "border-destructive" : "border-primary",
                )}
              />
              {isRecording && <div className="absolute -inset-4 animate-ping rounded-full bg-destructive opacity-20" />}
            </button>

            {/* Status and Duration */}
            <div className="text-center">
              <p className="text-2xl font-mono font-semibold tabular-nums">{formatDuration(duration)}</p>
              <p className="mt-1 text-sm font-medium capitalize text-muted-foreground">
                {recordingState === "idle" ? "Ready to record" : recordingState}
              </p>
            </div>

            {/* Secondary Controls */}
            <div className="flex items-center gap-3">
              {isRecording && (
                <Button variant="outline" size="icon" onClick={pauseRecording}>
                  <Pause className="h-4 w-4" />
                  <span className="sr-only">Pause recording</span>
                </Button>
              )}
              {isPaused && (
                <Button variant="outline" size="icon" onClick={resumeRecording}>
                  <Play className="h-4 w-4" />
                  <span className="sr-only">Resume recording</span>
                </Button>
              )}
              {(isRecording || isPaused) && (
                <Button variant="outline" size="icon" onClick={handleStopRecording}>
                  <Square className="h-4 w-4" />
                  <span className="sr-only">Stop recording</span>
                </Button>
              )}
              {audioBlob && isStopped && (
                <Button variant="outline" size="icon" onClick={handleDownload}>
                  <Download className="h-4 w-4" />
                  <span className="sr-only">Download recording</span>
                </Button>
              )}
              {(transcript || translatedText) && (
                <Button variant="outline" onClick={handleClearAll}>
                  Clear All
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dual Pane View for Transcription and Translation */}
      <DualPaneView
        originalText={transcript}
        translatedText={translatedText}
        interimText={displayInterimText}
        isListening={isListening}
        isTranslating={isTranslating}
      />
    </div>
  )
}
