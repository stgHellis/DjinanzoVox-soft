"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { translateText, type LanguageCode } from "@/lib/translator"

export interface UseTranslationReturn {
  translatedText: string
  isTranslating: boolean
  error: string | null
  translate: (text: string, sourceLanguage: LanguageCode, targetLanguage: LanguageCode) => Promise<void>
  clearTranslation: () => void
}

export function useTranslation(): UseTranslationReturn {
  const [translatedText, setTranslatedText] = useState("")
  const [isTranslating, setIsTranslating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  const translate = useCallback(async (text: string, sourceLanguage: LanguageCode, targetLanguage: LanguageCode) => {
    if (!text.trim()) {
      setTranslatedText("")
      return
    }

    // Cancel previous translation if in progress
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    abortControllerRef.current = new AbortController()
    setIsTranslating(true)
    setError(null)

    try {
      const result = await translateText({
        text,
        sourceLanguage,
        targetLanguage,
      })

      setTranslatedText(result.translatedText)
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        setError(err.message)
      }
    } finally {
      setIsTranslating(false)
    }
  }, [])

  const clearTranslation = useCallback(() => {
    setTranslatedText("")
    setError(null)
  }, [])

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [])

  return {
    translatedText,
    isTranslating,
    error,
    translate,
    clearTranslation,
  }
}
