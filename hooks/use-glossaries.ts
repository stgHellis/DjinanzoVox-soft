"use client"

import { useState, useEffect } from "react"
import { glossaryStorage, type Glossary, type GlossaryTerm } from "@/lib/glossary-storage"

export function useGlossaries() {
  const [glossaries, setGlossaries] = useState<Glossary[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setGlossaries(glossaryStorage.getAll())
    setIsLoading(false)
  }, [])

  const addGlossary = (glossary: Omit<Glossary, "id" | "createdAt" | "updatedAt">) => {
    const newGlossary = glossaryStorage.add(glossary)
    setGlossaries(glossaryStorage.getAll())
    return newGlossary
  }

  const updateGlossary = (id: string, updates: Partial<Glossary>) => {
    glossaryStorage.update(id, updates)
    setGlossaries(glossaryStorage.getAll())
  }

  const deleteGlossary = (id: string) => {
    glossaryStorage.delete(id)
    setGlossaries(glossaryStorage.getAll())
  }

  const addTerm = (glossaryId: string, term: Omit<GlossaryTerm, "id" | "createdAt" | "updatedAt">) => {
    glossaryStorage.addTerm(glossaryId, term)
    setGlossaries(glossaryStorage.getAll())
  }

  const updateTerm = (glossaryId: string, termId: string, updates: Partial<GlossaryTerm>) => {
    glossaryStorage.updateTerm(glossaryId, termId, updates)
    setGlossaries(glossaryStorage.getAll())
  }

  const deleteTerm = (glossaryId: string, termId: string) => {
    glossaryStorage.deleteTerm(glossaryId, termId)
    setGlossaries(glossaryStorage.getAll())
  }

  return {
    glossaries,
    isLoading,
    addGlossary,
    updateGlossary,
    deleteGlossary,
    addTerm,
    updateTerm,
    deleteTerm,
  }
}
