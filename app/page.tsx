import { Navigation } from "@/components/navigation"
import { RecordingInterface } from "@/components/recording-interface"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-balance text-3xl font-bold tracking-tight">Voice Recording & Transcription</h1>
          <p className="mt-2 text-muted-foreground">
            Record your voice and get real-time transcription and translation
          </p>
        </div>
        <RecordingInterface />
      </main>
    </div>
  )
}
