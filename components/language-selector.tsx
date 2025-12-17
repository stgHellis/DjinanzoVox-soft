"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SUPPORTED_LANGUAGES, type LanguageCode } from "@/lib/translator"

interface LanguageSelectorProps {
  value: LanguageCode
  onChange: (value: LanguageCode) => void
  label: string
  disabled?: boolean
}

export function LanguageSelector({ value, onChange, label, disabled }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm font-medium">{label}:</label>
      <Select value={value} onValueChange={(val) => onChange(val as LanguageCode)} disabled={disabled}>
        <SelectTrigger className="w-[180px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SUPPORTED_LANGUAGES.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              {lang.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
