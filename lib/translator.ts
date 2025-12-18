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
  { code: "en", name: "English", nativeName: "English", region: "Global", family: "Germanic" },
  { code: "es", name: "Spanish", nativeName: "Español", region: "Europe & Americas", family: "Romance" },
  { code: "fr", name: "French", nativeName: "Français", region: "Europe & Africa", family: "Romance" },
  { code: "de", name: "German", nativeName: "Deutsch", region: "Europe", family: "Germanic" },
  { code: "it", name: "Italian", nativeName: "Italiano", region: "Europe", family: "Romance" },
  { code: "pt", name: "Portuguese", nativeName: "Português", region: "Europe & Americas", family: "Romance" },
  { code: "ru", name: "Russian", nativeName: "Русский", region: "Eastern Europe & Asia", family: "Slavic" },
  { code: "ja", name: "Japanese", nativeName: "日本語", region: "East Asia", family: "Japonic" },
  { code: "ko", name: "Korean", nativeName: "한국어", region: "East Asia", family: "Koreanic" },
  { code: "zh", name: "Chinese", nativeName: "中文", region: "East Asia", family: "Sino-Tibetan" },
  { code: "ar", name: "Arabic", nativeName: "العربية", region: "Middle East & North Africa", family: "Semitic" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", region: "South Asia", family: "Indo-Aryan" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands", region: "Europe", family: "Germanic" },
  { code: "pl", name: "Polish", nativeName: "Polski", region: "Europe", family: "Slavic" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe", region: "Middle East", family: "Turkic" },
  { code: "sv", name: "Swedish", nativeName: "Svenska", region: "Europe", family: "Germanic" },
  { code: "da", name: "Danish", nativeName: "Dansk", region: "Europe", family: "Germanic" },
  { code: "no", name: "Norwegian", nativeName: "Norsk", region: "Europe", family: "Germanic" },
  { code: "fi", name: "Finnish", nativeName: "Suomi", region: "Europe", family: "Uralic" },
  { code: "el", name: "Greek", nativeName: "Ελληνικά", region: "Europe", family: "Hellenic" },
  { code: "cs", name: "Czech", nativeName: "Čeština", region: "Europe", family: "Slavic" },
  { code: "hu", name: "Hungarian", nativeName: "Magyar", region: "Europe", family: "Uralic" },
  { code: "ro", name: "Romanian", nativeName: "Română", region: "Europe", family: "Romance" },
  { code: "th", name: "Thai", nativeName: "ไทย", region: "Southeast Asia", family: "Kra-Dai" },
  { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt", region: "Southeast Asia", family: "Austroasiatic" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia", region: "Southeast Asia", family: "Austronesian" },
  { code: "ms", name: "Malay", nativeName: "Bahasa Melayu", region: "Southeast Asia", family: "Austronesian" },
  { code: "he", name: "Hebrew", nativeName: "עברית", region: "Middle East", family: "Semitic" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська", region: "Eastern Europe", family: "Slavic" },
  { code: "bg", name: "Bulgarian", nativeName: "Български", region: "Europe", family: "Slavic" },
  { code: "ca", name: "Catalan", nativeName: "Català", region: "Europe", family: "Romance" },
  { code: "hr", name: "Croatian", nativeName: "Hrvatski", region: "Europe", family: "Slavic" },
  { code: "sk", name: "Slovak", nativeName: "Slovenčina", region: "Europe", family: "Slavic" },
  { code: "sl", name: "Slovenian", nativeName: "Slovenščina", region: "Europe", family: "Slavic" },
  { code: "lt", name: "Lithuanian", nativeName: "Lietuvių", region: "Europe", family: "Baltic" },
  { code: "lv", name: "Latvian", nativeName: "Latviešu", region: "Europe", family: "Baltic" },
  { code: "et", name: "Estonian", nativeName: "Eesti", region: "Europe", family: "Uralic" },
  { code: "fa", name: "Persian", nativeName: "فارسی", region: "Middle East", family: "Indo-Iranian" },
  { code: "ur", name: "Urdu", nativeName: "اردو", region: "South Asia", family: "Indo-Aryan" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", region: "South Asia", family: "Indo-Aryan" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", region: "South Asia", family: "Dravidian" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", region: "South Asia", family: "Dravidian" },
  { code: "sw", name: "Swahili", nativeName: "Kiswahili", region: "Africa", family: "Bantu" },
  { code: "af", name: "Afrikaans", nativeName: "Afrikaans", region: "Africa", family: "Germanic" },
] as const

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]["code"]
