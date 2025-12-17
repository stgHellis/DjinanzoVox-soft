export interface TranslationOptions {
  sourceLanguage: string
  targetLanguage: string
  text: string
}

export interface TranslationResult {
  translatedText: string
  sourceLanguage: string
  targetLanguage: string
}

// Mock translation service - in production, this would call a real API
export async function translateText(options: TranslationOptions): Promise<TranslationResult> {
  const { text, sourceLanguage, targetLanguage } = options

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Mock translation - in production, integrate with Google Translate, DeepL, etc.
  const mockTranslation = `[${targetLanguage.toUpperCase()}] ${text}`

  return {
    translatedText: mockTranslation,
    sourceLanguage,
    targetLanguage,
  }
}

export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Chinese" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
] as const

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]["code"]
