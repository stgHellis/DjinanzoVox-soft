import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mic, Globe, History, BookOpen, Settings, Zap } from "lucide-react"

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 lg:pl-72">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-balance text-4xl font-bold tracking-tight">Help Center</h1>
            <p className="mt-2 text-pretty text-muted-foreground">
              Learn how to use DjinanzoVox Soft and get the most out of your transcription experience
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Mic className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Getting Started</CardTitle>
                <CardDescription>Learn the basics of recording and transcription</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-2">
                  <li>• Click the Record button to start capturing audio</li>
                  <li>• Use Pause to temporarily stop recording</li>
                  <li>• View real-time transcription as you speak</li>
                  <li>• Download or copy your transcripts</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Translation Features</CardTitle>
                <CardDescription>Translate your transcriptions in real-time</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-2">
                  <li>• Select target language before or during recording</li>
                  <li>• View original and translated text side-by-side</li>
                  <li>• Supports 12+ languages</li>
                  <li>• Copy or download translations separately</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <History className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Managing History</CardTitle>
                <CardDescription>Access and organize your past recordings</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-2">
                  <li>• All recordings are saved automatically</li>
                  <li>• Search through your recording history</li>
                  <li>• View detailed transcripts and translations</li>
                  <li>• Delete recordings you no longer need</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Custom Glossaries</CardTitle>
                <CardDescription>Improve accuracy with specialized terms</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-2">
                  <li>• Add industry-specific terminology</li>
                  <li>• Include names and proper nouns</li>
                  <li>• Create multiple glossaries per topic</li>
                  <li>• Enhance transcription accuracy</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Settings className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Settings & Preferences</CardTitle>
                <CardDescription>Customize your transcription experience</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-2">
                  <li>• Change theme (light/dark mode)</li>
                  <li>• Set default languages</li>
                  <li>• Configure auto-save options</li>
                  <li>• Adjust audio quality settings</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Tips & Best Practices</CardTitle>
                <CardDescription>Get the best results from your recordings</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-2">
                  <li>• Use a quality microphone in quiet environments</li>
                  <li>• Speak clearly at a moderate pace</li>
                  <li>• Enable auto-translate for live translations</li>
                  <li>• Regular save your important recordings</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
