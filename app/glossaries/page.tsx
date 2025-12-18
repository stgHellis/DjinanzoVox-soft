"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useGlossaries } from "@/hooks/use-glossaries"
import { GlossaryDialog } from "@/components/glossary-dialog"
import { TermDialog } from "@/components/term-dialog"
import type { Glossary } from "@/lib/glossary-storage"

export default function GlossariesPage() {
  const { glossaries, isLoading, addGlossary, updateGlossary, deleteGlossary, addTerm, updateTerm, deleteTerm } =
    useGlossaries()

  const [searchQuery, setSearchQuery] = useState("")
  const [showGlossaryDialog, setShowGlossaryDialog] = useState(false)
  const [showTermDialog, setShowTermDialog] = useState(false)
  const [selectedGlossary, setSelectedGlossary] = useState<Glossary | null>(null)
  const [expandedGlossary, setExpandedGlossary] = useState<string | null>(null)

  const filteredGlossaries = glossaries.filter(
    (glossary) =>
      glossary.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      glossary.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      glossary.terms.some((term) => term.term.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleAddGlossary = (data: { name: string; description: string }) => {
    addGlossary({ name: data.name, description: data.description, terms: [] })
  }

  const handleAddTerm = (data: {
    term: string
    pronunciation?: string
    category?: string
    language: string
  }) => {
    if (selectedGlossary) {
      addTerm(selectedGlossary.id, data)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-4 py-8 lg:pl-72">
          <div className="mx-auto max-w-6xl">
            <div className="animate-pulse space-y-4">
              <div className="h-10 w-48 rounded bg-muted" />
              <div className="h-20 rounded bg-muted" />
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
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-balance text-4xl font-bold tracking-tight">Glossaries</h1>
                <p className="mt-2 text-pretty text-muted-foreground">
                  Create custom glossaries to improve transcription accuracy for specialized terms
                </p>
              </div>
              <Button onClick={() => setShowGlossaryDialog(true)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2 h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Glossary
              </Button>
            </div>

            <div className="mt-6">
              <Input
                placeholder="Search glossaries and terms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-md"
              />
            </div>
          </div>

          {filteredGlossaries.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h2 className="text-balance text-xl font-semibold">
                {searchQuery ? "No results found" : "No Glossaries Yet"}
              </h2>
              <p className="mt-2 text-pretty text-muted-foreground">
                {searchQuery
                  ? "Try adjusting your search query"
                  : "Add custom terms, names, and phrases to improve transcription accuracy"}
              </p>
              {!searchQuery && (
                <Button onClick={() => setShowGlossaryDialog(true)} className="mt-4">
                  Create Your First Glossary
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredGlossaries.map((glossary) => (
                <Card key={glossary.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <CardTitle className="text-2xl">{glossary.name}</CardTitle>
                          <Badge variant="secondary">{glossary.terms.length} terms</Badge>
                        </div>
                        {glossary.description && (
                          <CardDescription className="mt-2">{glossary.description}</CardDescription>
                        )}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                              />
                            </svg>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedGlossary(glossary)
                              setShowTermDialog(true)
                            }}
                          >
                            Add Term
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              if (confirm("Are you sure you want to delete this glossary?")) {
                                deleteGlossary(glossary.id)
                              }
                            }}
                            className="text-destructive"
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">Terms</h3>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedGlossary(glossary)
                            setShowTermDialog(true)
                          }}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-1 h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Add Term
                        </Button>
                      </div>

                      {glossary.terms.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No terms yet</p>
                      ) : (
                        <div className="space-y-2">
                          {glossary.terms.slice(0, expandedGlossary === glossary.id ? undefined : 5).map((term) => (
                            <div
                              key={term.id}
                              className="flex items-center justify-between rounded-lg border border-border bg-muted/50 p-3"
                            >
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{term.term}</span>
                                  {term.category && (
                                    <Badge variant="outline" className="text-xs">
                                      {term.category}
                                    </Badge>
                                  )}
                                </div>
                                {term.pronunciation && (
                                  <p className="mt-1 text-sm text-muted-foreground">/{term.pronunciation}/</p>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                  if (confirm("Are you sure you want to delete this term?")) {
                                    deleteTerm(glossary.id, term.id)
                                  }
                                }}
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                  />
                                </svg>
                              </Button>
                            </div>
                          ))}
                          {glossary.terms.length > 5 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="w-full"
                              onClick={() => setExpandedGlossary(expandedGlossary === glossary.id ? null : glossary.id)}
                            >
                              {expandedGlossary === glossary.id
                                ? "Show less"
                                : `Show ${glossary.terms.length - 5} more`}
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <GlossaryDialog open={showGlossaryDialog} onOpenChange={setShowGlossaryDialog} onSave={handleAddGlossary} />

      <TermDialog open={showTermDialog} onOpenChange={setShowTermDialog} onSave={handleAddTerm} />
    </div>
  )
}
