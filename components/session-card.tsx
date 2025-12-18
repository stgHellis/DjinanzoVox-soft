"use client"

import type { Session } from "@/lib/session-storage"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreVertical, Edit, Trash2, Folder } from "lucide-react"

interface SessionCardProps {
  session: Session
  onEdit: (session: Session) => void
  onDelete: (session: Session) => void
  onClick: (session: Session) => void
}

export function SessionCard({ session, onEdit, onDelete, onClick }: SessionCardProps) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(session.createdAt)

  return (
    <Card
      className="group cursor-pointer overflow-hidden transition-all hover:shadow-md"
      onClick={() => onClick(session)}
    >
      <div className="flex items-start gap-4 p-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: session.color }}
        >
          <Folder className="h-6 w-6 text-white" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-start justify-between gap-2">
            <h3 className="text-balance font-semibold leading-tight">{session.name}</h3>
            <DropdownMenu>
              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation()
                    onEdit(session)
                  }}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(session)
                  }}
                  className="text-destructive"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {session.description && (
            <p className="mb-2 text-pretty text-sm text-muted-foreground line-clamp-2">{session.description}</p>
          )}

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>{session.recordingCount} recordings</span>
            <span>•</span>
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
