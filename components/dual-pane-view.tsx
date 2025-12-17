"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useMobile } from "@/hooks/use-mobile"

interface DualPaneViewProps {
  originalText: string
  translatedText: string
  interimText: string
  isListening: boolean
  isTranslating: boolean
}

export function DualPaneView({
  originalText,
  translatedText,
  interimText,
  isListening,
  isTranslating,
}: DualPaneViewProps) {
  const { toast } = useToast()
  const isMobile = useMobile()

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied to clipboard",
        description: `${label} has been copied to your clipboard`,
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: `Could not copy ${label.toLowerCase()} to clipboard`,
        variant: "destructive",
      })
    }
  }

  const handleDownload = (text: string, filename: string) => {
    const blob = new Blob([text], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Downloaded",
      description: "File has been downloaded",
    })
  }

  const fullOriginalText = originalText + (interimText ? ` ${interimText}` : "")

  if (isMobile) {
    return (
      <Tabs defaultValue="transcription" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="transcription">Transcription</TabsTrigger>
          <TabsTrigger value="translation">Translation</TabsTrigger>
        </TabsList>
        <TabsContent value="transcription">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle>Original Text</CardTitle>
                  {isListening && (
                    <Badge variant="default" className="animate-pulse">
                      Listening
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopy(originalText, "Transcription")}
                    disabled={!originalText}
                    title="Copy transcription"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDownload(originalText, `transcription-${new Date().toISOString()}.txt`)}
                    disabled={!originalText}
                    title="Download transcription"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="min-h-[300px] max-h-[500px] overflow-y-auto rounded-lg bg-muted/50 p-4">
                {fullOriginalText ? (
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">
                    {originalText}
                    {interimText && <span className="italic text-muted-foreground"> {interimText}</span>}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {isListening ? "Listening... Start speaking" : "Transcription will appear here..."}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="translation">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle>Translation</CardTitle>
                  {isTranslating && (
                    <Badge variant="secondary" className="animate-pulse">
                      Translating
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopy(translatedText, "Translation")}
                    disabled={!translatedText}
                    title="Copy translation"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDownload(translatedText, `translation-${new Date().toISOString()}.txt`)}
                    disabled={!translatedText}
                    title="Download translation"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="min-h-[300px] max-h-[500px] overflow-y-auto rounded-lg bg-accent/10 p-4">
                {translatedText ? (
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{translatedText}</p>
                ) : (
                  <p className="text-sm text-muted-foreground">Translation will appear here...</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Original Transcription */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CardTitle>Original Text</CardTitle>
              {isListening && (
                <Badge variant="default" className="animate-pulse">
                  Listening
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleCopy(originalText, "Transcription")}
                disabled={!originalText}
                title="Copy transcription"
              >
                <Copy className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDownload(originalText, `transcription-${new Date().toISOString()}.txt`)}
                disabled={!originalText}
                title="Download transcription"
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="min-h-[300px] max-h-[500px] overflow-y-auto rounded-lg bg-muted/50 p-4">
            {fullOriginalText ? (
              <p className="whitespace-pre-wrap text-sm leading-relaxed">
                {originalText}
                {interimText && <span className="italic text-muted-foreground"> {interimText}</span>}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                {isListening ? "Listening... Start speaking" : "Transcription will appear here..."}
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Translation */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CardTitle>Translation</CardTitle>
              {isTranslating && (
                <Badge variant="secondary" className="animate-pulse">
                  Translating
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleCopy(translatedText, "Translation")}
                disabled={!translatedText}
                title="Copy translation"
              >
                <Copy className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDownload(translatedText, `translation-${new Date().toISOString()}.txt`)}
                disabled={!translatedText}
                title="Download translation"
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="min-h-[300px] max-h-[500px] overflow-y-auto rounded-lg bg-accent/10 p-4">
            {translatedText ? (
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{translatedText}</p>
            ) : (
              <p className="text-sm text-muted-foreground">Translation will appear here...</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
