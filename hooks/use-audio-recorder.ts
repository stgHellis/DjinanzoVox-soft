"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { AudioRecorder, type RecordingState } from "@/lib/audio-recorder"

export interface UseAudioRecorderReturn {
  recordingState: RecordingState
  startRecording: () => Promise<void>
  stopRecording: () => void
  pauseRecording: () => void
  resumeRecording: () => void
  audioBlob: Blob | null
  duration: number
  error: string | null
}

export function useAudioRecorder(): UseAudioRecorderReturn {
  const [recordingState, setRecordingState] = useState<RecordingState>("idle")
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const recorderRef = useRef<AudioRecorder | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const startRecording = useCallback(async () => {
    try {
      setError(null)
      setAudioBlob(null)
      setDuration(0)

      recorderRef.current = new AudioRecorder({
        onDataAvailable: (blob) => {
          setAudioBlob(blob)
        },
        onStateChange: (state) => {
          setRecordingState(state)
        },
        onError: (err) => {
          setError(err.message)
        },
      })

      await recorderRef.current.startRecording()

      // Start duration timer
      intervalRef.current = setInterval(() => {
        setDuration((prev) => prev + 1)
      }, 1000)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to start recording"
      setError(message)
    }
  }, [])

  const stopRecording = useCallback(() => {
    recorderRef.current?.stopRecording()
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const pauseRecording = useCallback(() => {
    recorderRef.current?.pauseRecording()
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const resumeRecording = useCallback(() => {
    recorderRef.current?.resumeRecording()
    intervalRef.current = setInterval(() => {
      setDuration((prev) => prev + 1)
    }, 1000)
  }, [])

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      recorderRef.current?.stopRecording()
    }
  }, [])

  return {
    recordingState,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    audioBlob,
    duration,
    error,
  }
}
