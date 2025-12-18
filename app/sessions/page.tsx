"use client"

import { useState } from "react"
import { useSessions } from "@/hooks/use-sessions"
import type { Session } from "@/lib/session-storage"
import { SessionDialog } from "@/components/session-dialog"
import { SessionCard } from "@/components/session-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, FolderOpen } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SessionsPage() {
  const { sessions, loading, createSession, updateSession, deleteSession } = useSessions()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingSession, setEditingSession] = useState<Session | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const filteredSessions = sessions.filter((session) => session.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleCreateSession = () => {
    setEditingSession(null)
    setDialogOpen(true)
  }

  const handleEditSession = (session: Session) => {
    setEditingSession(session)
    setDialogOpen(true)
  }

  const handleDeleteSession = (session: Session) => {
    if (confirm(`Are you sure you want to delete "${session.name}"?`)) {
      deleteSession(session.id)
    }
  }

  const handleSaveSession = (data: { name: string; description?: string; color: string }) => {
    if (editingSession) {
      updateSession(editingSession.id, data)
    } else {
      createSession(data)
    }
  }

  const handleSessionClick = (session: Session) => {
    router.push(`/history?session=${session.id}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-4 py-8 lg:pl-72">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent" />
                <p className="mt-4 text-muted-foreground">Loading sessions...</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 lg:pl-72">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight">Sessions</h1>
              <p className="mt-2 text-pretty text-muted-foreground">Organize your recordings by project or topic</p>
            </div>
            <Button onClick={handleCreateSession} size="lg">
              <Plus className="mr-2 h-5 w-5" />
              New Session
            </Button>
          </div>

          {sessions.length > 0 && (
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search sessions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          )}

          {filteredSessions.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSessions.map((session) => (
                <SessionCard
                  key={session.id}
                  session={session}
                  onEdit={handleEditSession}
                  onDelete={handleDeleteSession}
                  onClick={handleSessionClick}
                />
              ))}
            </div>
          ) : sessions.length > 0 ? (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h2 className="text-balance text-xl font-semibold">No Sessions Found</h2>
              <p className="mt-2 text-pretty text-muted-foreground">
                No sessions match your search. Try a different query.
              </p>
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <FolderOpen className="h-8 w-8 text-muted-foreground" />
              </div>
              <h2 className="text-balance text-xl font-semibold">No Sessions Yet</h2>
              <p className="mt-2 text-pretty text-muted-foreground">
                Create your first session to organize your recordings by project or category
              </p>
              <Button onClick={handleCreateSession} className="mt-4">
                <Plus className="mr-2 h-4 w-4" />
                Create Session
              </Button>
            </div>
          )}
        </div>
      </main>

      <SessionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        session={editingSession}
        onSave={handleSaveSession}
      />
    </div>
  )
}
