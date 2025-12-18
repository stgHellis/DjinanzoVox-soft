"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface TermDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (data: { term: string; pronunciation?: string; category?: string; language: string }) => void
  initialData?: { term: string; pronunciation?: string; category?: string; language: string }
  title?: string
  description?: string
}

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "zh", name: "Chinese" },
  { code: "ja", name: "Japanese" },
  { code: "ar", name: "Arabic" },
]

export function TermDialog({
  open,
  onOpenChange,
  onSave,
  initialData,
  title = "Add Term",
  description = "Add a custom term to improve transcription accuracy",
}: TermDialogProps) {
  const [term, setTerm] = useState(initialData?.term || "")
  const [pronunciation, setPronunciation] = useState(initialData?.pronunciation || "")
  const [category, setCategory] = useState(initialData?.category || "")
  const [language, setLanguage] = useState(initialData?.language || "en")

  const handleSave = () => {
    if (!term.trim()) return
    onSave({
      term,
      pronunciation: pronunciation || undefined,
      category: category || undefined,
      language,
    })
    setTerm("")
    setPronunciation("")
    setCategory("")
    setLanguage("en")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="term">Term</Label>
            <Input
              id="term"
              placeholder="e.g., DjinanzoVox, COVID-19..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pronunciation">Pronunciation (Optional)</Label>
            <Input
              id="pronunciation"
              placeholder="e.g., jin-an-zo vox"
              value={pronunciation}
              onChange={(e) => setPronunciation(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category (Optional)</Label>
            <Input
              id="category"
              placeholder="e.g., Medical, Technical..."
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!term.trim()}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
