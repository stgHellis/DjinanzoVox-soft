export interface TranscriptionSegment {
  id: string
  text: string
  timestamp: Date
  isFinal: boolean
  confidence?: number
}

export interface SpeechRecognizerOptions {
  language?: string
  continuous?: boolean
  interimResults?: boolean
  onResult?: (segment: TranscriptionSegment) => void
  onError?: (error: Error) => void
  onEnd?: () => void
}

export class SpeechRecognizer {
  private recognition: any | null = null
  private options: SpeechRecognizerOptions
  private isListening = false

  constructor(options: SpeechRecognizerOptions = {}) {
    this.options = {
      language: "en-US",
      continuous: true,
      interimResults: true,
      ...options,
    }
  }

  start(): void {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      const error = new Error("Speech recognition is not supported in this browser")
      this.options.onError?.(error)
      throw error
    }

    // @ts-ignore - webkitSpeechRecognition is not in TypeScript types
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

    this.recognition = new SpeechRecognition()
    this.recognition.continuous = this.options.continuous
    this.recognition.interimResults = this.options.interimResults
    this.recognition.lang = this.options.language

    this.recognition.onresult = (event: any) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        const transcript = result[0].transcript

        const segment: TranscriptionSegment = {
          id: `${Date.now()}-${i}`,
          text: transcript,
          timestamp: new Date(),
          isFinal: result.isFinal,
          confidence: result[0].confidence,
        }

        this.options.onResult?.(segment)
      }
    }

    this.recognition.onerror = (event: any) => {
      const error = new Error(`Speech recognition error: ${event.error}`)
      this.options.onError?.(error)
    }

    this.recognition.onend = () => {
      this.isListening = false
      this.options.onEnd?.()
    }

    this.recognition.start()
    this.isListening = true
  }

  stop(): void {
    if (this.recognition && this.isListening) {
      this.recognition.stop()
      this.isListening = false
    }
  }

  abort(): void {
    if (this.recognition) {
      this.recognition.abort()
      this.isListening = false
    }
  }

  isActive(): boolean {
    return this.isListening
  }

  setLanguage(language: string): void {
    this.options.language = language
    if (this.recognition) {
      this.recognition.lang = language
    }
  }
}
