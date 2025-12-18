export interface GlossaryTerm {
  id: string
  term: string
  pronunciation?: string
  category?: string
  language: string
  createdAt: string
  updatedAt: string
}

export interface Glossary {
  id: string
  name: string
  description?: string
  terms: GlossaryTerm[]
  createdAt: string
  updatedAt: string
}

const STORAGE_KEY = "djinanzo-glossaries"

export const glossaryStorage = {
  getAll(): Glossary[] {
    if (typeof window === "undefined") return []
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  },

  save(glossaries: Glossary[]): void {
    if (typeof window === "undefined") return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(glossaries))
    } catch (error) {
      console.error("Failed to save glossaries:", error)
    }
  },

  add(glossary: Omit<Glossary, "id" | "createdAt" | "updatedAt">): Glossary {
    const glossaries = this.getAll()
    const newGlossary: Glossary = {
      ...glossary,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    glossaries.unshift(newGlossary)
    this.save(glossaries)
    return newGlossary
  },

  update(id: string, updates: Partial<Glossary>): void {
    const glossaries = this.getAll()
    const index = glossaries.findIndex((g) => g.id === id)
    if (index !== -1) {
      glossaries[index] = {
        ...glossaries[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      }
      this.save(glossaries)
    }
  },

  delete(id: string): void {
    const glossaries = this.getAll()
    this.save(glossaries.filter((g) => g.id !== id))
  },

  addTerm(glossaryId: string, term: Omit<GlossaryTerm, "id" | "createdAt" | "updatedAt">): void {
    const glossaries = this.getAll()
    const glossary = glossaries.find((g) => g.id === glossaryId)
    if (glossary) {
      const newTerm: GlossaryTerm = {
        ...term,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      glossary.terms.unshift(newTerm)
      glossary.updatedAt = new Date().toISOString()
      this.save(glossaries)
    }
  },

  updateTerm(glossaryId: string, termId: string, updates: Partial<GlossaryTerm>): void {
    const glossaries = this.getAll()
    const glossary = glossaries.find((g) => g.id === glossaryId)
    if (glossary) {
      const termIndex = glossary.terms.findIndex((t) => t.id === termId)
      if (termIndex !== -1) {
        glossary.terms[termIndex] = {
          ...glossary.terms[termIndex],
          ...updates,
          updatedAt: new Date().toISOString(),
        }
        glossary.updatedAt = new Date().toISOString()
        this.save(glossaries)
      }
    }
  },

  deleteTerm(glossaryId: string, termId: string): void {
    const glossaries = this.getAll()
    const glossary = glossaries.find((g) => g.id === glossaryId)
    if (glossary) {
      glossary.terms = glossary.terms.filter((t) => t.id !== termId)
      glossary.updatedAt = new Date().toISOString()
      this.save(glossaries)
    }
  },
}
