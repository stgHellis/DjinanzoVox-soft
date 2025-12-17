"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { RecordingCard } from "@/components/recording-card"
import { RecordingDetailDialog } from "@/components/recording-detail-dialog"
import { useRecordingHistory } from "@/hooks/use-recording-history"
import type { RecordingEntry } from "@/lib/recording-storage"
import { Search, Trash2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function HistoryPage() {
  const { recordings, isLoading, deleteRecording, clearAll } = useRecordingHistory()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRecording, setSelectedRecording] = useState<RecordingEntry | null>(null)
  const [showClearDialog, setShowClearDialog] = useState(false)

  const filteredRecordings = useMemo(() => {
    if (!searchQuery.trim()) return recordings

    const query = searchQuery.toLowerCase()
    return recordings.filter(
      (r) =>
        r.transcript.toLowerCase().includes(query) ||
        r.translation.toLowerCase().includes(query) ||
        r.sourceLanguage.toLowerCase().includes(query) ||
        r.targetLanguage.toLowerCase().includes(query),
    )
  }, [recordings, searchQuery])

  const handleClearAll = () => {
    clearAll()
    setShowClearDialog(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-balance text-3xl font-bold tracking-tight">Recording History</h1>
          <p className="mt-2 text-muted-foreground">View and manage your past recordings and transcriptions</p>
        </div>

        {/* Search and Actions */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search recordings..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              {recordings.length > 0 && (
                <Button variant="outline" onClick={() => setShowClearDialog(true)} className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Clear All
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recordings List */}
        {isLoading ? (
          <Card>
            <CardContent className="flex min-h-[300px] items-center justify-center">
              <p className="text-sm text-muted-foreground">Loading recordings...</p>
            </CardContent>
          </Card>
        ) : filteredRecordings.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecordings.map((recording) => (
              <RecordingCard
                key={recording.id}
                recording={recording}
                onDelete={deleteRecording}
                onView={setSelectedRecording}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>No Recordings Found</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex min-h-[300px] flex-col items-center justify-center gap-4">
                <p className="text-center text-sm text-muted-foreground">
                  {searchQuery
                    ? "No recordings match your search. Try a different query."
                    : "No recordings yet. Start by recording your first session!"}
                </p>
                {!searchQuery && (
                  <Button variant="default" onClick={() => (window.location.href = "/")}>
                    Start Recording
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Detail Dialog */}
        <RecordingDetailDialog
          recording={selectedRecording}
          open={!!selectedRecording}
          onOpenChange={(open) => !open && setSelectedRecording(null)}
        />

        {/* Clear All Confirmation Dialog */}
        <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Clear All Recordings?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete all {recordings.length} recording{recordings.length !== 1 ? "s" : ""} from
                your history. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleClearAll} className="bg-destructive text-destructive-foreground">
                Delete All
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  )
}
