"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { SpeechRecognizer, type TranscriptionSegment } from "@/lib/speech-recognizer"

export interface UseSpeechRecognitionReturn {
  isListening: boolean
  transcript: string
  interimTranscript: string
  segments: TranscriptionSegment[]
  error: string | null
  startListening: (language?: string) => void
  stopListening: () => void
  clearTranscript: () => void
  isSupported: boolean
}

export function useSpeechRecognition(): UseSpeechRecognitionReturn {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [interimTranscript, setInterimTranscript] = useState("")
  const [segments, setSegments] = useState<TranscriptionSegment[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isSupported, setIsSupported] = useState(false)
  const recognizerRef = useRef<SpeechRecognizer | null>(null)

  useEffect(() => {
    // Check if speech recognition is supported
    const supported = "webkitSpeechRecognition" in window || "SpeechRecognition" in window
    setIsSupported(supported)
  }, [])

  const startListening = useCallback((language = "en-US") => {
    setError(null)

    try {
      recognizerRef.current = new SpeechRecognizer({
        language,
        continuous: true,
        interimResults: true,
        onResult: (segment) => {
          if (segment.isFinal) {
            setTranscript((prev) => (prev ? `${prev} ${segment.text}` : segment.text))
            setInterimTranscript("")
            setSegments((prev) => [...prev, segment])
          } else {
            setInterimTranscript(segment.text)
          }
        },
        onError: (err) => {
          setError(err.message)
          setIsListening(false)
        },
        onEnd: () => {
          setIsListening(false)
          setInterimTranscript("")
        },
      })

      recognizerRef.current.start()
      setIsListening(true)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to start speech recognition"
      setError(message)
    }
  }, [])

  const stopListening = useCallback(() => {
    recognizerRef.current?.stop()
    setIsListening(false)
    setInterimTranscript("")
  }, [])

  const clearTranscript = useCallback(() => {
    setTranscript("")
    setInterimTranscript("")
    setSegments([])
  }, [])

  useEffect(() => {
    return () => {
      recognizerRef.current?.abort()
    }
  }, [])

  return {
    isListening,
    transcript,
    interimTranscript,
    segments,
    error,
    startListening,
    stopListening,
    clearTranscript,
    isSupported,
  }
}
