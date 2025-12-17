export type RecordingState = "idle" | "recording" | "paused" | "stopped"

export interface AudioRecorderOptions {
  onDataAvailable?: (blob: Blob) => void
  onStateChange?: (state: RecordingState) => void
  onError?: (error: Error) => void
  sampleRate?: number
}

export class AudioRecorder {
  private mediaRecorder: MediaRecorder | null = null
  private audioChunks: Blob[] = []
  private stream: MediaStream | null = null
  private state: RecordingState = "idle"
  private options: AudioRecorderOptions

  constructor(options: AudioRecorderOptions = {}) {
    this.options = options
  }

  async startRecording(): Promise<void> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: this.options.sampleRate || 44100,
        },
      })

      const options: MediaRecorderOptions = {
        mimeType: this.getSupportedMimeType(),
      }

      this.mediaRecorder = new MediaRecorder(this.stream, options)
      this.audioChunks = []

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data)
        }
      }

      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: this.mediaRecorder?.mimeType })
        this.options.onDataAvailable?.(audioBlob)
        this.setState("stopped")
      }

      this.mediaRecorder.start(100) // Collect data every 100ms
      this.setState("recording")
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Failed to start recording")
      this.options.onError?.(err)
      throw err
    }
  }

  pauseRecording(): void {
    if (this.mediaRecorder && this.state === "recording") {
      this.mediaRecorder.pause()
      this.setState("paused")
    }
  }

  resumeRecording(): void {
    if (this.mediaRecorder && this.state === "paused") {
      this.mediaRecorder.resume()
      this.setState("recording")
    }
  }

  stopRecording(): void {
    if (this.mediaRecorder && this.state !== "idle") {
      this.mediaRecorder.stop()
      this.stream?.getTracks().forEach((track) => track.stop())
      this.stream = null
    }
  }

  getState(): RecordingState {
    return this.state
  }

  private setState(state: RecordingState): void {
    this.state = state
    this.options.onStateChange?.(state)
  }

  private getSupportedMimeType(): string {
    const types = ["audio/webm", "audio/mp4", "audio/ogg", "audio/wav"]
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type
      }
    }
    return ""
  }
}
